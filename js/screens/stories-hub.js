/* Stories hub — browse all story arcs (now that there's more than one). */
(function () {
  function screen(main) {
    const wrap = el("div", "stack");
    main.appendChild(wrap);
    wrap.appendChild(el("h1", "", "Stories"));
    wrap.appendChild(el("p", "", "Recurring characters, real situations, and the vocabulary and grammar woven right into them."));

    window.DATA.stories.forEach((story) => {
      const done = story.chapters.filter((c) => Progress.isLessonComplete(c.id)).length;
      const total = story.chapters.length;
      const finished = done === total;
      const nextChapter = story.chapters[Math.min(done, total - 1)];
      const card = el("div", "card card-row");
      card.style.cursor = "pointer";
      card.innerHTML = `<div class="unit-icon">📖</div>
        <div style="flex:1;">
          <div class="card-eyebrow">${done}/${total} chapters${finished ? " — complete" : ""}</div>
          <div class="card-title">${story.title}</div>
          <div class="exercise-subprompt" style="margin:0;">${finished ? "Revisit any chapter" : nextChapter.title}</div>
          <div class="progress-track" style="margin-top:8px;"><div class="progress-fill" style="width:${Math.round((done/total)*100)}%"></div></div>
        </div>`;
      card.addEventListener("click", () => Router.go("story/" + story.id + "/" + nextChapter.id));
      wrap.appendChild(card);
    });
  }

  Router.register("stories", screen);
})();
