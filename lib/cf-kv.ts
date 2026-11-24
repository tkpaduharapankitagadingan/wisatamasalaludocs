import { createHash, randomBytes } from 'node:crypto';

export interface KvNamespaceLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  delete?(key: string): Promise<void>;
}

export interface KvRetrievalResult {
  store: KvNamespaceLike;
  backend: 'cloudflare-kv' | 'memory-fallback';
}

interface MemoryEntry {
  value: string;
  expiresAt: number | null;
}

const memoryMap = new Map<string, MemoryEntry>();
const MAX_MEMORY_ENTRIES = 500;

export const memoryKvFallback: KvNamespaceLike = {
  async get(key: string): Promise<string | null> {
    const entry = memoryMap.get(key);
    if (!entry) return null;
    if (entry.expiresAt !== null && Date.now() > entry.expiresAt) {
      memoryMap.delete(key);
      return null;
    }
    return entry.value;
  },
  async put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void> {
    if (memoryMap.size >= MAX_MEMORY_ENTRIES && !memoryMap.has(key)) {
      const oldestKey = memoryMap.keys().next().value;
      if (oldestKey !== undefined) {
        memoryMap.delete(oldestKey);
      }
    }
    const expiresAt =
      typeof options?.expirationTtl === 'number' && options.expirationTtl > 0
        ? Date.now() + options.expirationTtl * 1000
        : null;
    memoryMap.set(key, { value, expiresAt });
  },
  async delete(key: string): Promise<void> {
    memoryMap.delete(key);
  },
};

export function clearMemoryKvFallback(): void {
  memoryMap.clear();
}

const OPENNEXT_CLOUDFLARE_MODULE = '@opennextjs/cloudflare';

/**
 * Safely retrieves the Cloudflare KV binding `UNUL_KV` when deployed on Cloudflare Workers,
 * or falls back to an in-memory TTL store during local Next.js dev / Node.js tests.
 */
export async function getUnulKvStore(): Promise<KvRetrievalResult> {
  try {
    const g = globalThis as Record<string, unknown>;
    const sym = Symbol.for('__cloudflare-context__');
    const directCtx = g[sym] as { env?: Record<string, unknown> } | undefined;
    const directKv = directCtx?.env?.UNUL_KV as KvNamespaceLike | undefined;
    if (directKv && typeof directKv.get === 'function' && typeof directKv.put === 'function') {
      return { store: directKv, backend: 'cloudflare-kv' };
    }
  } catch {
    // Ignore global symbol probe errors
  }

  try {
    const mod = (await import(/* webpackIgnore: true */ OPENNEXT_CLOUDFLARE_MODULE)) as {
      getCloudflareContext?: (opts?: { async?: boolean }) => Promise<{ env?: Record<string, unknown> }>;
    };
    if (typeof mod.getCloudflareContext === 'function') {
      const ctx = await mod.getCloudflareContext({ async: true });
      const kv = ctx?.env?.UNUL_KV as KvNamespaceLike | undefined;
      if (kv && typeof kv.get === 'function' && typeof kv.put === 'function') {
        return { store: kv, backend: 'cloudflare-kv' };
      }
    }
  } catch {
    // Running outside OpenNext Cloudflare runtime; use in-memory fallback
  }

  return { store: memoryKvFallback, backend: 'memory-fallback' };
}

export interface ChatCacheInput {
  model: string;
  useSearchGrounding: boolean;
  message: string;
  history: Array<{ role: 'user' | 'model'; text: string }>;
}

export interface CachedChatPayload {
  text: string;
  model: string;
  grounded: boolean;
  sources: Array<{ uri: string; title: string }>;
  cachedAt: string;
}

export interface ImageCacheInput {
  prompt: string;
  aspectRatio: string;
}

export interface CachedImagePayload {
  imageUrl: string;
  aspectRatio: string;
  caption: string;
  model: string;
  cachedAt: string;
}

export interface SharedPlaygroundSnippet {
  id: string;
  title: string;
  code: string;
  createdAt: string;
}

export const CHAT_CACHE_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
export const IMAGE_CACHE_TTL_SECONDS = 60 * 60 * 24 * 14; // 14 days
export const SHORTLINK_TTL_SECONDS = 60 * 60 * 24 * 90; // 90 days
export const MAX_SNIPPET_CODE_LENGTH = 24_000;
export const MAX_SNIPPET_TITLE_LENGTH = 100;

function normalizePromptText(text: string): string {
  return text.trim().replace(/\s+/g, ' ');
}

export function buildChatCacheKey(input: ChatCacheInput): string {
  const normalizedPayload = {
    v: 1,
    model: input.model.trim().toLowerCase(),
    grounded: Boolean(input.useSearchGrounding),
    message: normalizePromptText(input.message),
    history: input.history.slice(-16).map((turn) => ({
      role: turn.role,
      text: normalizePromptText(turn.text),
    })),
  };
  const digest = createHash('sha256').update(JSON.stringify(normalizedPayload)).digest('hex');
  return `ai:chat:v1:${digest.slice(0, 40)}`;
}

export function buildImageCacheKey(input: ImageCacheInput): string {
  const normalizedPayload = {
    v: 1,
    aspectRatio: input.aspectRatio.trim(),
    prompt: normalizePromptText(input.prompt).toLowerCase(),
  };
  const digest = createHash('sha256').update(JSON.stringify(normalizedPayload)).digest('hex');
  return `ai:img:v1:${digest.slice(0, 40)}`;
}

