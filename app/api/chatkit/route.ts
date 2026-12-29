import { NextRequest } from 'next/server';

/**
 * Proxy route for ChatKit requests.
 * Forwards requests to the self-hosted backend with server-side credentials.
 * This keeps API keys secure and not exposed to the browser.
 * The agent's system prompt comes from the user's SBOS dashboard config —
 * no override is sent from here.
 */

async function forwardToBackend(request: NextRequest) {
  const backendUrl = 'https://openai.secondbrainos.com/chatkit';
  // CHATKIT_API_KEY contains the full "user_id:secret" format
  const apiKey = process.env.SECONDBRAINOS_API_KEY || '';

  // Forward the request body as-is
  const body = await request.text();

  const headers: Record<string, string> = {
    'Content-Type': request.headers.get('Content-Type') || 'application/json',
    'Authorization': `Bearer ${apiKey}`,
  };
  // The visitor's anonymous id: the backend scopes threads by it, so a visitor
  // only ever sees and continues their own threads.
  const visitor = request.headers.get('X-SBOS-Visitor');
  if (visitor) headers['X-SBOS-Visitor'] = visitor;
  // The visitor's CRM contact, when known: the chat is copied onto that contact.
  const cid = request.headers.get('X-SBOS-CID');
  if (cid && /^\d+-\d+$/.test(cid)) headers['X-SBOS-CID'] = cid;
  // The signature that proves SBOS handed this browser that contact id.
  const sig = request.headers.get('X-SBOS-Sig');
  if (sig && /^[A-Za-z0-9_-]{22}$/.test(sig)) headers['X-SBOS-Sig'] = sig;
  // The page the visitor is on, so the agent knows what "this" means.
  const page = request.headers.get('X-SBOS-Page');
  if (page && page.length <= 1000) headers['X-SBOS-Page'] = page;

  const response = await fetch(backendUrl, {
    method: 'POST',
    headers,
    body,
  });

  // Return streaming response if the backend is streaming
  if (response.headers.get('Content-Type')?.includes('text/event-stream')) {
    return new Response(response.body, {
      status: response.status,
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  }

  // Return JSON response
  const data = await response.text();
  return new Response(data, {
    status: response.status,
    headers: {
      'Content-Type': response.headers.get('Content-Type') || 'application/json',
    },
  });
}

// POST handles ChatKit protocol requests (threads, messages, attachments.create)
export async function POST(request: NextRequest) {
  return forwardToBackend(request);
}

// PUT handles file uploads for two-phase upload
// The widget may send PUT to the proxy URL if the signed URL isn't used correctly
export async function PUT(request: NextRequest) {
  return forwardToBackend(request);
}
