'use client';

import { useState, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { trackEmailSubmit } from '@/lib/events_dispatch';
import { getUserDataFromCookie } from '@/lib/user-data-cookie';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface EmailCaptureFormProps {
  source: string;
  onSubmit: (data: { name: string; email: string }) => void;
  buttonText?: string;
  layout?: 'inline' | 'stacked';
  className?: string;
  context?: { product_id?: string; campaign_id?: string; content_id?: string };
}

export function EmailCaptureForm({
  source,
  onSubmit,
  buttonText = 'Submit',
  layout = 'stacked',
  className = '',
  context,
}: EmailCaptureFormProps) {
  // Initialize state from cookie
  const initialUserData = getUserDataFromCookie();
  const [name, setName] = useState(initialUserData?.name ?? '');
  const [email, setEmail] = useState(initialUserData?.email ?? '');
  const [error, setError] = useState('');

  const handleSubmit = useCallback(() => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError('Please enter your name');
      return;
    }
    if (!trimmedEmail) {
      setError('Please enter your email');
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError('Please enter a valid email');
      return;
    }

    setError('');
    trackEmailSubmit({ name: trimmedName, email: trimmedEmail, source, ...context });
    // user_data (the prefill cookie) is written by umami-handler.js from this lead.
    onSubmit({ name: trimmedName, email: trimmedEmail });
  }, [name, email, source, onSubmit, context]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  if (layout === 'inline') {
    return (
      <div className={className}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1"
          />
          <Input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1"
          />
          <Button onClick={handleSubmit}>{buttonText}</Button>
        </div>
        {error && <p className="text-sm text-destructive mt-2">{error}</p>}
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <Input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <Input
        type="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <Button onClick={handleSubmit} className="w-full">
        {buttonText}
      </Button>
      {error && <p className="text-sm text-destructive text-center">{error}</p>}
    </div>
  );
}
