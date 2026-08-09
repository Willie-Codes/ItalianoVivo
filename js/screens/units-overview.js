/* Curriculum / "Learn" path — structured progression, grouped by level.
 * This is where the full curriculum lives; Home stays a curated dashboard. */
(function () {
  function flattenLessonOrder() {
    const order = [];
    window.DATA.units.forEach((u) => u.lessonIds.forEach((lid) => order.push(lid)));
    return order;
  }

  function screen(main) {
    const state = Storage_IV.get();
    const order = flattenLessonOrder();
    const wrap = el("div", "stack");
    main.appendChild(wrap);
    wrap.appendChild(el("h1", "", "Curriculum"));
    wrap.appendChild(el("p", "", "A structured path from first words to genuine conversational independence."));

    window.DATA.levels.forEach((level) => {
      const units = window.DATA.units.filter((u) => u.level === level.id);
      if (!units.length) return;
      wrap.appendChild(el("div", "section-title", `<h2>Level ${level.id}: ${level.title}</h2>`));
      wrap.appendChild(el("p", "exercise-subprompt", level.description));
      const unitList = el("div", "unit-list");
      units.forEach((u) => {
        const card = el("div", "card unit-card");
        const info = el("div", "", `<div class="card-title">${u.icon} ${u.title}</div>`);
        const dots = el("div", "lesson-dot-row");
        u.lessonIds.forEach((lid) => {
          const lesson = lessonById(lid);
          const idx = order.indexOf(lid);
          const done = !!state.progress.completedLessons[lid];
          const prevDone = idx === 0 || !!state.progress.completedLessons[order[idx - 1]];
          const locked = !done && !prevDone;
          const dot = el("div", "lesson-dot " + (done ? "done" : locked ? "locked" : "current"), done ? "✓" : (u.lessonIds.indexOf(lid) + 1));
          dot.title = lesson ? lesson.title : lid;
          if (!locked) dot.addEventListener("click", () => Router.go("lesson/" + lid));
          dots.appendChild(dot);
        });
        info.appendChild(dots);
        card.appendChild(info);
        unitList.appendChild(card);
      });
      wrap.appendChild(unitList);
    });

    wrap.appendChild(el("div", "section-title", "<h2>More Paths</h2>"));
    const more = el("div", "grid-2");
    more.appendChild(pathCard("💬", "Keep the Conversation Going", "survival"));
    more.appendChild(pathCard("👨‍👩‍👧", "Family Italian", "family"));
    more.appendChild(pathCard("✈️", "Travel Mode", "travel"));
    more.appendChild(pathCard("🗣️", "Pronunciation", "pronunciation"));
    more.appendChild(pathCard("📖", "Stories", "stories"));
    more.appendChild(pathCard("📔", "Dictionary", "dictionary"));
    more.appendChild(pathCard("🧩", "Grammar Reference", "grammar"));
    wrap.appendChild(more);

    function pathCard(icon, title, route) {
      const c = el("div", "card card-flat", `<div style="font-size:1.5rem;">${icon}</div><div style="font-weight:700;">${title}</div>`);
      c.style.cursor = "pointer";
      c.addEventListener("click", () => Router.go(route));
      return c;
    }
  }

  Router.register("learn", screen);
})();
