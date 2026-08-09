/* Story Engine Player — recurring characters, continuity across chapters,
 * dialogue with audio + translations, embedded culture, then comprehension. */
(function () {
  function screen(main, params) {
    const storyId = params.segments[0];
    const chapterId = params.segments[1];
    const story = (window.DATA.stories || []).find((s) => s.id === storyId);
    if (!story) { main.appendChild(el("div", "card", "Story not found.")); return; }
    const chapterIndex = story.chapters.findIndex((c) => c.id === chapterId);
    const chapter = story.chapters[chapterIndex] || story.chapters[0];

    renderDialogue();

    function characterFor(id) { return story.characters.find((c) => c.id === id) || { name: id, color: "var(--color-ink-faint)" }; }

    function renderDialogue() {
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);
      wrap.appendChild(el("div", "story-chapter-header", `<div class="card-eyebrow">${story.title}</div><h1>${chapter.title}</h1>`));
      if (chapterIndex === 0) wrap.appendChild(el("p", "", story.setting));
      wrap.appendChild(el("div", "", story.characters.map((c) => `<span class="character-chip" style="border-left:4px solid ${c.color};">${c.name}</span>`).join(" ")));

      const dialogueBox = el("div", "card");
      chapter.dialogue.forEach((line) => {
        const ch = characterFor(line.speaker);
        const row = el("div", "dialogue-line");
        const avatar = el("div", "dialogue-avatar", ch.name[0]);
        avatar.style.background = ch.color;
        row.appendChild(avatar);
        const bubble = el("div", "dialogue-bubble");
        bubble.innerHTML = `<div class="dialogue-speaker">${ch.name}</div><div>${line.it}</div><div class="dialogue-english">${line.en}</div>`;
        const playBtn = el("button", "audio-btn", "🔊");
        playBtn.style.marginTop = "6px";
        playBtn.addEventListener("click", () => AudioIV.speak(line.it));
        bubble.appendChild(playBtn);
        row.appendChild(bubble);
        dialogueBox.appendChild(row);
      });
      wrap.appendChild(dialogueBox);

      if (chapter.culturalId) {
        const c = (window.DATA.culture || []).find((x) => x.id === chapter.culturalId);
        if (c) wrap.appendChild(el("div", "callout callout-culture", `<div class="callout-title">Culture: ${c.title}</div><p>${c.body}</p>`));
      }

      const startBtn = el("button", "btn btn-primary btn-lg btn-block", "Continue to comprehension");
      startBtn.addEventListener("click", renderExercises);
      wrap.appendChild(startBtn);
    }

    function renderExercises() {
      main.innerHTML = "";
      const exWrap = el("div", "");
      main.appendChild(exWrap);
      ExerciseEngine.run(exWrap, chapter.exercises, {
        onComplete: (pct) => renderComplete(pct),
        onExit: () => Router.go("home")
      });
    }

    function renderComplete(pct) {
      Progress.markLessonComplete(chapter.id, pct);
      Storage_IV.update((s) => { s.progress.storyProgress[story.id] = Math.max(s.progress.storyProgress[story.id] || 0, chapterIndex + 1); });
      main.innerHTML = "";
      const wrap = el("div", "stack");
      main.appendChild(wrap);
      wrap.appendChild(el("h1", "", "Chapter complete"));
      wrap.appendChild(el("div", "card", `<div class="row-between"><span>Comprehension</span><strong>${pct}%</strong></div>`));
      const nextChapter = story.chapters[chapterIndex + 1];
      if (nextChapter) {
        const nextBtn = el("button", "btn btn-primary btn-lg btn-block", "Next: " + nextChapter.title);
        nextBtn.addEventListener("click", () => Router.go("story/" + story.id + "/" + nextChapter.id));
        wrap.appendChild(nextBtn);
      } else {
        wrap.appendChild(el("div", "callout", "You followed a full Italian family story from start to finish. Buonissimo!"));
      }
      const homeBtn = el("button", "btn btn-outline btn-block", "Back to Home");
      homeBtn.addEventListener("click", () => Router.go("home"));
      wrap.appendChild(homeBtn);
    }
  }

  Router.register("story", screen);
})();
