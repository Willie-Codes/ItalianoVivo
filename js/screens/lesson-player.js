/* Lesson Player — teach phase (natural-vs-textbook framing, audio, grammar/culture
 * callouts) followed by the data-driven exercise sequence, then a completion screen
 * with meaningful takeaways rather than just a score. */
(function () {
  function screen(main, params) {
    const lessonId = params.segments[0];
    const lesson = lessonById(lessonId);
    if (!lesson) { main.appendChild(el("div", "card", "Lesson not found.")); return; }

    renderTeach();

    function renderTeach() {
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);

      const back = el("button", "btn-ghost", "← Back");
      back.addEventListener("click", () => history.back());
      wrap.appendChild(back);

      wrap.appendChild(el("div", "card-eyebrow", unitById(lesson.unitId) ? unitById(lesson.unitId).title : ""));
      wrap.appendChild(el("h1", "", lesson.title));
      wrap.appendChild(el("div", "callout", `<div class="callout-title">Goal</div>${lesson.goal}`));
      if (lesson.intro) wrap.appendChild(el("p", "", lesson.intro));

      if (lesson.teach && lesson.teach.length) {
        lesson.teach.forEach((t) => {
          const card = el("div", "card card-flat");
          const formalityTag = t.formality ? `<span class="tag-formality tag-${t.formality}">${t.formality}</span>` : "";
          card.innerHTML = `<div class="row-between"><div style="font-family:var(--font-display);font-size:1.25rem;">${t.it}</div>${formalityTag}</div>
            <div class="exercise-subprompt">${t.en}</div>
            ${t.note ? `<div class="feedback-note">${t.note}</div>` : ""}`;
          const playBtn = el("button", "audio-btn", "🔊");
          playBtn.style.marginTop = "8px";
          playBtn.addEventListener("click", () => AudioIV.speak(t.it.replace(/\(.*?\)/g, "")));
          card.appendChild(playBtn);
          wrap.appendChild(card);
        });
      }

      if (lesson.grammarId) {
        const g = (window.DATA.grammar || []).find((x) => x.id === lesson.grammarId);
        if (g) {
          wrap.appendChild(el("div", "callout callout-grammar",
            `<div class="callout-title">Go Deeper: ${g.title}</div><p>${g.hook}</p><p>${g.explanation}</p>
             <details><summary>Grammar reference</summary><p class="feedback-note">${g.goDeeper}</p></details>`));
        }
      }
      if (lesson.culturalId) {
        const c = (window.DATA.culture || []).find((x) => x.id === lesson.culturalId);
        if (c) {
          wrap.appendChild(el("div", "callout callout-culture",
            `<div class="callout-title">Culture: ${c.title}</div><p>${c.body}</p>`));
        }
      }

      const startBtn = el("button", "btn btn-primary btn-lg btn-block", "Start exercises");
      startBtn.addEventListener("click", renderExercises);
      wrap.appendChild(startBtn);
    }

    function renderExercises() {
      main.innerHTML = "";
      const exWrap = el("div", "");
      main.appendChild(exWrap);
      const exitBtn = el("button", "btn-ghost", "✕ Exit lesson");
      exitBtn.addEventListener("click", () => Router.go("home"));
      main.insertBefore(exitBtn, exWrap);

      ExerciseEngine.run(exWrap, lesson.exercises.filter(Boolean), {
        onComplete: (pct) => renderComplete(pct),
        onExit: () => Router.go("home")
      });
    }

    function renderComplete(pct) {
      const wasFirstTime = !Progress.isLessonComplete(lesson.id);
      Progress.markLessonComplete(lesson.id, pct);
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);
      wrap.appendChild(el("div", "", `<div style="font-size:3rem;text-align:center;">${pct >= 80 ? "🎉" : pct >= 50 ? "👍" : "💪"}</div>`));
      wrap.appendChild(el("h1", "", pct >= 80 ? "Ottimo lavoro!" : "Lesson complete"));
      wrap.appendChild(el("div", "card", `<div class="row-between"><span>Score</span><strong>${pct}%</strong></div>
        <div class="progress-track" style="margin-top:8px;"><div class="progress-fill" style="width:${pct}%"></div></div>`));
      wrap.appendChild(el("div", "callout", `<div class="callout-title">You can now say:</div>${lesson.goal}`));

      const newSkills = Progress.getCanDoList().filter((s) => s.achieved && s.requiredLessonIds.includes(lesson.id));
      if (newSkills.length) {
        wrap.appendChild(el("div", "callout callout-grammar",
          `<div class="callout-title">New ability unlocked</div>${newSkills.map((s) => s.statement).join("<br>")}`));
      }

      const row = el("div", "stack-sm");
      const homeBtn = el("button", "btn btn-primary btn-lg btn-block", "Continue");
      homeBtn.addEventListener("click", () => Router.go("home"));
      row.appendChild(homeBtn);
      if (pct < 100) {
        const retryBtn = el("button", "btn btn-outline btn-block", "Try again for a better score");
        retryBtn.addEventListener("click", renderExercises);
        row.appendChild(retryBtn);
      }
      wrap.appendChild(row);
    }
  }

  Router.register("lesson", screen);
})();
