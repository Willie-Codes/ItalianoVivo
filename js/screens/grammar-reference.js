/* Grammar Reference — traditional conjugation tables and an irregular verb
 * lookup, for learners who want explicit "Go Deeper" material alongside the
 * contextual grammar notes woven into lessons. */
(function () {
  function table(headerCells, rows) {
    const wrap = el("div", "card card-flat");
    wrap.style.overflowX = "auto";
    const t = document.createElement("table");
    t.style.width = "100%";
    t.style.borderCollapse = "collapse";
    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    headerCells.forEach((h) => {
      const th = document.createElement("th");
      th.textContent = h;
      th.style.textAlign = "left";
      th.style.padding = "6px 8px";
      th.style.borderBottom = "2px solid rgba(43,39,35,0.15)";
      th.style.fontSize = "var(--fs-sm)";
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    t.appendChild(thead);
    const tbody = document.createElement("tbody");
    rows.forEach((r) => {
      const tr = document.createElement("tr");
      r.forEach((cell) => {
        const td = document.createElement("td");
        td.textContent = cell;
        td.style.padding = "6px 8px";
        td.style.borderBottom = "1px solid rgba(43,39,35,0.08)";
        tr.appendChild(td);
      });
      t.appendChild(tr);
    });
    t.appendChild(tbody);
    wrap.appendChild(t);
    return wrap;
  }

  function screen(main) {
    const wrap = el("div", "stack");
    main.appendChild(wrap);
    wrap.appendChild(el("h1", "", "Grammar Reference"));
    wrap.appendChild(el("p", "", "Explicit conjugation tables for learners who like to see the whole pattern at once. Everywhere else in the app, grammar shows up in context first — this is the reference shelf."));

    const tabRow = el("div", "row");
    tabRow.style.marginBottom = "12px";
    const tabs = [{ id: "patterns", label: "Regular Patterns" }, { id: "irregular", label: "Irregular Verbs" }, { id: "participles", label: "Past Participles" }];
    const body = el("div", "");
    let active = "patterns";

    function renderTabs() {
      tabRow.innerHTML = "";
      tabs.forEach((t) => {
        const btn = el("button", "btn btn-sm " + (active === t.id ? "btn-primary" : "btn-outline"), t.label);
        btn.addEventListener("click", () => { active = t.id; renderTabs(); renderBody(); });
        tabRow.appendChild(btn);
      });
    }

    function renderBody() {
      body.innerHTML = "";
      if (active === "patterns") renderPatterns();
      else if (active === "irregular") renderIrregular();
      else renderParticiples();
    }

    function renderPatterns() {
      const grouped = {};
      window.DATA.regularPatterns.forEach((p) => {
        grouped[p.tense] = grouped[p.tense] || [];
        grouped[p.tense].push(p);
      });
      Object.keys(grouped).forEach((tense) => {
        body.appendChild(el("h2", "", tense));
        grouped[tense].forEach((p) => {
          body.appendChild(el("div", "card-eyebrow", `${p.group} — e.g. ${p.example}`));
          body.appendChild(table(window.DATA.pronouns, [p.endings]));
          if (p.note) body.appendChild(el("div", "callout callout-grammar", p.note));
        });
      });
    }

    function renderIrregular() {
      const searchInput = el("input", "text-input");
      searchInput.placeholder = "Search a verb (e.g. 'andare', 'to want')...";
      body.appendChild(searchInput);
      const list = el("div", "stack-sm");
      list.style.marginTop = "12px";
      body.appendChild(list);

      function renderList(query) {
        list.innerHTML = "";
        const q = ExerciseEngine.normalize(query || "");
        const verbs = window.DATA.irregularVerbs.filter((v) =>
          !q || ExerciseEngine.normalize(v.italian).indexOf(q) !== -1 || ExerciseEngine.normalize(v.english).indexOf(q) !== -1
        );
        verbs.forEach((v) => {
          const card = el("div", "card card-flat");
          card.innerHTML = `<div class="row-between"><div style="font-family:var(--font-display);font-size:1.2rem;">${v.italian}</div><span class="exercise-subprompt" style="margin:0;">${v.english}</span></div>`;
          const play = el("button", "audio-btn", "🔊");
          play.addEventListener("click", () => AudioIV.speak(v.italian));
          card.appendChild(play);
          card.appendChild(table(window.DATA.pronouns, [v.present]));
          card.appendChild(el("div", "feedback-note", `Passato prossimo: ${v.passatoProssimo.helper} + ${v.passatoProssimo.participle}`));
          if (v.note) card.appendChild(el("div", "callout callout-grammar", v.note));
          card.appendChild(el("div", "", `<em>"${v.example.it}"</em><div class="exercise-subprompt">${v.example.en}</div>`));
          list.appendChild(card);
        });
        if (!verbs.length) list.appendChild(el("div", "exercise-subprompt", "No matches."));
      }
      let debounce = null;
      searchInput.addEventListener("input", () => { clearTimeout(debounce); debounce = setTimeout(() => renderList(searchInput.value), 120); });
      renderList("");
    }

    function renderParticiples() {
      const data = window.DATA.participles;
      body.appendChild(el("h2", "", data.title));
      body.appendChild(table(["Pattern", "Example"], data.regular.map((r) => [r.group, r.example])));
      body.appendChild(el("h3", "", "Common irregular participles"));
      body.appendChild(table(["Verb", "Participle"], data.irregularHighlights.map((r) => [r.verb, r.participle])));
    }

    renderTabs();
    wrap.appendChild(tabRow);
    wrap.appendChild(body);
    renderBody();
  }

  Router.register("grammar", screen);
})();
