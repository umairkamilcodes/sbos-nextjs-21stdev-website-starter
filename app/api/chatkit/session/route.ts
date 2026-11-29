import { NextRequest, NextResponse } from 'next/server';
import { cookies, headers } from 'next/headers';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const SESSION_COOKIE_NAME = 'chatkit_user_email';
const SESSION_COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lazy initialization - only create ratelimit if env vars are available
let ratelimit: Ratelimit | null = null;

function getRatelimit(): Ratelimit | null {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return null;
  }
  if (!ratelimit) {
    ratelimit = new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(10, '60 s'), // 10 requests per minute
      analytics: true,
    });
  }
  return ratelimit;
}

function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email) && email.length <= 254;
}

export async function POST(request: NextRequest) {
  // Rate limit by IP (skip if Upstash not configured)
  const limiter = getRatelimit();
  if (limiter) {
    const headersList = await headers();
    const ip = headersList.get('x-forwarded-for') ?? 'anonymous';
    const { success, limit, reset, remaining } = await limiter.limit(ip);

    if (!success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': limit.toString(),
            'X-RateLimit-Remaining': remaining.toString(),
            'X-RateLimit-Reset': reset.toString(),
          },
        }
      );
    }
  }

  // Get email from request body or fall back to cookie
  const body = await request.json().catch(() => ({}));
  const cookieStore = await cookies();
  let userEmail = body.email || cookieStore.get(SESSION_COOKIE_NAME)?.value;

  // Validate email if provided
  if (userEmail && !isValidEmail(userEmail)) {
    return NextResponse.json(
      { error: 'Invalid email format' },
      { status: 400 }
    );
  }

  // Fall back to UUID if no email provided
  if (!userEmail) {
    userEmail = crypto.randomUUID();
  }

  const response = await fetch('https://api.openai.com/v1/chatkit/sessions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'OpenAI-Beta': 'chatkit_beta=v1',
    },
    body: JSON.stringify({
      workflow: { id: process.env.CHATKIT_WORKFLOW_ID },
      user: userEmail,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    return NextResponse.json(
      { error: error.message || 'Failed to create session' },
      { status: response.status }
    );
  }

  const { client_secret, expires_after } = await response.json();

  const res = NextResponse.json({ client_secret, expires_after });

  res.cookies.set(SESSION_COOKIE_NAME, userEmail, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: SESSION_COOKIE_MAX_AGE,
    path: '/',
  });

  return res;
}
