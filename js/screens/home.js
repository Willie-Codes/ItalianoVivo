/* Home Screen — per the product spec, deliberately NOT a lesson grid.
 * Continue journey, today's phrase, current lesson/story, weakest-skill
 * practice, a cultural moment, a real-life scenario, review, and progress.
 */
(function () {
  const TODAYS_PHRASES = window.DATA.vocab.filter((v) => v.level === 1 || v.topic === "fillers");

  function nextIncompleteLesson() {
    const state = Storage_IV.get();
    for (const unit of window.DATA.units) {
      for (const lid of unit.lessonIds) {
        if (!state.progress.completedLessons[lid]) return { unit, lessonId: lid };
      }
    }
    return null;
  }

  function pickTodaysPhrase() {
    const day = new Date().getDate() + new Date().getMonth() * 31;
    return TODAYS_PHRASES[day % TODAYS_PHRASES.length];
  }

  function weakestVocab() {
    const state = Storage_IV.get();
    const entries = Object.entries(state.srs);
    if (!entries.length) return null;
    entries.sort((a, b) => (a[1].ease - a[1].lapses) - (b[1].ease - b[1].lapses));
    const worst = entries.find(([id]) => vocabById(id));
    return worst ? vocabById(worst[0]) : null;
  }

  function screen(main) {
    const state = Storage_IV.get();
    if (!state.profile.onboarded) { Router.go("onboarding"); return; }

    const wrap = el("div", "stack");
    main.appendChild(wrap);

    // Hero: today's Italian
    const phrase = pickTodaysPhrase();
    const hero = el("div", "home-hero");
    hero.innerHTML = `<div class="card-eyebrow" style="color:rgba(255,255,255,0.75);">Today's Italian</div>
      <div class="phrase-it">${phrase.italian}</div>
      <div class="phrase-en">${phrase.english}</div>`;
    const heroPlay = el("button", "audio-btn", "🔊 Listen");
    heroPlay.style.marginTop = "12px";
    heroPlay.addEventListener("click", () => AudioIV.speak(phrase.italian.replace(/\(.*?\)/g, "")));
    hero.appendChild(heroPlay);
    wrap.appendChild(hero);

    // The only way to reach Home signed out is the auth-gate's explicit
    // "continue offline" escape hatch — make that state visible so it's
    // clear progress isn't syncing yet.
    const loggedIn = window.AuthIV && window.AuthIV.getUser();
    if (!loggedIn) {
      const banner = el("div", "callout row-between");
      banner.innerHTML = `<span>💾 You're in offline mode — sign in to back up this progress.</span>`;
      const btn = el("button", "btn btn-primary btn-sm", "Sign in");
      btn.style.flexShrink = "0";
      btn.addEventListener("click", () => Router.go("auth"));
      banner.appendChild(btn);
      wrap.appendChild(banner);
    }

    // Streak / XP row
    const statsRow = el("div", "row-between card card-flat");
    statsRow.innerHTML = `<div class="row"><span class="streak-flame">🔥</span><strong>${state.progress.streak}</strong><span class="exercise-subprompt" style="margin:0;">day streak</span></div>
      <div class="xp-chip">${state.progress.xp} XP</div>`;
    wrap.appendChild(statsRow);

    // Flagship paths — always one tap away, since these are the app's defining features
    const flagship = el("div", "grid-3");
    flagship.appendChild(flagshipCard("💬", "Keep Talking", "survival"));
    flagship.appendChild(flagshipCard("👨‍👩‍👧", "Family Italian", "family"));
    flagship.appendChild(flagshipCard("🗺️", "My Italy", "my-italy"));
    wrap.appendChild(flagship);

    // Continue Your Journey
    const cont = nextIncompleteLesson();
    wrap.appendChild(sectionTitle("Continue Your Journey"));
    if (cont) {
      const lesson = lessonById(cont.lessonId);
      const card = el("div", "card card-row");
      card.style.cursor = "pointer";
      card.innerHTML = `<div class="unit-icon">${cont.unit.icon}</div>
        <div style="flex:1;"><div class="card-eyebrow">${cont.unit.title}</div><div class="card-title">${lesson.title}</div><div class="exercise-subprompt" style="margin:0;">${lesson.goal}</div></div>
        <div>›</div>`;
      card.addEventListener("click", () => Router.go("lesson/" + lesson.id));
      wrap.appendChild(card);
    } else {
      wrap.appendChild(el("div", "card", "You've completed the current curriculum slice — check Review or Travel Mode to keep going!"));
    }

    // Story continuation — surface whichever story arc isn't finished yet
    const story = window.DATA.stories.find((s) => s.chapters.some((c) => !Progress.isLessonComplete(c.id))) || window.DATA.stories[0];
    const storyDone = story.chapters.filter((c) => Progress.isLessonComplete(c.id)).length;
    wrap.appendChild(sectionTitle("Story: " + story.title, "stories"));
    const storyCard = el("div", "card card-row");
    storyCard.style.cursor = "pointer";
    const nextChapter = story.chapters[Math.min(storyDone, story.chapters.length - 1)];
    storyCard.innerHTML = `<div class="unit-icon">📖</div>
      <div style="flex:1;"><div class="card-eyebrow">${storyDone}/${story.chapters.length} chapters</div><div class="card-title">${nextChapter.title}</div></div><div>›</div>`;
    storyCard.addEventListener("click", () => Router.go("story/" + story.id + "/" + nextChapter.id));
    wrap.appendChild(storyCard);

    // Practice weakest skill
    const weak = weakestVocab();
    wrap.appendChild(sectionTitle("Practice"));
    const practiceCard = el("div", "card card-row");
    practiceCard.style.cursor = "pointer";
    practiceCard.innerHTML = weak
      ? `<div class="unit-icon">🎯</div><div style="flex:1;"><div class="card-eyebrow">Weakest recall</div><div class="card-title">${weak.italian}</div><div class="exercise-subprompt" style="margin:0;">${weak.english}</div></div><div>›</div>`
      : `<div class="unit-icon">🎯</div><div style="flex:1;"><div class="card-title">Start a review session</div></div><div>›</div>`;
    practiceCard.addEventListener("click", () => Router.go("review"));
    wrap.appendChild(practiceCard);

    // Explore Italy
    const culture = window.DATA.culture[Math.floor(Math.random() * window.DATA.culture.length)];
    wrap.appendChild(sectionTitle("Explore Italy"));
    const cultureCard = el("div", "card card-row");
    cultureCard.style.cursor = "pointer";
    cultureCard.innerHTML = `<div class="unit-icon">🏺</div><div style="flex:1;"><div class="card-title">${culture.title}</div><div class="exercise-subprompt" style="margin:0;">${culture.teaser}</div></div><div>›</div>`;
    cultureCard.addEventListener("click", () => Router.go("culture/" + culture.id));
    wrap.appendChild(cultureCard);

    // Real Life scenario
    const scenario = window.DATA.scenarios[Math.floor(Math.random() * window.DATA.scenarios.length)];
    wrap.appendChild(sectionTitle("Real Life"));
    const scnCard = el("div", "card card-row");
    scnCard.style.cursor = "pointer";
    scnCard.innerHTML = `<div class="unit-icon">${scenario.icon}</div><div style="flex:1;"><div class="card-title">${scenario.title}</div><div class="exercise-subprompt" style="margin:0;">${scenario.situation}</div></div><div>›</div>`;
    scnCard.addEventListener("click", () => Router.go("scenario/" + scenario.id));
    wrap.appendChild(scnCard);

    // Review
    wrap.appendChild(sectionTitle("Review"));
    const dueCount = Object.keys(state.srs).filter((id) => SRS.isDue(state, id)).length;
    const reviewCard = el("div", "card card-row");
    reviewCard.style.cursor = "pointer";
    reviewCard.innerHTML = `<div class="unit-icon">🔁</div><div style="flex:1;"><div class="card-title">${dueCount} item${dueCount === 1 ? "" : "s"} due</div><div class="exercise-subprompt" style="margin:0;">Mixed formats — vocab, listening, and grammar patterns.</div></div><div>›</div>`;
    reviewCard.addEventListener("click", () => Router.go("review"));
    wrap.appendChild(reviewCard);

    // Progress
    wrap.appendChild(sectionTitle("Your Progress", "progress"));
    const canDo = Progress.getCanDoList().slice(0, 4);
    const list = el("ul", "milestone-list");
    canDo.forEach((s) => {
      const li = el("li", "");
      li.innerHTML = `<span class="milestone-check ${s.achieved ? "done" : "todo"}">✓</span><span>${s.statement}</span>`;
      list.appendChild(li);
    });
    wrap.appendChild(list);
  }

  function flagshipCard(icon, label, route) {
    const c = el("div", "card card-flat", `<div style="font-size:1.4rem;">${icon}</div><div style="font-weight:700;font-size:var(--fs-sm);">${label}</div>`);
    c.style.cursor = "pointer";
    c.style.textAlign = "center";
    c.addEventListener("click", () => Router.go(route));
    return c;
  }

  function sectionTitle(text, link) {
    const wrap = el("div", "section-title");
    wrap.appendChild(el("h2", "", text));
    if (link) {
      const a = el("button", "btn-ghost", "See all →");
      a.addEventListener("click", () => Router.go(link));
      wrap.appendChild(a);
    }
    return wrap;
  }

  Router.register("home", screen);
})();
