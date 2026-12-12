import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cachedClient: SupabaseClient | null = null;
let cachedSignature = '';

export function hasValidSupabaseConfig(url?: string, anonKey?: string): boolean {
  const cleanUrl = (url ?? '').trim();
  const cleanKey = (anonKey ?? '').trim();
  if (!cleanUrl || !cleanKey) {
    return false;
  }
  if (
    cleanUrl.includes('MY_SUPABASE') ||
    cleanUrl.includes('YOUR_SUPABASE') ||
    cleanKey.includes('MY_SUPABASE') ||
    cleanKey.includes('YOUR_SUPABASE')
  ) {
    return false;
  }

  try {
    const parsed = new URL(cleanUrl);
    const isHttps = parsed.protocol === 'https:';
    const isLocalHttp =
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1');
    return (isHttps || isLocalHttp) && cleanKey.length >= 20;
  } catch {
    return false;
  }
}

export function getSupabaseConfig(): { url: string; anonKey: string } | null {
  const url = (import.meta.env?.VITE_SUPABASE_URL ?? '').trim();
  const anonKey = (import.meta.env?.VITE_SUPABASE_ANON_KEY ?? '').trim();
  if (!hasValidSupabaseConfig(url, anonKey)) {
    return null;
  }
  return { url, anonKey };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig() !== null;
}

export function getSupabaseClient(): SupabaseClient | null {
  const config = getSupabaseConfig();
  if (!config) {
    return null;
  }
  const signature = `${config.url}|${config.anonKey}`;
  if (cachedClient && cachedSignature === signature) {
    return cachedClient;
  }
  cachedClient = createClient(config.url, config.anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
  cachedSignature = signature;
  return cachedClient;
}
