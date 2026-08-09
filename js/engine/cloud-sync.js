/* Cloud Sync — offline-first: localStorage is always the instant, authoritative
 * cache for the current session; Supabase is a best-effort backup/sync target
 * used only when a user is signed in. Nothing here blocks the UI — pushes are
 * debounced and fire-and-forget, pulls happen once after sign-in and merge
 * additively into local state rather than overwriting it.
 */
window.CloudSync = (function () {
  const DEBOUNCE_MS = 2500;
  let pushTimer = null;
  let pulling = false;

  function client() { return window.SupabaseIV ? window.SupabaseIV.get() : null; }

  function mergeProgress(local, remoteState, remoteProfile) {
    const rp = (remoteState && remoteState.progress) || {};

    // Completed lessons: union, keeping whichever record is newer per lesson.
    local.progress.completedLessons = local.progress.completedLessons || {};
    Object.keys(rp.completedLessons || {}).forEach((lid) => {
      const remoteEntry = rp.completedLessons[lid];
      const localEntry = local.progress.completedLessons[lid];
      if (!localEntry || new Date(remoteEntry.completedAt) > new Date(localEntry.completedAt)) {
        local.progress.completedLessons[lid] = remoteEntry;
      }
    });

    // Achievements / skills / unlocked regions: union (once earned, always earned).
    local.progress.skillAchieved = Object.assign({}, rp.skillAchieved, local.progress.skillAchieved);
    local.progress.achievements = Object.assign({}, rp.achievements, local.progress.achievements);
    local.progress.unlockedRegions = Object.assign({}, rp.unlockedRegions, local.progress.unlockedRegions);

    // Counters: take the higher value rather than blindly overwriting.
    local.progress.xp = Math.max(local.progress.xp || 0, rp.xp || 0);
    local.progress.streak = Math.max(local.progress.streak || 0, rp.streak || 0);

    // Story progress: furthest chapter reached per story wins.
    local.progress.storyProgress = local.progress.storyProgress || {};
    Object.keys(rp.storyProgress || {}).forEach((sid) => {
      local.progress.storyProgress[sid] = Math.max(local.progress.storyProgress[sid] || 0, rp.storyProgress[sid] || 0);
    });

    // SRS items: keep whichever side has made more review progress on that item.
    local.srs = local.srs || {};
    Object.keys((remoteState && remoteState.srs) || {}).forEach((id) => {
      const r = remoteState.srs[id];
      const l = local.srs[id];
      if (!l || (r.reps || 0) > (l.reps || 0)) local.srs[id] = r;
    });

    // Downloaded bundles: union.
    local.downloaded = Object.assign({}, (remoteState && remoteState.downloaded) || {}, local.downloaded);

    // Profile: fill in anything local doesn't already have.
    if (remoteProfile) {
      if (!local.profile.onboarded && remoteProfile.onboarded) local.profile.onboarded = true;
      if ((!local.profile.goals || !local.profile.goals.length) && remoteProfile.goals) local.profile.goals = remoteProfile.goals;
      if (!local.profile.level && remoteProfile.level) local.profile.level = remoteProfile.level;
      if (!local.profile.startDate && remoteProfile.start_date) local.profile.startDate = remoteProfile.start_date;
    }
  }

  async function pullAndMerge(userId) {
    const c = client();
    if (!c || !userId || pulling) return;
    pulling = true;
    try {
      const [{ data: state }, { data: profile }] = await Promise.all([
        c.from("user_state").select("*").eq("user_id", userId).maybeSingle(),
        c.from("profiles").select("*").eq("id", userId).maybeSingle()
      ]);
      if (state || profile) {
        Storage_IV.update((local) => mergeProgress(local, state, profile));
      }
      // Push straight back so the merged (possibly-newer) local state is reflected server-side too.
      await push(userId);
    } catch (e) {
      console.warn("Italiano Vivo: cloud pull failed — continuing with local data only.", e);
    } finally {
      pulling = false;
    }
  }

  async function push(userId) {
    const c = client();
    if (!c || !userId) return;
    const state = Storage_IV.get();
    try {
      await c.from("user_state").upsert({
        user_id: userId,
        progress: state.progress,
        srs: state.srs,
        downloaded: state.downloaded,
        settings: state.settings
      });
      await c.from("profiles").upsert({
        id: userId,
        goals: state.profile.goals,
        level: state.profile.level,
        onboarded: state.profile.onboarded,
        start_date: state.profile.startDate
      });
    } catch (e) {
      console.warn("Italiano Vivo: cloud push failed — your progress is still saved locally.", e);
    }
  }

  function schedulePush() {
    const user = window.AuthIV && window.AuthIV.getUser();
    if (!user) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => push(user.id), DEBOUNCE_MS);
  }

  function pushNow() {
    const user = window.AuthIV && window.AuthIV.getUser();
    if (user) push(user.id);
  }

  return { pullAndMerge, push, schedulePush, pushNow };
})();