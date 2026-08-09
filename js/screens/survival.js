/* Keep the Conversation Going — conversation-survival module screen. */
(function () {
  function screen(main, params) {
    const id = params.segments[0];
    if (!id) return renderList();
    const unit = window.DATA.survival.find((s) => s.id === id);
    if (!unit) return renderList();
    renderUnit(unit);

    function renderList() {
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);
      wrap.appendChild(el("h1", "", "Keep the Conversation Going"));
      wrap.appendChild(el("p", "", "The classic language-learning problem: you know Italian, but when someone speaks to you, you freeze. This module exists to fix exactly that."));
      window.DATA.survival.forEach((s) => {
        const done = Progress.isLessonComplete(s.id);
        const card = el("div", "card card-row");
        card.style.cursor = "pointer";
        card.innerHTML = `<div class="unit-icon">${s.icon}</div><div style="flex:1;"><div class="card-title">${s.title}</div><div class="exercise-subprompt" style="margin:0;">${s.scenario}</div></div><div>${done ? "✓" : "›"}</div>`;
        card.addEventListener("click", () => Router.go("survival/" + s.id));
        wrap.appendChild(card);
      });
    }

    function renderUnit(s) {
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);
      const back = el("button", "btn-ghost", "← Keep the Conversation Going");
      back.addEventListener("click", () => Router.go("survival"));
      wrap.appendChild(back);
      wrap.appendChild(el("h1", "", s.icon + " " + s.title));
      wrap.appendChild(el("div", "callout", s.scenario));
      (s.teach || []).forEach((t) => {
        const card = el("div", "card card-flat");
        card.innerHTML = `<div style="font-family:var(--font-display);font-size:1.15rem;">${t.it}</div><div class="exercise-subprompt">${t.en}</div>`;
        const play = el("button", "audio-btn", "🔊");
        play.addEventListener("click", () => AudioIV.speak(t.it.replace(/\[.*?\]/g, "cosa").replace(/"/g, "")));
        card.appendChild(play);
        wrap.appendChild(card);
      });
      const startBtn = el("button", "btn btn-primary btn-lg btn-block", "Practice this");
      startBtn.addEventListener("click", () => {
        main.innerHTML = "";
        const exWrap = el("div", "");
        main.appendChild(exWrap);
        ExerciseEngine.run(exWrap, s.exercises.filter(Boolean), {
          onComplete: (pct) => {
            Progress.markLessonComplete(s.id, pct);
            main.innerHTML = "";
            main.appendChild(el("div", "stack", `<h1>Nice work</h1><div class="card"><div class="row-between"><span>Score</span><strong>${pct}%</strong></div></div>`));
            const btn = el("button", "btn btn-primary btn-lg btn-block", "Back");
            btn.addEventListener("click", () => Router.go("survival"));
            main.appendChild(btn);
          },
          onExit: () => Router.go("survival")
        });
      });
      wrap.appendChild(startBtn);
    }
  }

  Router.register("survival", screen);
})();
