/* Settings — accessibility controls, offline downloads, and data reset. */
(function () {
  const BUNDLES = [
    { id: "bundle_survival", label: "Emergency & survival phrases", desc: "Keep the Conversation Going, in full." },
    { id: "bundle_restaurant", label: "Restaurant & café phrases", desc: "Everything for ordering food and drink." },
    { id: "bundle_transport", label: "Transportation & directions", desc: "Trains, buses, and asking your way around." },
    { id: "bundle_hotel", label: "Hotel essentials", desc: "Check-in, requests, and problem-solving." },
    { id: "bundle_numbers", label: "Numbers & basic conversation", desc: "Prices, time, quantities, greetings." }
  ];

  function screen(main) {
    const state = Storage_IV.get();
    const wrap = el("div", "stack");
    main.appendChild(wrap);
    wrap.appendChild(el("h1", "", "Settings"));

    wrap.appendChild(el("h2", "", "Account & Sync"));
    wrap.appendChild(renderAccountCard());

    wrap.appendChild(el("h2", "", "Accessibility"));
    const a11yCard = el("div", "card");
    a11yCard.appendChild(settingsRow("Text size", ["base", "lg", "xl"], state.settings.textScale, (val) => {
      Storage_IV.update((s) => s.settings.textScale = val);
      document.documentElement.setAttribute("data-text-scale", val);
    }, { base: "Default", lg: "Large", xl: "Extra Large" }));
    a11yCard.appendChild(settingsRow("Contrast", ["normal", "high"], state.settings.contrast, (val) => {
      Storage_IV.update((s) => s.settings.contrast = val);
      document.documentElement.setAttribute("data-contrast", val);
    }, { normal: "Normal", high: "High contrast" }));
    a11yCard.appendChild(settingsRow("Narration speed", ["0.68", "0.92", "1.15"], String(state.settings.voiceRate), (val) => {
      Storage_IV.update((s) => s.settings.voiceRate = parseFloat(val));
    }, { "0.68": "Slow", "0.92": "Normal", "1.15": "Fast" }));
    wrap.appendChild(a11yCard);
    wrap.appendChild(el("p", "exercise-subprompt", "This app also respects your system's 'reduce motion' preference automatically, and every audio moment always shows its text alongside it."));

    wrap.appendChild(el("h2", "", "Offline Content"));
    wrap.appendChild(el("p", "", "This app has no server — everything is already stored on your device and works without a connection. \"Downloading\" a bundle below just marks it for quick offline access from Settings when you're traveling."));
    const bundleCard = el("div", "card stack-sm");
    BUNDLES.forEach((b) => {
      const row = el("div", "row-between");
      const downloaded = !!state.downloaded[b.id];
      row.innerHTML = `<div><strong>${b.label}</strong><div class="exercise-subprompt" style="margin:0;">${b.desc}</div></div>`;
      const btn = el("button", "btn " + (downloaded ? "btn-success" : "btn-outline") + " btn-sm", downloaded ? "✓ Available offline" : "Download");
      btn.addEventListener("click", () => {
        Storage_IV.update((s) => { s.downloaded[b.id] = true; });
        render();
      });
      row.appendChild(btn);
      bundleCard.appendChild(row);
    });
    wrap.appendChild(bundleCard);

    function render() { Router.render(); }
  }

  function renderAccountCard() {
    const card = el("div", "card stack-sm");
    const user = window.AuthIV && window.AuthIV.getUser();
    const available = window.AuthIV && window.AuthIV.isAvailable();

    if (!available) {
      card.appendChild(el("p", "", "Cloud sync isn't reachable right now (offline, or the Supabase library didn't load). Your progress is still saved on this device."));
      return card;
    }

    if (user) {
      card.innerHTML = `<div class="row-between"><div><strong>Signed in</strong><div class="exercise-subprompt" style="margin:0;">${user.email}</div></div><span class="pill pill-olive">☁️ Syncing</span></div>
        <p class="exercise-subprompt">Your progress backs up to the cloud automatically and follows you to any device you sign into.</p>`;
      const syncBtn = el("button", "btn btn-outline btn-sm", "Sync now");
      syncBtn.addEventListener("click", async () => {
        syncBtn.textContent = "Syncing...";
        await CloudSync.pullAndMerge(user.id);
        syncBtn.textContent = "✓ Synced";
        setTimeout(() => { syncBtn.textContent = "Sync now"; }, 1500);
      });
      const signOutBtn = el("button", "btn btn-outline btn-sm", "Sign out");
      signOutBtn.addEventListener("click", async () => {
        await AuthIV.signOut();
        Router.render();
      });
      const btnRow = el("div", "row");
      btnRow.appendChild(syncBtn); btnRow.appendChild(signOutBtn);
      card.appendChild(btnRow);
      return card;
    }

    // Signed out: sign in / create account / magic link
    card.appendChild(el("p", "", "Create a free account to back up your progress and pick up right where you left off on another device. Not required — the app works fully without one."));
    const emailInput = el("input", "text-input"); emailInput.type = "email"; emailInput.placeholder = "you@example.com";
    const passwordInput = el("input", "text-input"); passwordInput.type = "password"; passwordInput.placeholder = "Password (6+ characters)"; passwordInput.style.marginTop = "8px";
    const statusMsg = el("div", "feedback-note", "");
    card.appendChild(emailInput);
    card.appendChild(passwordInput);
    card.appendChild(statusMsg);

    const btnRow = el("div", "row"); btnRow.style.marginTop = "10px"; btnRow.style.flexWrap = "wrap";
    const signUpBtn = el("button", "btn btn-primary btn-sm", "Create account");
    const signInBtn = el("button", "btn btn-outline btn-sm", "Sign in");
    const magicBtn = el("button", "btn btn-outline btn-sm", "Email me a magic link");
    btnRow.appendChild(signUpBtn); btnRow.appendChild(signInBtn); btnRow.appendChild(magicBtn);
    card.appendChild(btnRow);

    function setStatus(msg, isError) {
      statusMsg.textContent = msg;
      statusMsg.style.color = isError ? "var(--color-error)" : "var(--color-success)";
    }

    signUpBtn.addEventListener("click", async () => {
      if (!emailInput.value || passwordInput.value.length < 6) { setStatus("Enter an email and a password with 6+ characters.", true); return; }
      setStatus("Creating account...");
      const { error } = await AuthIV.signUp(emailInput.value.trim(), passwordInput.value);
      if (error) setStatus(error.message, true);
      else setStatus("Account created! Check your email if confirmation is required, then sign in.");
    });
    signInBtn.addEventListener("click", async () => {
      if (!emailInput.value || !passwordInput.value) { setStatus("Enter your email and password.", true); return; }
      setStatus("Signing in...");
      const { error } = await AuthIV.signIn(emailInput.value.trim(), passwordInput.value);
      if (error) setStatus(error.message, true);
      else { setStatus("Signed in!"); Router.render(); }
    });
    magicBtn.addEventListener("click", async () => {
      if (!emailInput.value) { setStatus("Enter your email first.", true); return; }
      setStatus("Sending link...");
      const { error } = await AuthIV.signInWithMagicLink(emailInput.value.trim());
      if (error) setStatus(error.message, true);
      else setStatus("Check your email for a sign-in link.");
    });

    return card;
  }

  function settingsRow(label, values, current, onChange, labels) {
    const row = el("div", "settings-row");
    row.appendChild(el("span", "", label));
    const btnGroup = el("div", "row");
    values.forEach((v) => {
      const btn = el("button", "btn btn-sm " + (String(current) === v ? "btn-primary" : "btn-outline"), labels[v] || v);
      btn.addEventListener("click", () => onChange(v));
      btnGroup.appendChild(btn);
    });
    row.appendChild(btnGroup);
    return row;
  }

  Router.register("settings", screen);
})();