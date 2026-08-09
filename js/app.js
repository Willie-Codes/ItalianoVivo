/* App shell: header, bottom nav, and router boot. */
(function () {
  const NAV_ITEMS = [
    { route: "home", icon: "🏠", label: "Home" },
    { route: "learn", icon: "📚", label: "Learn" },
    { route: "review", icon: "🔁", label: "Review" },
    { route: "travel", icon: "✈️", label: "Travel" },
    { route: "progress", icon: "📈", label: "Progress" }
  ];

  function buildShell() {
    const app = document.getElementById("app");
    app.innerHTML = "";
    const shell = document.createElement("div");
    shell.className = "app-shell paper-texture";

    const header = document.createElement("header");
    header.className = "app-header";
    header.innerHTML = `<div class="app-brand"><span class="mark" aria-hidden="true"></span> Italiano Vivo</div>`;
    const rightSide = document.createElement("div");
    rightSide.className = "row";
    const badge = document.createElement("span");
    badge.id = "account-badge";
    badge.setAttribute("aria-hidden", "true");
    badge.style.fontSize = "1.1rem";
    rightSide.appendChild(badge);
    const settingsBtn = document.createElement("button");
    settingsBtn.className = "btn-icon btn-ghost";
    settingsBtn.setAttribute("aria-label", "Settings");
    settingsBtn.textContent = "⚙️";
    settingsBtn.addEventListener("click", () => Router.go("settings"));
    rightSide.appendChild(settingsBtn);
    header.appendChild(rightSide);
    shell.appendChild(header);

    const main = document.createElement("main");
    main.id = "main";
    main.className = "app-main";
    main.setAttribute("tabindex", "-1");
    shell.appendChild(main);

    const nav = document.createElement("nav");
    nav.className = "app-nav";
    nav.setAttribute("aria-label", "Primary");
    NAV_ITEMS.forEach((item) => {
      const btn = document.createElement("button");
      btn.className = "nav-btn";
      btn.dataset.route = item.route;
      btn.innerHTML = `<span class="nav-icon" aria-hidden="true">${item.icon}</span><span>${item.label}</span>`;
      btn.addEventListener("click", () => Router.go(item.route));
      nav.appendChild(btn);
    });
    shell.appendChild(nav);

    app.appendChild(shell);
    return { main, nav };
  }

  function applySettings() {
    const s = Storage_IV.get().settings;
    document.documentElement.setAttribute("data-text-scale", s.textScale || "base");
    document.documentElement.setAttribute("data-contrast", s.contrast || "normal");
  }

  function updateAccountBadge() {
    const badge = document.getElementById("account-badge");
    if (!badge) return;
    const user = window.AuthIV && window.AuthIV.getUser();
    if (user) {
      badge.textContent = "☁️";
      badge.title = "Synced as " + user.email;
    } else if (window.AuthIV && window.AuthIV.isAvailable()) {
      badge.textContent = "👤";
      badge.title = "Not signed in — progress is only saved on this device. Tap Settings to sync.";
    } else {
      badge.textContent = "";
      badge.title = "";
    }
  }

  function isSignedIn() {
    return !!(window.AuthIV && window.AuthIV.getUser());
  }

  function offlineOverride() {
    return !!(window.AuthGateIV && window.AuthGateIV.offlineOverrideActive());
  }

  document.addEventListener("DOMContentLoaded", async () => {
    applySettings();
    const { main, nav } = buildShell();

    // An account is required before using the app (progress lives in Supabase,
    // not just on one device). We resolve auth status BEFORE the first real
    // render so nobody briefly sees Home/Onboarding before being bounced to
    // the sign-in gate. getSession() reads a persisted local session, so for
    // returning signed-in users this is fast and invisible.
    main.innerHTML = '<div class="stack" style="text-align:center;padding-top:96px;"><div style="font-size:2.5rem;">🇮🇹</div><p>Caricamento...</p></div>';
    let user = null;
    const hadAuthTokenInUrl = window.AuthIV && (/access_token|refresh_token|type=magiclink/.test(location.hash) || /[?&]code=/.test(location.search));
    if (window.AuthIV) {
      user = await AuthIV.init();
      if (hadAuthTokenInUrl) history.replaceState(null, "", location.pathname + "#/home");
    }

    Router.setGuard((routeName) => {
      if (routeName === "auth") return null; // always reachable
      if (isSignedIn() || offlineOverride()) return null; // cleared to proceed
      // Anyone else — including visitors when Supabase can't be reached at
      // all — lands on the auth-gate screen, which shows its own "can't
      // reach the cloud, continue offline?" state rather than silently
      // letting every route through.
      return "auth";
    });

    Router.init(main, (routeName) => {
      Array.from(nav.children).forEach((btn) => {
        const active = btn.dataset.route === routeName;
        btn.toggleAttribute("aria-current", active);
        if (active) btn.setAttribute("aria-current", "page"); else btn.removeAttribute("aria-current");
      });
      const isChromeless = ["onboarding", "auth"].includes(routeName);
      document.querySelector(".app-header").style.display = isChromeless ? "none" : "";
      document.querySelector(".app-nav").style.display = isChromeless ? "none" : "";
      main.focus();
    });

    updateAccountBadge();

    // Route straight to onboarding for first-time signed-in users
    const state = Storage_IV.get();
    if ((isSignedIn() || offlineOverride()) && !state.profile.onboarded && !location.hash) {
      Router.go("onboarding");
    }

    if (user && window.CloudSync) {
      await CloudSync.pullAndMerge(user.id);
      applySettings();
      Router.render(); // reflect any progress pulled in from another device
    }

    if (window.AuthIV) {
      AuthIV.onChange((u) => {
        updateAccountBadge();
        if (u) {
          sessionStorage.removeItem("italianoVivo_offlineOverride");
          const advance = () => {
            const s = Storage_IV.get();
            Router.go(s.profile.onboarded ? "home" : "onboarding");
          };
          if (window.CloudSync) CloudSync.pullAndMerge(u.id).then(advance);
          else advance();
        } else {
          Router.go("auth");
        }
      });
    }
  });
})();
