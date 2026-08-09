/* Dictionary — full searchable vocabulary reference.
 * Every entry shows pronunciation, gender/plural, an example sentence,
 * related phrases, formality, and regional notes wherever they exist —
 * not just a bare translation. Browse by topic, or search directly.
 */
(function () {
  const TOPIC_LABELS = {
    greetings: "Greetings", numbers: "Numbers", family: "Family", food: "Food",
    questions: "Questions & Essentials", verbs: "Essential Verbs", cafe: "Café",
    fillers: "Conversational Fillers", shopping: "Shopping", directions: "Directions",
    transportation: "Transportation", hotel: "Hotel", daily_routine: "Daily Routine",
    time: "Time & Dates", weather: "Weather", opinions: "Opinions & Preferences",
    invitations: "Invitations & Plans", story: "Telling a Story", emotions: "Emotions",
    relationships: "Relationships & Friends", problems: "Solving Problems",
    announcements: "Announcements", needs: "Explaining Needs", misunderstandings: "Misunderstandings",
    wedding: "Wedding & Celebrations"
  };

  function screen(main) {
    const vocab = (window.DATA.vocab || []).slice().sort((a, b) => a.italian.localeCompare(b.italian));
    const topics = Array.from(new Set(vocab.map((v) => v.topic))).sort();
    const state = { query: "", topic: null };

    const wrap = el("div", "stack");
    main.appendChild(wrap);
    wrap.appendChild(el("h1", "", "Dictionary"));
    wrap.appendChild(el("p", "", `${vocab.length} words and phrases — every one with pronunciation, an example, and how natural/formal it sounds, not just a bare translation.`));

    const searchInput = el("input", "text-input");
    searchInput.type = "search";
    searchInput.placeholder = "Search Italian or English (e.g. 'caffè', 'to go', 'boh')...";
    wrap.appendChild(searchInput);

    const chipRow = el("div", "word-bank");
    wrap.appendChild(chipRow);

    const resultsBox = el("div", "stack-sm");
    resultsBox.style.marginTop = "12px";
    wrap.appendChild(resultsBox);

    function renderChips() {
      chipRow.innerHTML = "";
      const allChip = el("button", "word-chip" + (state.topic === null ? " used" : ""), "All topics");
      allChip.style.opacity = state.topic === null ? "1" : "";
      allChip.addEventListener("click", () => { state.topic = null; render(); });
      chipRow.appendChild(allChip);
      topics.forEach((t) => {
        const chip = el("button", "word-chip", TOPIC_LABELS[t] || t);
        if (state.topic === t) chip.style.borderColor = "var(--color-terracotta)";
        chip.addEventListener("click", () => { state.topic = t; render(); });
        chipRow.appendChild(chip);
      });
    }

    function matches(v) {
      const q = ExerciseEngine.normalize(state.query);
      const topicOk = !state.topic || v.topic === state.topic;
      if (!topicOk) return false;
      if (!q) return true;
      return ExerciseEngine.normalize(v.italian).indexOf(q) !== -1 ||
             ExerciseEngine.normalize(v.english).indexOf(q) !== -1 ||
             (v.say && ExerciseEngine.normalize(v.say).indexOf(q) !== -1);
    }

    function wordCard(v) {
      const card = el("div", "card card-flat");
      const formalityTag = v.formality ? `<span class="tag-formality tag-${v.formality}">${v.formality}</span>` : "";
      const genderPlural = [v.gender ? (v.gender === "f" ? "feminine" : "masculine") : null, v.plural ? `plural: ${v.plural}` : null].filter(Boolean).join(" · ");
      card.innerHTML = `
        <div class="row-between">
          <div style="font-family:var(--font-display);font-size:1.15rem;">${v.italian}</div>
          ${formalityTag}
        </div>
        <div class="exercise-subprompt" style="margin:2px 0;">${v.english}${v.say ? ` — (${v.say})` : ""}</div>
        ${genderPlural ? `<div class="feedback-note">${genderPlural}</div>` : ""}
        ${v.example ? `<div style="margin-top:8px;"><em>"${v.example.it}"</em><div class="exercise-subprompt" style="margin:0;">${v.example.en}</div></div>` : ""}
        ${(v.related && v.related.length) ? `<div style="margin-top:8px;"><strong style="font-size:var(--fs-sm);">Related:</strong>` + v.related.map((r) => `<div class="feedback-note">${r.it} — ${r.en}</div>`).join("") + `</div>` : ""}
        ${v.usageNote ? `<div class="callout" style="margin-top:8px;padding:10px 14px;">${v.usageNote}</div>` : ""}
        ${v.regionalNote ? `<div class="callout callout-regional" style="margin-top:8px;padding:10px 14px;">📍 ${v.regionalNote}</div>` : ""}
      `;
      const play = el("button", "audio-btn", "🔊");
      play.style.marginTop = "8px";
      play.addEventListener("click", () => AudioIV.speak(v.italian.replace(/\(.*?\)/g, "").replace(/\/.*/, "")));
      card.appendChild(play);
      return card;
    }

    function render() {
      renderChips();
      resultsBox.innerHTML = "";
      const results = vocab.filter(matches);
      if (!state.query && !state.topic) {
        resultsBox.appendChild(el("div", "exercise-subprompt", "Search above, or pick a topic to browse."));
        return;
      }
      if (!results.length) {
        resultsBox.appendChild(el("div", "exercise-subprompt", "No matches — try a shorter or different search term."));
        return;
      }
      resultsBox.appendChild(el("div", "exercise-subprompt", `${results.length} result${results.length === 1 ? "" : "s"}`));
      results.slice(0, 60).forEach((v) => resultsBox.appendChild(wordCard(v)));
      if (results.length > 60) resultsBox.appendChild(el("div", "exercise-subprompt", `+ ${results.length - 60} more — narrow your search to see them.`));
    }

    let debounce = null;
    searchInput.addEventListener("input", () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => { state.query = searchInput.value; render(); }, 120);
    });

    render();
  }

  Router.register("dictionary", screen);
})();
