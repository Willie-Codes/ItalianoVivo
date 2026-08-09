/* Supabase client bootstrap.
 * This key is a PUBLISHABLE key (safe for client-side code) — it can only do
 * what Row Level Security in the database allows, which is: a signed-in user
 * may read/write their own profile and progress rows, nothing else, and
 * anonymous visitors can't read anyone's data. See the `profiles` and
 * `user_state` tables + RLS policies in the ItalianoVivo Supabase project.
 *
 * If this CDN script fails to load (offline, blocked network, etc.) the app
 * still works — it just runs on localStorage only, as it always could.
 */
window.SupabaseIV = (function () {
  const SUPABASE_URL = "https://drnuimrxyqyqzbgfpovo.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_lwQ00c71dW1w1TPmxBeRgw_oSdAxwQ8";

  let client = null;
  let attempted = false;

  function get() {
    if (client) return client;
    if (attempted) return client; // already tried and failed; don't retry every call
    attempted = true;
    if (!window.supabase || !window.supabase.createClient) {
      console.warn("Italiano Vivo: Supabase library did not load — running in offline/local-only mode.");
      return null;
    }
    try {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
    } catch (e) {
      console.warn("Italiano Vivo: could not initialize Supabase client.", e);
      client = null;
    }
    return client;
  }

  function available() { return !!get(); }

  // Lets the UI offer a genuine "Try again" after a failed/offline attempt,
  // instead of being permanently stuck once the library failed to load once.
  function retry() {
    attempted = false;
    client = null;
    return get();
  }

  return { get, available, retry };
})();