/* Minimal hash-based router. Screens are plain functions: (mainEl, params) => void */
window.Router = (function () {
  const routes = {};
  let mainEl = null;
  let onNavigate = null;
  let guardFn = null; // (routeName, params) => redirectRouteName | null

  function register(name, renderFn) { routes[name] = renderFn; }

  // Called before every render. Return a route name to redirect there instead,
  // or null/undefined to let navigation proceed as requested.
  function setGuard(fn) { guardFn = fn; }

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, query] = raw.split("?");
    const parts = path.split("/").filter(Boolean);
    const name = parts[0] || "home";
    const params = { segments: parts.slice(1) };
    if (query) {
      query.split("&").forEach((pair) => {
        const [k, v] = pair.split("=");
        params[decodeURIComponent(k)] = decodeURIComponent(v || "");
      });
    }
    return { name, params };
  }

  function render() {
    const { name, params } = parseHash();
    if (guardFn) {
      const redirect = guardFn(name, params);
      if (redirect && redirect !== name) { go(redirect); return; }
    }
    const fn = routes[name] || routes.home;
    mainEl.setAttribute("aria-busy", "true");
    mainEl.innerHTML = "";
    fn(mainEl, params);
    retrofitKeyboardAccess(mainEl);
    mainEl.setAttribute("aria-busy", "false");
    mainEl.scrollTop = 0;
    window.scrollTo(0, 0);
    if (onNavigate) onNavigate(name, params);
  }

  // Accessibility: any clickable card-style <div> (identified by an inline
  // pointer cursor) gets keyboard focus + Enter/Space activation for free,
  // without every screen needing to wire this up individually.
  function retrofitKeyboardAccess(root) {
    root.querySelectorAll('div[style*="cursor: pointer"], div[style*="cursor:pointer"]').forEach((node) => {
      if (node.hasAttribute("data-kb-ready")) return;
      node.setAttribute("data-kb-ready", "true");
      if (!node.hasAttribute("tabindex")) node.tabIndex = 0;
      if (!node.hasAttribute("role")) node.setAttribute("role", "button");
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); node.click(); }
      });
    });
  }

  function go(path) {
    location.hash = "#/" + path;
  }

  function init(el, navigateCallback) {
    mainEl = el;
    onNavigate = navigateCallback;
    window.addEventListener("hashchange", render);
    render();
  }

  return { register, go, init, render, parseHash, setGuard };
})();
