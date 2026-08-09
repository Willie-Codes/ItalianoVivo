/* Onboarding: goals -> level -> recommended path -> "first five minutes" lesson
 * that ends with the learner having actually spoken/constructed Italian. */
(function () {
  const GOALS = [
    { id: "family", icon: "👨‍👩‍👧", label: "Family & heritage" },
    { id: "travel", icon: "✈️", label: "Upcoming travel" },
    { id: "partner", icon: "💞", label: "My partner speaks Italian" },
    { id: "work", icon: "💼", label: "Work" },
    { id: "moving", icon: "🏡", label: "Moving to Italy" },
    { id: "culture", icon: "🎭", label: "Culture & curiosity" }
  ];
  const LEVELS = [
    { id: "brand_new", label: "Brand new", desc: "I know a handful of words at most." },
    { id: "some", label: "Some basics", desc: "I know greetings and simple phrases." },
    { id: "returning", label: "Coming back to it", desc: "I studied before but I'm rusty." },
    { id: "conversational", label: "Somewhat conversational", desc: "I can get by but want to go further." }
  ];

  function screen(main) {
    const state = { step: 0, goals: [], level: null };

    function render() {
      main.innerHTML = "";
      const wrap = el("div", "onboarding-screen");
      main.appendChild(wrap);
      const steps = [renderWelcome, renderGoals, renderLevel, renderPath, renderFirstFive];
      const progress = el("div", "onboarding-progress");
      for (let i = 0; i < steps.length; i++) {
        progress.appendChild(el("span", i <= state.step ? "done" : ""));
      }
      if (state.step > 0) wrap.appendChild(progress);
      steps[state.step](wrap);
    }

    function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }

    function renderWelcome(wrap) {
      wrap.appendChild(el("div", "", `<div style="font-size:3rem;text-align:center;">🇮🇹</div>`));
      wrap.appendChild(el("h1", "", "Benvenuto a Italiano Vivo"));
      wrap.appendChild(el("p", "", "Not another app for completing lessons. This one is for actually communicating — with family, in Italy, in real conversations."));
      wrap.appendChild(el("p", "", "In about five minutes, you'll have a real exchange in Italian. Let's start."));
      const btn = el("button", "btn btn-primary btn-lg btn-block", "Cominciamo — Let's begin");
      btn.addEventListener("click", () => { state.step = 1; render(); });
      wrap.appendChild(btn);
    }

    function renderGoals(wrap) {
      wrap.appendChild(el("h2", "", "Why Italian?"));
      wrap.appendChild(el("p", "", "Pick everything that applies — this shapes what we recommend first."));
      const grid = el("div", "goal-grid");
      GOALS.forEach((g) => {
        const card = el("div", "goal-card" + (state.goals.includes(g.id) ? " selected" : ""),
          `<div class="goal-icon">${g.icon}</div><div>${g.label}</div>`);
        card.setAttribute("role", "checkbox");
        card.setAttribute("aria-checked", state.goals.includes(g.id));
        card.tabIndex = 0;
        const toggle = () => {
          const i = state.goals.indexOf(g.id);
          if (i === -1) state.goals.push(g.id); else state.goals.splice(i, 1);
          render();
        };
        card.addEventListener("click", toggle);
        card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
        grid.appendChild(card);
      });
      wrap.appendChild(grid);
      const btn = el("button", "btn btn-primary btn-lg btn-block", "Continue");
      btn.style.marginTop = "24px";
      btn.disabled = state.goals.length === 0;
      btn.addEventListener("click", () => { state.step = 2; render(); });
      wrap.appendChild(btn);
    }

    function renderLevel(wrap) {
      wrap.appendChild(el("h2", "", "Where are you starting from?"));
      wrap.appendChild(el("p", "", "Be honest — we'll adjust as you go either way."));
      const list = el("div", "stack-sm");
      LEVELS.forEach((l) => {
        const card = el("div", "goal-card" + (state.level === l.id ? " selected" : ""),
          `<strong>${l.label}</strong><div class="exercise-subprompt" style="margin:0;">${l.desc}</div>`);
        card.tabIndex = 0;
        card.setAttribute("role", "radio");
        card.setAttribute("aria-checked", state.level === l.id);
        const choose = () => { state.level = l.id; render(); };
        card.addEventListener("click", choose);
        card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(); } });
        list.appendChild(card);
      });
      wrap.appendChild(list);
      const btn = el("button", "btn btn-primary btn-lg btn-block", "Continue");
      btn.style.marginTop = "24px";
      btn.disabled = !state.level;
      btn.addEventListener("click", () => { state.step = 3; render(); });
      wrap.appendChild(btn);
    }

    function renderPath(wrap) {
      wrap.appendChild(el("h2", "", "Your path"));
      const primaryGoal = GOALS.find((g) => g.id === state.goals[0]);
      const pathText = {
        family: "We'll prioritize Family Italian and childhood-story grammar early, alongside the core foundations.",
        travel: "We'll get your Level 1 foundations moving fast, then unlock Travel Mode for the cities that matter to you.",
        partner: "We'll blend Family Italian with everyday conversation so you can talk comfortably with the people who matter.",
        work: "We'll focus on clear, correct everyday Italian with steady grammar grounding.",
        moving: "We'll move briskly through survival Italian and everyday scenarios you'll hit daily.",
        culture: "We'll pair every lesson with the cultural context behind it from day one."
      }[primaryGoal ? primaryGoal.id : "culture"];
      wrap.appendChild(el("div", "card",
        `<div class="card-eyebrow">Recommended start</div><p>${pathText}</p>
         <div class="row" style="flex-wrap:wrap;">${state.goals.map((g) => `<span class="pill pill-terracotta">${GOALS.find(x=>x.id===g).label}</span>`).join(" ")}</div>`));
      wrap.appendChild(el("p", "", "First: a five-minute first lesson. You'll finish it having actually spoken Italian."));
      const btn = el("button", "btn btn-primary btn-lg btn-block", "Start my first lesson");
      btn.addEventListener("click", () => { state.step = 4; render(); });
      wrap.appendChild(btn);
    }

    function renderFirstFive(wrap) {
      // A tiny guided exchange — not the full lesson engine, so the very first
      // moment feels immediate and celebratory rather than like "lesson 1 of many".
      const exchange = [
        { it: "Ciao!", en: "Hi!" },
        { it: "Come ti chiami?", en: "What's your name?" }
      ];
      wrap.appendChild(el("h2", "", "Your first exchange"));
      wrap.appendChild(el("p", "", "Someone greets you. Read along, listen, then respond."));
      exchange.forEach((line) => {
        const row = el("div", "card card-flat", `<div style="font-family:var(--font-display);font-size:1.2rem;">${line.it}</div><div class="exercise-subprompt">${line.en}</div>`);
        wrap.appendChild(row);
      });
      const playBtn = el("button", "audio-btn", "🔊 Listen");
      playBtn.addEventListener("click", () => AudioIV.speak("Ciao! Come ti chiami?", { speed: "slow" }));
      wrap.appendChild(playBtn);

      wrap.appendChild(el("p", "", "Now respond: tell them your name, and that it's nice to meet them."));
      const input = el("input", "text-input");
      input.placeholder = "Mi chiamo... Piacere!";
      wrap.appendChild(input);
      const checkBtn = el("button", "btn btn-primary btn-block", "Rispondi — Respond");
      checkBtn.style.marginTop = "12px";
      wrap.appendChild(checkBtn);

      checkBtn.addEventListener("click", () => {
        const has_name = /mi chiamo/i.test(input.value) || input.value.trim().length > 0;
        wrap.appendChild(el("div", "feedback-banner feedback-correct",
          `Ottimo! You just had your first Italian exchange.<div class="feedback-note">A natural full response: "Mi chiamo ${escapeHtml(input.value.replace(/mi chiamo/i,'').trim()) || "..."}, piacere!"</div>`));
        checkBtn.disabled = true; input.disabled = true;
        const finishBtn = el("button", "btn btn-primary btn-lg btn-block", "I just spoke Italian — let's go");
        finishBtn.style.marginTop = "16px";
        finishBtn.addEventListener("click", finishOnboarding);
        wrap.appendChild(finishBtn);
        finishBtn.focus();
      });
    }

    function escapeHtml(s) { return (s||"").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }

    function finishOnboarding() {
      Storage_IV.update((s) => {
        s.profile.goals = state.goals;
        s.profile.level = state.level;
        s.profile.onboarded = true;
        s.profile.startDate = new Date().toISOString();
      });
      Progress.unlockAchievement("first_conversation");
      Router.go("home");
    }

    render();
  }

  Router.register("onboarding", screen);
})();
