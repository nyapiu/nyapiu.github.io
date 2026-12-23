const D = window.SITE_DATA || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));
const S = {
  lang: localStorage.getItem("rawumi.lang") || "en",
  sort: "stars",
  query: "",
  regex: false,
  expanded: false
};
const txt = (v) => v == null ? "" : typeof v === "string" ? v : (v[S.lang] || v.en || "");

function host(u) {
  if (u.startsWith("mailto:")) return u.slice(7);
  try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return u; }
}

function langOf(p) {
  return p.lang && /^[\x20-\x7E]+$/.test(p.lang) ? p.lang : "";
}
