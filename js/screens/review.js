/* Spaced Repetition Review — mixes formats (flashcard / MCQ / listening)
 * so users can't just memorize an answer's position. Reviews items already
 * seen in lessons; falls back to a sample of core vocab if the learner is new. */
(function () {
  function screen(main) {
    const state = Storage_IV.get();
    const studiedIds = Object.keys(state.srs).filter((id) => vocabById(id));
    const dueIds = SRS.dueItems(state, studiedIds);
    let pool = dueIds.length ? dueIds : studiedIds;
    if (!pool.length) pool = window.DATA.vocab.filter((v) => v.level === 1).slice(0, 8).map((v) => v.id);
    pool = shuffle(pool).slice(0, 12);

    const wrap = el("div", "");
    main.appendChild(wrap);
    const intro = el("div", "stack");
    intro.appendChild(el("h1", "", "Review"));
    intro.appendChild(el("p", "", `${pool.length} items ready — mixed formats so you're recalling, not just recognizing positions.`));
    const startBtn = el("button", "btn btn-primary btn-lg btn-block", "Start review");
    intro.appendChild(startBtn);
    wrap.appendChild(intro);

    startBtn.addEventListener("click", () => {
      wrap.innerHTML = "";
      const exercises = ExerciseFactory.mixedReview(pool);
      ExerciseEngine.run(wrap, exercises, {
        onComplete: (pct) => renderDone(pct),
        onExit: () => Router.go("home")
      });
    });

    function renderDone(pct) {
      wrap.innerHTML = "";
      wrap.appendChild(el("div", "stack", `<h1>Review complete</h1>
        <div class="card"><div class="row-between"><span>Accuracy</span><strong>${pct}%</strong></div></div>`));
      const btn = el("button", "btn btn-primary btn-lg btn-block", "Back to Home");
      btn.addEventListener("click", () => Router.go("home"));
      wrap.appendChild(btn);
    }

    function shuffle(arr) { return arr.slice().sort(() => Math.random() - 0.5); }
  }

  Router.register("review", screen);
})();
