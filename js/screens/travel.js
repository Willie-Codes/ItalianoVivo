/* Travel Mode — choose a destination, prepare with real, specific language
 * (not stereotypes). Rome is the fully-fleshed flagship city. */
(function () {
  function screen(main, params) {
    const cityId = params.segments[0];
    const sectionId = params.segments[1];
    if (!cityId) return renderCityList();
    const city = window.DATA.travel.cities.find((c) => c.id === cityId);
    if (!city) return renderCityList();
    if (!sectionId) return renderCityDetail(city);
    const section = city.sections.find((s) => s.id === sectionId);
    if (!section) return renderCityDetail(city);
    renderSection(city, section);

    function renderCityList() {
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);
      wrap.appendChild(el("h1", "", "Travel Mode"));
      wrap.appendChild(el("p", "", "Choose a destination and prepare for it with language you'll actually use there."));
      window.DATA.travel.cities.forEach((c) => {
        const card = el("div", "city-card");
        card.style.background = c.gradient;
        card.innerHTML = `<h3>${c.name}</h3><div class="city-sub">${c.region} — ${c.teaser}</div>`;
        card.addEventListener("click", () => Router.go("travel/" + c.id));
        wrap.appendChild(card);
      });
      const offlineNote = el("div", "callout", "<div class=\"callout-title\">Offline-ready</div>Everything in Travel Mode already works without internet — there's no server, so there's nothing to lose signal to.");
      wrap.appendChild(offlineNote);
    }

    function renderCityDetail(c) {
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);
      const back = el("button", "btn-ghost", "← All cities");
      back.addEventListener("click", () => Router.go("travel"));
      wrap.appendChild(back);
      wrap.appendChild(el("h1", "", c.name));
      wrap.appendChild(el("p", "", c.teaser));
      c.sections.forEach((s) => {
        const done = Progress.isLessonComplete(s.id);
        const card = el("div", "card card-row");
        card.style.cursor = "pointer";
        card.innerHTML = `<div class="unit-icon">${s.icon}</div><div style="flex:1;"><div class="card-title">${s.title}</div></div><div>${done ? "✓" : "›"}</div>`;
        card.addEventListener("click", () => Router.go("travel/" + c.id + "/" + s.id));
        wrap.appendChild(card);
      });
    }

    function renderSection(c, s) {
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);
      const back = el("button", "btn-ghost", "← " + c.name);
      back.addEventListener("click", () => Router.go("travel/" + c.id));
      wrap.appendChild(back);
      wrap.appendChild(el("h1", "", s.icon + " " + s.title));
      (s.phrases || []).forEach((p) => {
        const card = el("div", "card card-flat");
        card.innerHTML = `<div style="font-family:var(--font-display);font-size:1.15rem;">${p.it}</div><div class="exercise-subprompt">${p.en}</div>${p.note ? `<div class="feedback-note">${p.note}</div>` : ""}`;
        const play = el("button", "audio-btn", "🔊");
        play.addEventListener("click", () => AudioIV.speak(p.it));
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
            main.appendChild(el("div", "stack", `<h1>Well prepared!</h1><div class="card"><div class="row-between"><span>Score</span><strong>${pct}%</strong></div></div>`));
            const btn = el("button", "btn btn-primary btn-lg btn-block", "Back to " + c.name);
            btn.addEventListener("click", () => Router.go("travel/" + c.id));
            main.appendChild(btn);
          },
          onExit: () => Router.go("travel/" + c.id)
        });
      });
      wrap.appendChild(startBtn);
    }
  }

  Router.register("travel", screen);
})();
