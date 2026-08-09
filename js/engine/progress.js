/* Progress logic: completing lessons, unlocking skills/regions, streaks, XP. */
window.Progress = (function () {
  function todayStr() { return new Date().toISOString().slice(0, 10); }

  function markLessonComplete(lessonId, score) {
    Storage_IV.update((state) => {
      const already = !!state.progress.completedLessons[lessonId];
      state.progress.completedLessons[lessonId] = { completedAt: new Date().toISOString(), score: score || 0 };
      if (!already) {
        state.progress.xp += 20 + Math.round((score || 0) * 0.3);
      } else {
        state.progress.xp += 5; // small credit for review pass
      }
      bumpStreak(state);
      recomputeSkills(state);
      recomputeRegions(state);
    });
  }

  function bumpStreak(state) {
    const today = todayStr();
    if (state.progress.lastActiveDate === today) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (state.progress.lastActiveDate === yesterday) {
      state.progress.streak += 1;
    } else {
      state.progress.streak = 1;
    }
    state.progress.lastActiveDate = today;
  }

  function recomputeSkills(state) {
    (window.DATA.skills || []).forEach((skill) => {
      if (state.progress.skillAchieved[skill.id]) return;
      const done = skill.requiredLessonIds.every((id) => !!state.progress.completedLessons[id]);
      if (done) {
        state.progress.skillAchieved[skill.id] = true;
        state.progress.achievements["skill_" + skill.id] = new Date().toISOString();
      }
    });
  }

  function recomputeRegions(state) {
    (window.DATA.regions || []).forEach((region) => {
      if (state.progress.unlockedRegions[region.id]) return;
      const anyDone = region.unlockTopics.some((topic) =>
        Object.keys(state.progress.completedLessons).some((lid) => lid.indexOf(topic) === 0 || lid === topic)
      );
      if (anyDone) state.progress.unlockedRegions[region.id] = true;
    });
  }

  function isLessonComplete(lessonId) {
    return !!Storage_IV.get().progress.completedLessons[lessonId];
  }

  function unlockAchievement(id) {
    Storage_IV.update((state) => {
      if (!state.progress.achievements[id]) {
        state.progress.achievements[id] = new Date().toISOString();
      }
    });
  }

  function getCanDoList() {
    const state = Storage_IV.get();
    return (window.DATA.skills || []).map((s) => ({
      ...s,
      achieved: !!state.progress.skillAchieved[s.id]
    }));
  }

  return { markLessonComplete, isLessonComplete, unlockAchievement, getCanDoList, recomputeSkills, recomputeRegions };
})();
