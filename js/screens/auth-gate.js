/* Auth Gate — shown before anything else in the app. An account is required
 * so progress always lives in Supabase, not just on one device. If Supabase
 * itself can't be reached (offline / blocked network), a clearly-labeled
 * escape hatch lets learning continue locally rather than hard-locking the
 * app — that fallback is intentional, not a bug, and only appears when the
 * cloud genuinely can't be reached.
 */
(function () {
  const OFFLINE_OVERRIDE_KEY = "italianoVivo_offlineOverride";

  function screen(main) {
    const wrap = el("div", "onboarding-screen");
    main.appendChild(wrap);
    render();

    function render() {
      wrap.innerHTML = "";
      wrap.appendChild(el("div", "", `<div style="font-size:3rem;text-align:center;">🇮🇹</div>`));
      wrap.appendChild(el("h1", "", "Benvenuto a Italiano Vivo"));
      wrap.appendChild(el("p", "", "Create a free account so your progress, streaks, and reviews are safely backed up and follow you to any device."));

      const available = window.AuthIV && window.AuthIV.isAvailable();
      if (!available) {
        renderUnavailable();
        return;
      }
      renderForm();
    }

    function renderUnavailable() {
      wrap.appendChild(el("div", "callout callout-regional",
        `<div class="callout-title">Can't reach the cloud right now</div>Check your connection — this can happen if you're offline or a network is blocking the connection to Supabase.`));
      const retryBtn = el("button", "btn btn-primary btn-lg btn-block", "Try again");
      retryBtn.addEventListener("click", async () => {
        retryBtn.disabled = true; retryBtn.textContent = "Checking...";
        if (window.SupabaseIV) window.SupabaseIV.retry();
        if (window.AuthIV) await AuthIV.init();
        retryBtn.disabled = false; retryBtn.textContent = "Try again";
        render();
      });
      wrap.appendChild(retryBtn);

      const offlineBtn = el("button", "btn btn-ghost btn-block", "Continue offline for now (progress won't sync until you sign in)");
      offlineBtn.style.marginTop = "10px";
      offlineBtn.addEventListener("click", () => {
        sessionStorage.setItem(OFFLINE_OVERRIDE_KEY, "true");
        Router.go("onboarding");
      });
      wrap.appendChild(offlineBtn);
    }

    function renderForm() {
      const tabRow = el("div", "row");
      tabRow.style.marginBottom = "16px";
      const state = { mode: "signup" };
      const signUpTab = el("button", "btn btn-sm " + (state.mode === "signup" ? "btn-primary" : "btn-outline"), "Create account");
      const signInTab = el("button", "btn btn-sm btn-outline", "Sign in");
      tabRow.appendChild(signUpTab); tabRow.appendChild(signInTab);
      wrap.appendChild(tabRow);

      const emailInput = el("input", "text-input"); emailInput.type = "email"; emailInput.placeholder = "you@example.com"; emailInput.autocomplete = "email";
      const passwordInput = el("input", "text-input"); passwordInput.type = "password"; passwordInput.placeholder = "Password (6+ characters)"; passwordInput.style.marginTop = "8px"; passwordInput.autocomplete = "current-password";
      wrap.appendChild(emailInput);
      wrap.appendChild(passwordInput);

      const statusMsg = el("div", "feedback-note", "");
      statusMsg.style.marginTop = "8px";
      wrap.appendChild(statusMsg);

      const primaryBtn = el("button", "btn btn-primary btn-lg btn-block", "Create account");
      primaryBtn.style.marginTop = "14px";
      wrap.appendChild(primaryBtn);

      const magicBtn = el("button", "btn btn-outline btn-block", "Email me a magic link instead");
      magicBtn.style.marginTop = "10px";
      wrap.appendChild(magicBtn);

      function setStatus(msg, isError) {
        statusMsg.textContent = msg;
        statusMsg.style.color = isError ? "var(--color-error)" : "var(--color-success)";
      }

      function setMode(mode) {
        state.mode = mode;
        signUpTab.className = "btn btn-sm " + (mode === "signup" ? "btn-primary" : "btn-outline");
        signInTab.className = "btn btn-sm " + (mode === "signin" ? "btn-primary" : "btn-outline");
        primaryBtn.textContent = mode === "signup" ? "Create account" : "Sign in";
        setStatus("");
      }
      signUpTab.addEventListener("click", () => setMode("signup"));
      signInTab.addEventListener("click", () => setMode("signin"));

      primaryBtn.addEventListener("click", async () => {
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        if (!email || password.length < 6) { setStatus("Enter an email and a password with 6+ characters.", true); return; }
        primaryBtn.disabled = true;
        setStatus(state.mode === "signup" ? "Creating account..." : "Signing in...");
        const result = state.mode === "signup" ? await AuthIV.signUp(email, password) : await AuthIV.signIn(email, password);
        primaryBtn.disabled = false;
        if (result.error) { setStatus(result.error.message, true); return; }
        if (state.mode === "signup" && result.data && result.data.user && !result.data.session) {
          setStatus("Account created! Check your email to confirm, then sign in.");
          setMode("signin");
          return;
        }
        setStatus("Success! Taking you in...");
        // AuthIV.onChange listener in app.js handles moving forward once the session lands.
      });

      magicBtn.addEventListener("click", async () => {
        const email = emailInput.value.trim();
        if (!email) { setStatus("Enter your email first.", true); return; }
        magicBtn.disabled = true;
        setStatus("Sending link...");
        const { error } = await AuthIV.signInWithMagicLink(email);
        magicBtn.disabled = false;
        if (error) setStatus(error.message, true);
        else setStatus("Check your email for a sign-in link — it'll bring you right back here.");
      });
    }
  }

  function offlineOverrideActive() {
    return sessionStorage.getItem(OFFLINE_OVERRIDE_KEY) === "true";
  }

  window.AuthGateIV = { offlineOverrideActive };
  Router.register("auth", screen);
})();
