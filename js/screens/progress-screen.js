/* Full Progress screen — meaningful can-do statements over XP theater. */
(function () {
  function screen(main) {
    const state = Storage_IV.get();
    const wrap = el("div", "stack");
    main.appendChild(wrap);
    wrap.appendChild(el("h1", "", "Your Progress"));

    const stats = el("div", "grid-3");
    stats.appendChild(statCard("🔥", state.progress.streak, "day streak"));
    stats.appendChild(statCard("⭐", state.progress.xp, "XP"));
    stats.appendChild(statCard("✅", Object.keys(state.progress.completedLessons).length, "lessons done"));
    wrap.appendChild(stats);

    wrap.appendChild(el("h2", "", "What you can actually do"));
    const list = el("ul", "milestone-list");
    Progress.getCanDoList().forEach((s) => {
      const li = el("li", "");
      li.innerHTML = `<span class="milestone-check ${s.achieved ? "done" : "todo"}">✓</span><span>${s.statement}</span>`;
      list.appendChild(li);
    });
    wrap.appendChild(list);

    const italyBtn = el("button", "btn btn-secondary btn-block", "🗺️ View My Italy map");
    italyBtn.addEventListener("click", () => Router.go("my-italy"));
    wrap.appendChild(italyBtn);

    function statCard(icon, value, label) {
      return el("div", "card card-flat", `<div style="font-size:1.5rem;">${icon}</div><div style="font-size:1.4rem;font-weight:800;">${value}</div><div class="exercise-subprompt">${label}</div>`);
    }
  }

  Router.register("progress", screen);
})();
