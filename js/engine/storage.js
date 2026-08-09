/* Local persistence layer. Everything lives in localStorage — no network, no backend.
 * This is what makes the app work fully offline: there is nothing to fetch.
 */
window.Storage_IV = (function () {
  const KEY = "italianoVivo_state_v1";

  function defaultState() {
    return {
      profile: { goals: [], level: null, name: "", onboarded: false, startDate: null },
      progress: {
        completedLessons: {},      // lessonId -> { completedAt, score }
        skillAchieved: {},         // skillId -> true
        xp: 0,
        streak: 0,
        lastActiveDate: null,
        storyProgress: {},         // storyId -> chapter index completed
        unlockedRegions: {},       // regionId -> true
        achievements: {}           // achievementId -> timestamp
      },
      srs: {},                     // itemId -> { ease, interval, due (ISO), reps, lapses }
      downloaded: {},              // bundleId -> true
      settings: { textScale: "base", contrast: "normal", reducedMotion: false, voiceRate: 0.92 }
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      // shallow-merge with defaults so new fields introduced later don't break old saves
      const d = defaultState();
      return {
        profile: Object.assign(d.profile, parsed.profile),
        progress: Object.assign(d.progress, parsed.progress),
        srs: parsed.srs || {},
        downloaded: parsed.downloaded || {},
        settings: Object.assign(d.settings, parsed.settings)
      };
    } catch (e) {
      console.warn("Italiano Vivo: could not load saved state, starting fresh.", e);
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Italiano Vivo: could not save state (storage may be full).", e);
    }
    // Best-effort, debounced cloud backup — no-op if signed out or offline.
    if (window.CloudSync) window.CloudSync.schedulePush();
  }

  function get() { return state; }

  function update(mutatorFn) {
    mutatorFn(state);
    save();
  }

  function reset() {
    state = defaultState();
    save();
  }

  return { get, update, save, reset };
})();
