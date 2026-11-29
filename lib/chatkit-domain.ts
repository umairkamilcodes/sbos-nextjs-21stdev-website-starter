/**
 * ChatKit domain key.
 *
 * OpenAI verifies the browser's origin against a key registered in the
 * organisation's domain allowlist:
 *   https://platform.openai.com/settings/organization/security/domain-allowlist
 *
 * The key is public by design (it ships to the browser), so it lives in a
 * NEXT_PUBLIC_ env var rather than being hardcoded — a hardcoded key belongs
 * to whichever domain it was issued for and fails verification everywhere else.
 *
 * Required: ChatKit will not load without a key matching the serving domain.
 */
export const CHATKIT_DOMAIN_KEY =
  process.env.NEXT_PUBLIC_CHATKIT_DOMAIN_KEY?.trim() ?? "";
