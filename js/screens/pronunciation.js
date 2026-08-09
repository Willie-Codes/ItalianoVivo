/* Pronunciation Trainer — structured explanations (not AI grading).
 * Native pace via TTS, optional self-recording for side-by-side comparison. */
(function () {
  const SOUNDS = [
    { id: "vowels", title: "The Five Vowels", explain: "Italian vowels are pure and consistent — a, e, i, o, u never glide the way English vowels do. 'E' and 'o' each have an open and closed version, but don't worry about that distinction until later; getting the five vowels crisp and short matters far more at first.", examples: ["casa", "penna", "vino", "sole", "luna"] },
    { id: "double_consonants", title: "Double Consonants", explain: "Italian actually pronounces doubled consonants for longer than single ones — it's a real, audible difference, not just spelling. 'Sono' (I am) vs 'sonno' (sleep) are genuinely different words because of that doubled 'n'.", examples: ["sono / sonno", "casa / cassa", "papa / pappa"] },
    { id: "gli", title: "'Gli'", explain: "This is the trickiest sound for English speakers — a single palatal sound, roughly like the 'lli' in 'million' but softer and produced with the tongue pressed against the roof of the mouth, not a hard 'g' at all.", examples: ["famiglia", "figlio", "gli"] },
    { id: "gn", title: "'Gn'", explain: "Like the 'ny' in 'canyon' — a single nasal sound, never a hard 'g' followed by 'n'.", examples: ["gnocchi", "bagno", "signora"] },
    { id: "r", title: "The Italian 'R'", explain: "A light tap of the tongue against the ridge behind your front teeth — closer to a fast Spanish 'r' than the English 'r'. It should never sound like the American 'r'.", examples: ["Roma", "grazie", "treno"] },
    { id: "c_ch", title: "'C' and 'Ch'", explain: "'C' before e/i is soft, like English 'ch' in 'cheese' ('ciao', 'cena'). 'C' before a/o/u, or 'ch' before e/i, is hard like English 'k' ('casa', 'che', 'chi').", examples: ["ciao", "cena", "che", "chi", "casa"] },
    { id: "g_gh", title: "'G' and 'Gh'", explain: "Same pattern as c/ch: 'g' before e/i is soft like English 'j' ('gente', 'giorno'). 'g' before a/o/u, or 'gh' before e/i, is hard like English 'g' in 'go' ('gatto', 'spaghetti').", examples: ["gente", "giorno", "gatto", "spaghetti"] },
    { id: "sc", title: "'Sc'", explain: "Before e/i, 'sc' sounds like English 'sh' ('pesce', 'sciare'). Before a/o/u, it's a hard 'sk' sound ('scuola', 'scarpa').", examples: ["pesce", "sciare", "scuola", "scarpa"] }
  ];

  function screen(main) {
    const wrap = el("div", "stack");
    main.appendChild(wrap);
    wrap.appendChild(el("h1", "", "Pronunciation"));
    wrap.appendChild(el("p", "", "No AI grading here — just clear explanations, native-pace audio, and the ability to record yourself and compare."));

    SOUNDS.forEach((s) => {
      const card = el("div", "card");
      card.innerHTML = `<div class="card-title">${s.title}</div><p>${s.explain}</p>`;
      const exWrap = el("div", "word-bank");
      s.examples.forEach((word) => {
        const chip = el("button", "word-chip", word);
        chip.addEventListener("click", () => AudioIV.speak(word.split(" / ")[0], { speed: "slow" }));
        exWrap.appendChild(chip);
      });
      card.appendChild(exWrap);
      wrap.appendChild(card);
    });

    wrap.appendChild(el("h2", "", "Try It Yourself"));
    const record = el("div", "card");
    record.innerHTML = `<p>Pick a word above, listen closely, then record yourself and compare.</p>`;
    const recBtn = el("button", "btn btn-secondary", "🎙️ Record myself saying \"famiglia\"");
    const status = el("div", "exercise-subprompt", "");
    const playbackWrap = el("div", "");
    record.appendChild(recBtn); record.appendChild(status); record.appendChild(playbackWrap);
    wrap.appendChild(record);

    if (!AudioIV.micSupported()) status.textContent = "Microphone recording isn't available on this device/browser.";

    recBtn.addEventListener("click", () => {
      if (AudioIV.isRecording()) return;
      recBtn.textContent = "⏺ Recording... click to stop";
      AudioIV.startRecording((url) => {
        recBtn.textContent = "🎙️ Record again";
        playbackWrap.innerHTML = "";
        const audioEl = document.createElement("audio");
        audioEl.controls = true; audioEl.src = url;
        playbackWrap.appendChild(el("div", "exercise-subprompt", "Your recording:"));
        playbackWrap.appendChild(audioEl);
      }, (err) => { status.textContent = err; });
      setTimeout(() => { recBtn.onclick = () => { AudioIV.stopRecording(); recBtn.onclick = null; }; }, 50);
    });
  }

  Router.register("pronunciation", screen);
})();
