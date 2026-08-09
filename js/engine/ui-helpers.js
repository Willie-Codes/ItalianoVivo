/* Shared tiny DOM helper used across all screens. */
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}
function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
function lessonById(id) { return (window.DATA.lessons || []).find((l) => l.id === id); }
function unitById(id) { return (window.DATA.units || []).find((u) => u.id === id); }
function vocabById(id) { return (window.DATA.vocab || []).find((v) => v.id === id); }
