/**
 * Anonymous ChatKit visitor id.
 *
 * Every website visitor reaches the SBOS chatkit backend as the site owner (the
 * proxy's bearer, or the domain key), so the backend scopes threads by this id:
 * a visitor only ever sees and continues their own threads. It is random, holds
 * no personal data, and is kept in localStorage so a returning visitor keeps
 * their own threads (the history panel stays off; this is about isolation).
 */
export const CHATKIT_VISITOR_HEADER = "X-SBOS-Visitor";
const KEY = "sbos_visitor";

export function getChatkitVisitorId(): string {
  try {
    const existing = localStorage.getItem(KEY);
    if (existing && /^[A-Za-z0-9_-]{16,128}$/.test(existing)) return existing;
    const id = crypto.randomUUID().replace(/-/g, "");
    localStorage.setItem(KEY, id);
    return id;
  } catch {
    // Storage blocked: one id per page load, kept in memory.
    const w = window as unknown as { __sbosVisitor?: string };
    w.__sbosVisitor ??= crypto.randomUUID().replace(/-/g, "");
    return w.__sbosVisitor;
  }
}

/**
 * The visitor's CRM contact, when the site already knows it: `sbos_cid`
 * ("<account>-<contact>"), stored by umami-handler.js from a tagged link or a lead
 * form. Sent so the backend copies this chat onto that contact instead of an
 * anonymous one. Never personal data.
 */
export const CHATKIT_CID_HEADER = "X-SBOS-CID";

export function getSbosCid(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("sbos_cid");
    const stored = localStorage.getItem("sbos_cid");
    const [signedCid, storedSig] = (localStorage.getItem("sbos_sig") || "").split(":");
    // The URL's id wins, unless it is unsigned and the stored one is signed: the backend
    // ignores an id that arrives without its signature.
    const keepStored = fromUrl && !params.get("sbos_sig") && stored && stored !== fromUrl && signedCid === stored && storedSig;
    const cid = keepStored ? stored : fromUrl || stored;
    return cid && /^\d+-\d+$/.test(cid) ? cid : null;
  } catch {
    return null;
  }
}

/**
 * The signature that came with that `sbos_cid` (`sbos_sig`, from an email or chat link, or
 * handed back after a lead form): it proves SBOS gave this browser the id. umami-handler.js
 * stores it as "<sbos_cid>:<sbos_sig>". Sent next to the id; the backend checks it.
 */
export const CHATKIT_SIG_HEADER = "X-SBOS-Sig";

export function getSbosSig(cid: string): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("sbos_cid") === cid ? params.get("sbos_sig") : null;
    const [storedCid, storedSig] = (localStorage.getItem("sbos_sig") || "").split(":");
    const sig = fromUrl || (storedCid === cid ? storedSig : null);
    return sig && /^[A-Za-z0-9_-]{22}$/.test(sig) ? sig : null;
  } catch {
    return null;
  }
}

/**
 * The page the visitor is on, sent with every request (the chat stays open while they
 * move between pages) so the agent knows what "this" means. Only SBOS parameters are
 * kept: others can hold emails or tokens. The backend checks the domain.
 */
export const CHATKIT_PAGE_HEADER = "X-SBOS-Page";
const PAGE_PARAMS = new Set(["track_click", "campaign_id", "product_id", "campaign", "product"]);

export function getChatkitPageUrl(): string {
  const { origin, pathname, search } = window.location;
  const kept = new URLSearchParams(
    [...new URLSearchParams(search)].filter(([k]) => PAGE_PARAMS.has(k) || k.startsWith("sbos_")),
  ).toString();
  return origin + pathname + (kept ? `?${kept}` : "");
}

/** The visitor and page headers for a ChatKit request. */
export function chatkitVisitorHeaders(): Record<string, string> {
  const out: Record<string, string> = {
    [CHATKIT_VISITOR_HEADER]: getChatkitVisitorId(),
    [CHATKIT_PAGE_HEADER]: getChatkitPageUrl(),
  };
  const cid = getSbosCid();
  if (cid) out[CHATKIT_CID_HEADER] = cid;
  const sig = cid ? getSbosSig(cid) : null;
  if (sig) out[CHATKIT_SIG_HEADER] = sig;
  return out;
}

/**
 * The visitor's open chat, remembered in this browser so a refresh or a return
 * visit carries on where they left off. Forgotten 30 days after the last message,
 * the same 30 days OpenAI keeps the agent's memory of it. One per embed (`name`).
 */
const THREAD_KEY = "sbos_chatkit_thread";
const THREAD_DAYS = 30;

type SavedThread = { id: string; at: number };

function threadKey(name: string) {
  return `${THREAD_KEY}:${name}`;
}

export function getSavedChatkitThread(name: string): string | null {
  try {
    const saved = JSON.parse(localStorage.getItem(threadKey(name)) || "null") as SavedThread | null;
    if (saved?.id && /^thr_[A-Za-z0-9_-]+$/.test(saved.id) && Date.now() - saved.at < THREAD_DAYS * 864e5) {
      return saved.id;
    }
    localStorage.removeItem(threadKey(name));
  } catch {
    /* storage blocked: every load starts a new chat */
  }
  return null;
}

function saveChatkitThread(name: string, id: string | null) {
  try {
    if (id) localStorage.setItem(threadKey(name), JSON.stringify({ id, at: Date.now() }));
    else localStorage.removeItem(threadKey(name));
  } catch {
    /* storage blocked */
  }
}

function touchChatkitThread(name: string) {
  const id = getSavedChatkitThread(name);
  if (id) saveChatkitThread(name, id);
}

/**
 * useChatKit options that reopen the saved chat and keep it current. A saved chat
 * that can't be loaded (deleted, or from another visitor id) is forgotten, so the
 * next load starts fresh.
 */
export function chatkitThreadOptions(name: string) {
  const initialThread = getSavedChatkitThread(name);
  let loaded = !initialThread;
  return {
    initialThread,
    onThreadChange: ({ threadId }: { threadId: string | null }) => saveChatkitThread(name, threadId),
    onThreadLoadEnd: () => {
      loaded = true;
    },
    onResponseEnd: () => touchChatkitThread(name),
    onError: () => {
      if (!loaded) saveChatkitThread(name, null);
    },
  };
}

/** The same for the <openai-chatkit> web component. Returns a cleanup function. */
export function persistChatkitThread(el: HTMLElement, name: string): () => void {
  let loaded = !getSavedChatkitThread(name);
  const onChange = (e: Event) =>
    saveChatkitThread(name, (e as CustomEvent<{ threadId: string | null }>).detail?.threadId ?? null);
  const onLoaded = () => {
    loaded = true;
  };
  const onEnd = () => touchChatkitThread(name);
  const onError = () => {
    if (!loaded) saveChatkitThread(name, null);
  };
  el.addEventListener("chatkit.thread.change", onChange);
  el.addEventListener("chatkit.thread.load.end", onLoaded);
  el.addEventListener("chatkit.response.end", onEnd);
  el.addEventListener("chatkit.error", onError);
  return () => {
    el.removeEventListener("chatkit.thread.change", onChange);
    el.removeEventListener("chatkit.thread.load.end", onLoaded);
    el.removeEventListener("chatkit.response.end", onEnd);
    el.removeEventListener("chatkit.error", onError);
  };
}
