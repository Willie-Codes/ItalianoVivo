/* Spaced Repetition (simplified SM-2).
 * Reviews vocabulary, phrases, grammar patterns, and past exercise items —
 * not just isolated flashcards. Different exercise formats are chosen at
 * review time (see review.js) so users don't just memorize an answer's position.
 */
window.SRS = (function () {
  const DAY_MS = 24 * 60 * 60 * 1000;

  function ensureItem(state, itemId) {
    if (!state.srs[itemId]) {
      state.srs[itemId] = { ease: 2.3, interval: 0, due: new Date().toISOString(), reps: 0, lapses: 0 };
    }
    return state.srs[itemId];
  }

  // quality: 0 (no idea) - 5 (perfect). We simplify UI to "Again" (1), "Hard" (3), "Good" (4), "Easy" (5)
  function grade(state, itemId, quality) {
    const item = ensureItem(state, itemId);
    if (quality < 3) {
      item.lapses += 1;
      item.reps = 0;
      item.interval = 0;
      item.ease = Math.max(1.3, item.ease - 0.2);
      item.due = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // retry in 10 min (same session)
    } else {
      item.reps += 1;
      item.ease = Math.max(1.3, item.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
      if (item.reps === 1) item.interval = 1;
      else if (item.reps === 2) item.interval = 3;
      else item.interval = Math.round(item.interval * item.ease);
      item.due = new Date(Date.now() + item.interval * DAY_MS).toISOString();
    }
    return item;
  }

  function dueItems(state, itemIds) {
    const now = Date.now();
    return itemIds.filter((id) => {
      const item = state.srs[id];
      if (!item) return true; // never studied = due now
      return new Date(item.due).getTime() <= now;
    });
  }

  function isDue(state, itemId) {
    const item = state.srs[itemId];
    if (!item) return true;
    return new Date(item.due).getTime() <= Date.now();
  }

  return { ensureItem, grade, dueItems, isDue };
})();
