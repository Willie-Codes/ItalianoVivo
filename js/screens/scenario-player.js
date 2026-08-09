/* Real-World Scenario Player — progressively removes hints, ending with an
 * open-construction challenge graded against a deterministic checklist. */
(function () {
  function screen(main, params) {
    const id = params.segments[0];
    const scenario = (window.DATA.scenarios || []).find((s) => s.id === id);
    if (!scenario) { main.appendChild(el("div", "card", "Scenario not found.")); return; }

    const wrap = el("div", "stack");
    main.appendChild(wrap);
    wrap.appendChild(el("h1", "", scenario.icon + " " + scenario.title));
    wrap.appendChild(el("div", "callout", scenario.situation));
    const startBtn = el("button", "btn btn-primary btn-lg btn-block", "Begin scenario");
    wrap.appendChild(startBtn);

    startBtn.addEventListener("click", () => {
      main.innerHTML = "";
      const exWrap = el("div", "");
      main.appendChild(exWrap);
      const exercises = scenario.steps.map((s, i) => Object.assign({ id: scenario.id + "_step" + i }, s));
      ExerciseEngine.run(exWrap, exercises, {
        onComplete: (pct) => {
          Progress.markLessonComplete(scenario.id, pct);
          if (pct === 100) Progress.unlockAchievement("scenario_" + scenario.id + "_no_hints");
          main.innerHTML = "";
          main.appendChild(el("div", "stack", `<h1>Scenario complete</h1>
            <div class="card"><div class="row-between"><span>How you did</span><strong>${pct}%</strong></div>
            <div class="progress-track" style="margin-top:8px;"><div class="progress-fill" style="width:${pct}%"></div></div></div>
            <div class="callout">You just handled a real situation entirely in Italian — that's the whole point.</div>`));
          const btn = el("button", "btn btn-primary btn-lg btn-block", "Back to Home");
          btn.addEventListener("click", () => Router.go("home"));
          main.appendChild(btn);
        },
        onExit: () => Router.go("home")
      });
    });
  }

  Router.register("scenario", screen);
})();
