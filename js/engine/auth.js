/* Auth — thin wrapper over Supabase Auth (email/password + magic link).
 * The app never handles credentials itself beyond passing them straight to
 * Supabase's SDK; nothing is stored in our own tables or localStorage.
 */
window.AuthIV = (function () {
  let currentUser = null;
  let ready = false;
  const listeners = [];

  function client() { return window.SupabaseIV ? window.SupabaseIV.get() : null; }

  async function init() {
    const c = client();
    if (!c) { ready = true; return null; }
    try {
      const { data } = await c.auth.getSession();
      currentUser = data && data.session ? data.session.user : null;
    } catch (e) {
      console.warn("Italiano Vivo: could not read Supabase session.", e);
    }
    c.auth.onAuthStateChange((_event, session) => {
      currentUser = session ? session.user : null;
      listeners.forEach((fn) => { try { fn(currentUser); } catch (e) { /* listener errors shouldn't break auth */ } });
    });
    ready = true;
    return currentUser;
  }

  function onChange(fn) { listeners.push(fn); }
  function getUser() { return currentUser; }
  function isReady() { return ready; }
  function isAvailable() { return !!client(); }

  async function signUp(email, password) {
    const c = client();
    if (!c) return { error: { message: "Cloud sync isn't available right now (offline or blocked)." } };
    return c.auth.signUp({ email, password });
  }

  async function signIn(email, password) {
    const c = client();
    if (!c) return { error: { message: "Cloud sync isn't available right now (offline or blocked)." } };
    return c.auth.signInWithPassword({ email, password });
  }

  async function signInWithMagicLink(email) {
    const c = client();
    if (!c) return { error: { message: "Cloud sync isn't available right now (offline or blocked)." } };
    const redirectTo = location.origin + location.pathname; // strip any hash/query, land back on the app root
    return c.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo } });
  }

  async function signOut() {
    const c = client();
    if (!c) return;
    return c.auth.signOut();
  }

  return { init, onChange, getUser, isReady, isAvailable, signUp, signIn, signInWithMagicLink, signOut };
})();