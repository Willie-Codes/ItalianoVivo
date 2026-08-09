/* Family Italian Pathway screen. */
(function () {
  function screen(main, params) {
    const id = params.segments[0];
    if (!id) return renderList();
    const lesson = window.DATA.family.find((f) => f.id === id);
    if (!lesson) return renderList();
    renderLesson(lesson);

    function renderList() {
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);
      wrap.appendChild(el("h1", "", "Family Italian"));
      wrap.appendChild(el("p", "", "Many people learn Italian for family. This path teaches the language you actually use with relatives — warmth, teasing, stories, and respect."));
      window.DATA.family.forEach((f) => {
        const done = Progress.isLessonComplete(f.id);
        const card = el("div", "card card-row");
        card.style.cursor = "pointer";
        card.innerHTML = `<div class="unit-icon">${f.icon}</div><div style="flex:1;"><div class="card-title">${f.title}</div></div><div>${done ? "✓" : "›"}</div>`;
        card.addEventListener("click", () => Router.go("family/" + f.id));
        wrap.appendChild(card);
      });
    }

    function renderLesson(f) {
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);
      const back = el("button", "btn-ghost", "← Family Italian");
      back.addEventListener("click", () => Router.go("family"));
      wrap.appendChild(back);
      wrap.appendChild(el("h1", "", f.icon + " " + f.title));
      wrap.appendChild(el("p", "", f.intro));
      if (f.culturalId) {
        const c = (window.DATA.culture || []).find((x) => x.id === f.culturalId);
        if (c) wrap.appendChild(el("div", "callout callout-culture", `<div class="callout-title">Culture: ${c.title}</div><p>${c.body}</p>`));
      }
      (f.teach || []).forEach((t) => {
        const card = el("div", "card card-flat");
        card.innerHTML = `<div style="font-family:var(--font-display);font-size:1.15rem;">${t.it}</div><div class="exercise-subprompt">${t.en}</div>${t.note ? `<div class="feedback-note">${t.note}</div>` : ""}`;
        const play = el("button", "audio-btn", "🔊");
        play.addEventListener("click", () => AudioIV.speak(t.it.replace(/\(.*?\)/g, "")));
        card.appendChild(play);
        wrap.appendChild(card);
      });
      const startBtn = el("button", "btn btn-primary btn-lg btn-block", "Practice this");
      startBtn.addEventListener("click", () => {
        main.innerHTML = "";
        const exWrap = el("div", "");
        main.appendChild(exWrap);
        ExerciseEngine.run(exWrap, f.exercises.filter(Boolean), {
          onComplete: (pct) => {
            Progress.markLessonComplete(f.id, pct);
            main.innerHTML = "";
            main.appendChild(el("div", "stack", `<h1>Well done</h1><div class="card"><div class="row-between"><span>Score</span><strong>${pct}%</strong></div></div>`));
            const btn = el("button", "btn btn-primary btn-lg btn-block", "Back to Family Italian");
            btn.addEventListener("click", () => Router.go("family"));
            main.appendChild(btn);
          },
          onExit: () => Router.go("family")
        });
      });
      wrap.appendChild(startBtn);
    }
  }

  Router.register("family", screen);
})();
