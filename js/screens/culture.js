/* Explore Italy — cultural modules tied to language, plus "What Did They Say?"
 * a searchable phrase reference (curated database, no AI) for figuring out
 * something you heard while traveling. */
(function () {
  function screen(main, params) {
    const id = params.segments[0];
    if (!id) return renderList();
    const note = window.DATA.culture.find((c) => c.id === id);
    if (!note) return renderList();
    renderDetail(note);

    function renderList() {
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);
      wrap.appendChild(el("h1", "", "Explore Italy"));
      wrap.appendChild(el("p", "", "Culture as part of the language, not a separate encyclopedia."));

      // "What Did They Say?" search tool
      const searchCard = el("div", "card");
      searchCard.innerHTML = `<div class="card-title">🔎 What Did They Say?</div><div class="exercise-subprompt">Heard something in Italian and not sure what it meant? Search it here.</div>`;
      const input = el("input", "text-input");
      input.placeholder = "Type what you heard, e.g. 'vabbe' or 'daje'...";
      input.style.marginTop = "10px";
      const resultsBox = el("div", "");
      resultsBox.style.marginTop = "10px";
      searchCard.appendChild(input);
      searchCard.appendChild(resultsBox);
      input.addEventListener("input", () => {
        const q = ExerciseEngine.normalize(input.value);
        resultsBox.innerHTML = "";
        if (!q) return;
        const matches = window.DATA.vocab.filter((v) =>
          ExerciseEngine.normalize(v.italian).indexOf(q) !== -1 || ExerciseEngine.normalize(v.english).indexOf(q) !== -1
        ).slice(0, 5);
        if (!matches.length) { resultsBox.appendChild(el("div", "exercise-subprompt", "No match yet — try a shorter fragment.")); return; }
        matches.forEach((m) => {
          resultsBox.appendChild(el("div", "card card-flat",
            `<strong>${m.italian}</strong> — ${m.english}${m.usageNote ? `<div class="feedback-note">${m.usageNote}</div>` : ""}${m.regionalNote ? `<div class="feedback-note">📍 ${m.regionalNote}</div>` : ""}`));
        });
      });
      wrap.appendChild(searchCard);

      window.DATA.culture.forEach((c) => {
        const card = el("div", "card card-row");
        card.style.cursor = "pointer";
        card.innerHTML = `<div class="unit-icon">🏺</div><div style="flex:1;"><div class="card-title">${c.title}</div><div class="exercise-subprompt" style="margin:0;">${c.teaser}</div></div><div>›</div>`;
        card.addEventListener("click", () => Router.go("culture/" + c.id));
        wrap.appendChild(card);
      });
    }

    function renderDetail(c) {
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);
      const back = el("button", "btn-ghost", "← Explore Italy");
      back.addEventListener("click", () => Router.go("culture"));
      wrap.appendChild(back);
      wrap.appendChild(el("h1", "", c.title));
      wrap.appendChild(el("p", "", c.body));
      if (c.vocabLinks && c.vocabLinks.length) {
        wrap.appendChild(el("h3", "", "Related phrases"));
        c.vocabLinks.forEach((vid) => {
          const v = vocabById(vid);
          if (!v) return;
          const card = el("div", "card card-flat");
          card.innerHTML = `<strong>${v.italian}</strong> — ${v.english}`;
          const play = el("button", "audio-btn", "🔊");
          play.addEventListener("click", () => AudioIV.speak(v.italian.replace(/\(.*?\)/g, "")));
          card.appendChild(play);
          wrap.appendChild(card);
        });
      }
    }
  }

  Router.register("culture", screen);
})();
