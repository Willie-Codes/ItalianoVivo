/* My Italy — a visual journal-map of regions unlocked through learning progress. */
(function () {
  function screen(main) {
    const state = Storage_IV.get();
    const wrap = el("div", "stack");
    main.appendChild(wrap);
    wrap.appendChild(el("h1", "", "My Italy"));
    wrap.appendChild(el("p", "", "Your growing ability to experience Italy through Italian. Complete travel content and stories to unlock regions."));

    const grid = el("div", "italy-map-grid");
    window.DATA.regions.forEach((r) => {
      const unlocked = !!state.progress.unlockedRegions[r.id];
      const card = el("div", "map-region " + (unlocked ? "unlocked" : "locked"));
      card.innerHTML = `<div style="font-size:2rem;">${unlocked ? r.emoji : "🔒"}</div><div style="font-weight:700;">${r.name}</div>`;
      if (unlocked) {
        card.style.cursor = "pointer";
        card.addEventListener("click", () => showRegion(r));
      }
      grid.appendChild(card);
    });
    wrap.appendChild(grid);

    const detailBox = el("div", "");
    wrap.appendChild(detailBox);

    function showRegion(r) {
      detailBox.innerHTML = "";
      detailBox.appendChild(el("div", "card",
        `<div class="card-title">${r.emoji} ${r.name}</div><p>${r.description}</p><div class="callout callout-regional"><div class="callout-title">Listen for this</div>${r.linguisticNote}</div>`));
    }

    wrap.appendChild(el("div", "section-title", "<h2>Achievements</h2>"));
    const achList = el("div", "grid-2");
    const achievements = [
      { id: "first_conversation", title: "First Conversation", desc: "Completed your first Italian exchange." },
      { id: "skill_sk_no_english", title: "No English", desc: "Completed a lesson entirely in Italian." },
      { id: "scenario_scn_restaurant_full_no_hints", title: "Restaurant Ready", desc: "Completed the restaurant scenario without hints." },
      { id: "skill_sk_family_dinner", title: "Family Dinner", desc: "Completed a simulated family dinner." },
      { id: "skill_sk_rome_ready", title: "Roman Traveler", desc: "Completed the essential Rome travel curriculum." },
      { id: "skill_sk_bologna_story", title: "Storyteller's Guest", desc: "Followed a full Italian family story." },
      { id: "skill_sk_florence_ready", title: "Florentine Traveler", desc: "Completed the essential Florence travel curriculum." },
      { id: "skill_sk_naples_ready", title: "Neapolitan Traveler", desc: "Completed the essential Naples travel curriculum." },
      { id: "skill_sk_venice_ready", title: "Venetian Traveler", desc: "Completed the essential Venice travel curriculum." },
      { id: "skill_sk_sicily_ready", title: "Sicilian Traveler", desc: "Completed the essential Sicily travel curriculum." },
      { id: "skill_sk_level2_complete", title: "Everyday Italian, Mastered", desc: "Completed the full Everyday Italian curriculum." },
      { id: "skill_sk_tell_story", title: "Storyteller", desc: "Told a short story about something that happened recently." },
      { id: "skill_sk_level3_complete", title: "Social Italian, Mastered", desc: "Completed the full Social Italian curriculum." },
      { id: "skill_sk_level4_complete", title: "Independent Traveler", desc: "Completed the full Independent Traveler curriculum." },
      { id: "skill_sk_sicily_wedding_story", title: "Wedding Guest", desc: "Followed a full Italian wedding story from start to finish." }
    ];
    achievements.forEach((a) => {
      const got = !!state.progress.achievements[a.id];
      const card = el("div", "card card-flat" + (got ? "" : " badge-lock"));
      card.innerHTML = `<div style="font-size:1.5rem;">${got ? "🏅" : "🔒"}</div><strong>${a.title}</strong><div class="exercise-subprompt">${a.desc}</div>`;
      achList.appendChild(card);
    });
    wrap.appendChild(achList);
  }

  Router.register("my-italy", screen);
})();