export function computeSnippetShortId(code: string, title = ''): string {
  const digest = createHash('sha256')
    .update(`unul-snippet:v1:${title.trim()}\n${code.replace(/\r\n/g, '\n').trim()}`)
    .digest('base64url');
  const clean = digest.replace(/[^a-zA-Z0-9]/g, '').slice(0, 9);
  if (clean.length >= 7) return clean;
  return randomBytes(6).toString('base64url').replace(/[^a-zA-Z0-9]/g, '').slice(0, 8);
}

export function isValidShortlinkId(id: string): boolean {
  return /^[a-zA-Z0-9]{5,16}$/.test(id.trim());
}

export function buildShortlinkKvKey(id: string): string {
  return `play:snippet:v1:${id.trim()}`;
}

export async function getCachedChatResponse(
  input: ChatCacheInput,
  customStore?: KvNamespaceLike
): Promise<{ hit: CachedChatPayload | null; key: string; backend: string }> {
  const { store, backend } = customStore
    ? { store: customStore, backend: 'custom' }
    : await getUnulKvStore();
  const key = buildChatCacheKey(input);
  try {
    const raw = await store.get(key);
    if (!raw) return { hit: null, key, backend };
    const parsed = JSON.parse(raw) as CachedChatPayload;
    if (parsed && typeof parsed.text === 'string' && parsed.text.length > 0) {
      return { hit: parsed, key, backend };
    }
  } catch {
    // Ignore corrupted cache entry
  }
  return { hit: null, key, backend };
}

export async function setCachedChatResponse(
  input: ChatCacheInput,
  payload: Omit<CachedChatPayload, 'cachedAt'>,
  customStore?: KvNamespaceLike
): Promise<void> {
  const { store } = customStore
    ? { store: customStore, backend: 'custom' }
    : await getUnulKvStore();
  const key = buildChatCacheKey(input);
  const entry: CachedChatPayload = {
    ...payload,
    cachedAt: new Date().toISOString(),
  };
  try {
    await store.put(key, JSON.stringify(entry), {
      expirationTtl: CHAT_CACHE_TTL_SECONDS,
    });
  } catch {
    // Do not fail API response if KV write fails
  }
}

export async function getCachedImageResponse(
  input: ImageCacheInput,
  customStore?: KvNamespaceLike
): Promise<{ hit: CachedImagePayload | null; key: string; backend: string }> {
  const { store, backend } = customStore
    ? { store: customStore, backend: 'custom' }
    : await getUnulKvStore();
  const key = buildImageCacheKey(input);
  try {
    const raw = await store.get(key);
    if (!raw) return { hit: null, key, backend };
    const parsed = JSON.parse(raw) as CachedImagePayload;
    if (parsed && typeof parsed.imageUrl === 'string' && parsed.imageUrl.startsWith('data:image/')) {
      return { hit: parsed, key, backend };
    }
  } catch {
    // Ignore corrupted cache entry
  }
  return { hit: null, key, backend };
}

export async function setCachedImageResponse(
  input: ImageCacheInput,
  payload: Omit<CachedImagePayload, 'cachedAt'>,
  customStore?: KvNamespaceLike
): Promise<void> {
  const { store } = customStore
    ? { store: customStore, backend: 'custom' }
    : await getUnulKvStore();
  const key = buildImageCacheKey(input);
  const entry: CachedImagePayload = {
    ...payload,
    cachedAt: new Date().toISOString(),
  };
  try {
    await store.put(key, JSON.stringify(entry), {
      expirationTtl: IMAGE_CACHE_TTL_SECONDS,
    });
  } catch {
    // Do not fail API response if KV write fails
  }
}

export async function savePlaygroundShortlink(
  params: { code: string; title?: string },
  customStore?: KvNamespaceLike
): Promise<{ snippet: SharedPlaygroundSnippet; backend: string }> {
  const cleanCode = params.code.replace(/\r\n/g, '\n').trim();
  if (!cleanCode) {
    throw new Error('Kode UNUL tidak boleh kosong.');
  }
  if (cleanCode.length > MAX_SNIPPET_CODE_LENGTH) {
    throw new Error(`Kode terlalu panjang (maksimal ${MAX_SNIPPET_CODE_LENGTH} karakter).`);
  }

  const cleanTitle =
    (params.title ?? '').trim().slice(0, MAX_SNIPPET_TITLE_LENGTH) || 'Potongan Kode Kiamat Lab';
  const id = computeSnippetShortId(cleanCode, cleanTitle);

  const { store, backend } = customStore
    ? { store: customStore, backend: 'custom' }
    : await getUnulKvStore();

  const snippet: SharedPlaygroundSnippet = {
    id,
    title: cleanTitle,
    code: cleanCode,
    createdAt: new Date().toISOString(),
  };

  await store.put(buildShortlinkKvKey(id), JSON.stringify(snippet), {
    expirationTtl: SHORTLINK_TTL_SECONDS,
  });

  return { snippet, backend };
}

export async function loadPlaygroundShortlink(
  id: string,
  customStore?: KvNamespaceLike
): Promise<{ snippet: SharedPlaygroundSnippet | null; backend: string }> {
  const cleanId = id.trim();
  if (!isValidShortlinkId(cleanId)) {
    return { snippet: null, backend: 'none' };
  }

  const { store, backend } = customStore
    ? { store: customStore, backend: 'custom' }
    : await getUnulKvStore();

  try {
    const raw = await store.get(buildShortlinkKvKey(cleanId));
    if (!raw) return { snippet: null, backend };
    const parsed = JSON.parse(raw) as SharedPlaygroundSnippet;
    if (parsed && typeof parsed.code === 'string' && parsed.code.trim().length > 0) {
      return { snippet: parsed, backend };
    }
  } catch {
    // Corrupted JSON or KV read error
  }
  return { snippet: null, backend };
}
