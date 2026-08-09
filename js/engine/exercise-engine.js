/* Exercise Engine — a single, reusable, DATA-DRIVEN renderer.
 * A lesson/scenario/story defines exercises as plain data objects; this engine
 * decides how to render and grade them. No exercise type requires bespoke
 * per-lesson code. This is how the app scales to hundreds of lessons without
 * touching the UI layer.
 *
 * Supported `type` values (mapped to the 14 exercise types from the spec):
 *   multiple_choice   -> also covers scenario_choice, cultural_question, reading_comprehension
 *   matching
 *   flashcard         -> vocabulary review
 *   fill_blank        -> also covers dialogue_completion
 *   word_order         -> sentence construction; mode:'listening' covers "order what you heard"
 *   translation        -> free-typed translation, checked against accepted-answer variants
 *   dictation          -> free-typed transcription of audio (variant of translation, same-language)
 *   speaking           -> shadowing / pronunciation, self-assessed (no AI grading)
 *
 * exercise.mode can add: 'listening' (plays audio, may hide Italian text until after answering)
 */
window.ExerciseEngine = (function () {
  function normalize(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "") // strip accents for lenient matching
      .replace(/[.,!?'"]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isAcceptable(userAnswer, acceptedList) {
    const u = normalize(userAnswer);
    if (!u) return false;
    return acceptedList.some((a) => normalize(a) === u);
  }

  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function audioButton(text, label) {
    const btn = el("button", "audio-btn", `🔊 ${label || "Listen"}`);
    btn.type = "button";
    btn.addEventListener("click", () => {
      btn.classList.add("playing");
      AudioIV.speak(text, { onEnd: () => btn.classList.remove("playing") });
    });
    return btn;
  }

  /**
   * Run a sequence of exercises inside `container`.
   * opts: { onComplete(scorePct), onExit(), onItemGraded(itemId, correctBool) }
   */
  function run(container, exercises, opts) {
    opts = opts || {};
    let idx = 0;
    let correctCount = 0;
    let graded = 0;

    function renderProgressHeader() {
      const wrap = el("div", "stack-sm");
      const track = el("div", "progress-track");
      const fill = el("div", "progress-fill");
      fill.style.width = Math.round((idx / exercises.length) * 100) + "%";
      track.appendChild(fill);
      wrap.appendChild(track);
      const label = el("div", "exercise-subprompt", `Exercise ${idx + 1} of ${exercises.length}`);
      wrap.appendChild(label);
      return wrap;
    }

    function finish() {
      const pct = exercises.length ? Math.round((correctCount / exercises.length) * 100) : 100;
      if (opts.onComplete) opts.onComplete(pct);
    }

    function next() {
      idx += 1;
      if (idx >= exercises.length) { finish(); return; }
      renderCurrent();
    }

    function grade(itemCorrect, vocabId) {
      graded += 1;
      if (itemCorrect) correctCount += 1;
      if (vocabId) {
        Storage_IV.update((state) => SRS.grade(state, vocabId, itemCorrect ? 4 : 2));
      }
      if (opts.onItemGraded) opts.onItemGraded(exercises[idx].id, itemCorrect);
    }

    function renderCurrent() {
      container.innerHTML = "";
      const ex = exercises[idx];
      container.appendChild(renderProgressHeader());
      const card = el("div", "card exercise-card");
      container.appendChild(card);

      const renderer = renderers[ex.type] || renderers.multiple_choice;
      renderer(card, ex, { grade, next, exitBtn: opts.onExit });
    }

    renderCurrent();
    return { skip: next };
  }

  function continueBtn(card, onClick, label) {
    const wrap = el("div", "row", "");
    wrap.style.marginTop = "20px";
    const btn = el("button", "btn btn-primary btn-lg btn-block", label || "Continue");
    btn.addEventListener("click", onClick);
    wrap.appendChild(btn);
    card.appendChild(wrap);
    btn.focus();
  }

  function feedback(card, correct, explanation) {
    const banner = el("div", "feedback-banner " + (correct ? "feedback-correct" : "feedback-incorrect"),
      (correct ? "✓ Esatto! That's right." : "Not quite.") +
      (explanation ? `<div class="feedback-note">${explanation}</div>` : "")
    );
    card.appendChild(banner);
  }

  const renderers = {
    multiple_choice(card, ex, ctx) {
      card.appendChild(el("div", "exercise-prompt", ex.prompt));
      if (ex.passage) {
        card.appendChild(el("div", "callout", `<div class="callout-title">${ex.passage.title || "Read this"}</div>${ex.passage.it}<div class="exercise-subprompt">${ex.passage.en || ""}</div>`));
      }
      if (ex.audioText) card.appendChild(audioButton(ex.audioText, "Listen"));
      const optWrap = el("div", "");
      card.appendChild(optWrap);
      let answered = false;
      ex.options.forEach((opt) => {
        const btn = el("button", "option-btn", opt.text);
        btn.type = "button";
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          Array.from(optWrap.children).forEach((c) => (c.disabled = true));
          if (opt.correct) btn.classList.add("correct");
          else btn.classList.add("incorrect");
          if (!opt.correct) {
            const correctBtn = Array.from(optWrap.children).find((_, i) => ex.options[i].correct);
            if (correctBtn) correctBtn.classList.add("correct");
          }
          feedback(card, !!opt.correct, ex.explanation);
          ctx.grade(!!opt.correct, ex.vocabId);
          continueBtn(card, ctx.next);
        });
        optWrap.appendChild(btn);
      });
    },

    matching(card, ex, ctx) {
      card.appendChild(el("div", "exercise-prompt", ex.prompt || "Match the pairs."));
      const state = { leftSel: null, matched: new Set() };
      const leftItems = ex.pairs.map((p, i) => ({ i, text: p.left }));
      const rightItems = ex.pairs.map((p, i) => ({ i, text: p.right }))
        .sort(() => Math.random() - 0.5);
      const grid = el("div", "grid-2");
      const leftCol = el("div", "stack-sm");
      const rightCol = el("div", "stack-sm");
      grid.appendChild(leftCol); grid.appendChild(rightCol);
      card.appendChild(grid);

      function refresh() {
        leftCol.innerHTML = ""; rightCol.innerHTML = "";
        leftItems.forEach((item) => {
          const btn = el("button", "option-btn", item.text);
          if (state.matched.has(item.i)) btn.classList.add("correct");
          if (state.leftSel === item.i) btn.classList.add("selected");
          btn.disabled = state.matched.has(item.i);
          btn.addEventListener("click", () => { state.leftSel = item.i; refresh(); });
          leftCol.appendChild(btn);
        });
        rightItems.forEach((item) => {
          const btn = el("button", "option-btn", item.text);
          if (state.matched.has(item.i)) btn.classList.add("correct");
          btn.disabled = state.matched.has(item.i);
          btn.addEventListener("click", () => {
            if (state.leftSel === null) return;
            if (state.leftSel === item.i) {
              state.matched.add(item.i);
              state.leftSel = null;
              refresh();
              if (state.matched.size === ex.pairs.length) {
                feedback(card, true, ex.explanation);
                ctx.grade(true, ex.vocabId);
                continueBtn(card, ctx.next);
              }
            } else {
              btn.classList.add("incorrect");
              setTimeout(() => btn.classList.remove("incorrect"), 400);
            }
          });
          rightCol.appendChild(btn);
        });
      }
      refresh();
    },

    flashcard(card, ex, ctx) {
      card.appendChild(el("div", "exercise-subprompt", "Tap the card to flip. Then rate how well you knew it."));
      const flash = el("div", "flashcard");
      const inner = el("div", "flashcard-inner");
      const front = el("div", "flashcard-face", `<div><div style="font-family:var(--font-display);font-size:1.5rem;">${ex.front}</div>${ex.frontSub ? `<div class="exercise-subprompt">${ex.frontSub}</div>` : ""}</div>`);
      const back = el("div", "flashcard-face flashcard-back", `<div><div style="font-size:1.3rem;font-weight:700;">${ex.back}</div>${ex.backSub ? `<div class="exercise-subprompt">${ex.backSub}</div>` : ""}</div>`);
      inner.appendChild(front); inner.appendChild(back);
      flash.appendChild(inner);
      card.appendChild(flash);
      if (ex.audioText) card.appendChild(audioButton(ex.audioText, "Hear it"));
      flash.tabIndex = 0;
      flash.setAttribute("role", "button");
      flash.setAttribute("aria-label", "Flashcard, tap or press Enter to flip");
      flash.addEventListener("click", () => flash.classList.toggle("flipped"));
      flash.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flash.classList.toggle("flipped"); } });

      const rateWrap = el("div", "grid-3");
      rateWrap.style.marginTop = "16px";
      const ratings = [{ q: 2, label: "Again", cls: "btn-outline" }, { q: 4, label: "Good", cls: "btn-secondary" }, { q: 5, label: "Easy", cls: "btn-success" }];
      ratings.forEach((r) => {
        const btn = el("button", "btn " + r.cls, r.label);
        btn.addEventListener("click", () => {
          ctx.grade(r.q >= 4, ex.vocabId || ex.id);
          ctx.next();
        });
        rateWrap.appendChild(btn);
      });
      card.appendChild(rateWrap);
    },

    fill_blank(card, ex, ctx) {
      card.appendChild(el("div", "exercise-prompt", ex.prompt));
      if (ex.audioText) card.appendChild(audioButton(ex.audioText, "Listen"));
      card.appendChild(el("div", "", `<span style="font-size:1.2rem;">${ex.template.replace("___", '<strong style="border-bottom:2px solid var(--color-terracotta);">_____</strong>')}</span>`));
      const bankWrap = el("div", "word-bank");
      let chosen = null;
      let answered = false;
      if (ex.wordBank && ex.wordBank.length) {
        ex.wordBank.forEach((word) => {
          const chip = el("button", "word-chip", word);
          chip.type = "button";
          chip.addEventListener("click", () => {
            if (answered) return;
            chosen = word;
            Array.from(bankWrap.children).forEach((c) => c.classList.remove("selected"));
            chip.style.borderColor = "var(--color-adriatic)";
            submit();
          });
          bankWrap.appendChild(chip);
        });
        card.appendChild(bankWrap);
      } else {
        const input = el("input", "text-input");
        input.type = "text";
        input.placeholder = "Type your answer...";
        input.addEventListener("keydown", (e) => { if (e.key === "Enter") { chosen = input.value; submit(); } });
        card.appendChild(input);
        const submitBtn = el("button", "btn btn-primary", "Check");
        submitBtn.style.marginTop = "12px";
        submitBtn.addEventListener("click", () => { chosen = input.value; submit(); });
        card.appendChild(submitBtn);
      }

      function submit() {
        if (answered || !chosen) return;
        answered = true;
        const correct = isAcceptable(chosen, ex.accepted);
        feedback(card, correct, ex.explanation || `The natural answer: "${ex.accepted[0]}"`);
        ctx.grade(correct, ex.vocabId);
        continueBtn(card, ctx.next);
      }
    },

    word_order(card, ex, ctx) {
      card.appendChild(el("div", "exercise-prompt", ex.prompt || "Put the words in the correct order."));
      if (ex.audioText) card.appendChild(audioButton(ex.audioText, "Listen"));
      const slotRow = el("div", "answer-slot-row");
      const bank = el("div", "word-bank");
      card.appendChild(slotRow);
      card.appendChild(bank);
      const built = [];
      const words = ex.words.map((w, i) => ({ w, i, used: false }));
      const checkBtn = el("button", "btn btn-primary btn-block", "Check answer");
      checkBtn.style.marginTop = "8px";
      checkBtn.style.display = "none";
      checkBtn.addEventListener("click", checkAnswer);
      card.appendChild(checkBtn);

      function renderBank() {
        bank.innerHTML = "";
        words.forEach((item) => {
          const chip = el("button", "word-chip" + (item.used ? " used" : ""), item.w);
          chip.disabled = item.used;
          chip.addEventListener("click", () => {
            item.used = true;
            built.push(item);
            renderBank(); renderSlots();
          });
          bank.appendChild(chip);
        });
      }
      function renderSlots() {
        slotRow.innerHTML = "";
        built.forEach((item) => {
          const chip = el("button", "word-chip", item.w);
          chip.addEventListener("click", () => {
            item.used = false;
            const bi = built.indexOf(item);
            built.splice(bi, 1);
            renderBank(); renderSlots();
          });
          slotRow.appendChild(chip);
        });
        checkBtn.style.display = built.length === words.length ? "" : "none";
      }
      renderBank(); renderSlots();

      function checkAnswer() {
        const userSeq = built.map((b) => normalize(b.w)).join(" ");
        const correctSeq = normalize(ex.correctOrder.join(" "));
        const alt = (ex.acceptedOrders || []).map((o) => normalize(o.join(" ")));
        const correct = userSeq === correctSeq || alt.includes(userSeq);
        feedback(card, correct, ex.explanation || `Natural word order: "${ex.correctOrder.join(" ")}"`);
        ctx.grade(correct, ex.vocabId);
        continueBtn(card, ctx.next);
      }
    },

    translation(card, ex, ctx) {
      card.appendChild(el("div", "exercise-prompt", ex.prompt || "Translate:"));
      card.appendChild(el("div", "callout", ex.sourceText));
      if (ex.audioText) card.appendChild(audioButton(ex.audioText, "Listen"));
      const input = el("textarea", "text-input");
      input.rows = 2;
      input.placeholder = ex.targetLang === "it" ? "Scrivi in italiano..." : "Write in English...";
      card.appendChild(input);
      const btn = el("button", "btn btn-primary", "Check");
      btn.style.marginTop = "12px";
      card.appendChild(btn);
      btn.addEventListener("click", () => {
        const correct = isAcceptable(input.value, ex.acceptedAnswers);
        feedback(card, correct, ex.explanation || `A natural way to say it: "${ex.acceptedAnswers[0]}"` + (ex.acceptedAnswers.length > 1 ? ` (also accepted: ${ex.acceptedAnswers.slice(1).join(", ")})` : ""));
        ctx.grade(correct, ex.vocabId);
        continueBtn(card, ctx.next);
      });
    },

    dictation(card, ex, ctx) {
      card.appendChild(el("div", "exercise-prompt", ex.prompt || "Listen and type exactly what you hear."));
      card.appendChild(audioButton(ex.audioText, "Play"));
      const slowBtn = el("button", "audio-btn", "🐢 Slower");
      slowBtn.style.marginLeft = "8px";
      slowBtn.addEventListener("click", () => AudioIV.speak(ex.audioText, { speed: "slow" }));
      card.appendChild(slowBtn);
      const input = el("input", "text-input");
      input.type = "text";
      input.style.marginTop = "16px";
      input.placeholder = "Type what you heard...";
      card.appendChild(input);
      const btn = el("button", "btn btn-primary", "Check");
      btn.style.marginTop = "12px";
      card.appendChild(btn);
      const submit = () => {
        const correct = isAcceptable(input.value, [ex.audioText].concat(ex.acceptedAnswers || []));
        feedback(card, correct, `Full sentence: "${ex.audioText}"` + (ex.translation ? ` — ${ex.translation}` : ""));
        ctx.grade(correct, ex.vocabId);
        continueBtn(card, ctx.next);
      };
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
      btn.addEventListener("click", submit);
    },

    speaking(card, ex, ctx) {
      card.appendChild(el("div", "exercise-prompt", ex.prompt || "Listen, then record yourself saying it."));
      card.appendChild(el("div", "card-flat card", `<div style="font-family:var(--font-display);font-size:1.3rem;">${ex.italian}</div>${ex.translation ? `<div class="exercise-subprompt">${ex.translation}</div>` : ""}`));
      const row = el("div", "row"); row.style.marginTop = "16px";
      row.appendChild(audioButton(ex.italian, "Hear native pace"));
      const slow = el("button", "audio-btn", "🐢 Slow");
      slow.addEventListener("click", () => AudioIV.speak(ex.italian, { speed: "slow" }));
      row.appendChild(slow);
      card.appendChild(row);

      const recWrap = el("div", "row"); recWrap.style.marginTop = "16px";
      const recBtn = el("button", "btn btn-secondary", "🎙️ Record myself");
      const status = el("span", "exercise-subprompt", "");
      recWrap.appendChild(recBtn); recWrap.appendChild(status);
      card.appendChild(recWrap);

      const playbackWrap = el("div", ""); playbackWrap.style.marginTop = "12px";
      card.appendChild(playbackWrap);

      if (!AudioIV.micSupported()) {
        status.textContent = "Microphone recording isn't available on this device/browser — you can still practice by listening and repeating aloud.";
      }

      recBtn.addEventListener("click", () => {
        if (AudioIV.isRecording()) return;
        recBtn.textContent = "⏺ Recording... click to stop";
        status.textContent = "";
        AudioIV.startRecording((url) => {
          recBtn.textContent = "🎙️ Record again";
          playbackWrap.innerHTML = "";
          const audioEl = document.createElement("audio");
          audioEl.controls = true;
          audioEl.src = url;
          playbackWrap.appendChild(el("div", "exercise-subprompt", "Your recording — compare it to the native pace above."));
          playbackWrap.appendChild(audioEl);
        }, (err) => { status.textContent = err; recBtn.textContent = "🎙️ Record myself"; });
        setTimeout(() => {
          recBtn.onclick = () => { AudioIV.stopRecording(); recBtn.onclick = null; };
        }, 50);
      });

      card.appendChild(el("div", "callout callout-grammar", `<div class="callout-title">Self-check</div>${(ex.checklist || ["Did you stress the right syllable?", "Did you double any consonants that need doubling?", "Did your rhythm match the native version?"]).map((c) => `<div class="checklist-item">☐ ${c}</div>`).join("")}`));

      continueBtn(card, ctx.next, "I practiced this — continue");
    },

    /* Open-ended construction, evaluated deterministically against a checklist
     * of expected vocabulary/phrases rather than pretending to freely grade
     * arbitrary language. This is how the app handles "order a full meal",
     * "handle this whole situation" style challenges without AI. */
    open_response(card, ex, ctx) {
      card.appendChild(el("div", "exercise-prompt", ex.prompt));
      if (ex.context) card.appendChild(el("div", "callout", ex.context));
      const input = el("textarea", "text-input");
      input.rows = 4;
      input.placeholder = "Scrivi la tua risposta in italiano...";
      card.appendChild(input);
      const hintBtn = el("button", "hint-toggle", "Need a hint?");
      card.appendChild(hintBtn);
      const hintBox = el("div", "callout callout-grammar", ex.hint || "Think about what a native speaker would need to cover here.");
      hintBox.style.display = "none";
      card.appendChild(hintBox);
      hintBtn.addEventListener("click", () => { hintBox.style.display = hintBox.style.display === "none" ? "" : "none"; });

      const btn = el("button", "btn btn-primary", "Check my response");
      btn.style.marginTop = "12px";
      card.appendChild(btn);

      btn.addEventListener("click", () => {
        const text = normalize(input.value);
        const results = ex.checklist.map((item) => {
          const hit = item.accepted.some((a) => text.indexOf(normalize(a)) !== -1);
          return { label: item.label, hit };
        });
        const hitCount = results.filter((r) => r.hit).length;
        const correct = hitCount >= Math.ceil(ex.checklist.length * 0.6);
        const list = results.map((r) => `<div class="checklist-item">${r.hit ? "✅" : "⬜"} ${r.label}</div>`).join("");
        card.appendChild(el("div", "feedback-banner " + (correct ? "feedback-correct" : "feedback-incorrect"),
          `You covered ${hitCount} of ${ex.checklist.length} things a natural response would include:` +
          `<div style="margin-top:8px;">${list}</div>`));
        ctx.grade(correct, ex.vocabId);
        continueBtn(card, ctx.next);
        btn.disabled = true;
        input.disabled = true;
      });
    }
  };

  return { run, normalize, isAcceptable };
})();
