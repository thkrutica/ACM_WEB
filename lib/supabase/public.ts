// Cookie-free Supabase client for PUBLIC data (events, papers).
// Because it does not read cookies(), Next.js can cache pages that use it,
// so navigation becomes instant instead of waiting on a database call every click.
import { createClient } from '@supabase/supabase-js';

export function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // No real credentials -> skip the network call completely (no hanging requests)
  if (!url || !key || url.includes('placeholder') || url.includes('your-project-id')) return null;

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    // Give up after 4s so a slow/unreachable database can never freeze a page
    global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(4000) }) },
  });
}
