const LIMIT = 6;

function projectList() {
  let list = (D.projects || []).slice();
  const q = S.query.trim();
  if (q) {
    let re = null;
    if (S.regex) { try { re = new RegExp(q, "i"); } catch (e) {} }
    const needle = q.toLowerCase();
    list = list.filter((p) => {
      const s = `${p.name} ${txt(p.desc)} ${p.lang || ""}`;
      return re ? re.test(s) : s.toLowerCase().includes(needle);
    });
  }
  const byName = (a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase());
  if (S.sort === "name") list.sort(byName);
  else if (S.sort === "recent") list.sort((a, b) => String(b.updated || "").localeCompare(String(a.updated || "")) || byName(a, b));
  else list.sort((a, b) => (b.stars || 0) - (a.stars || 0) || byName(a, b));
  return list;
}

function renderSortBar() {
  const bar = $("#sortBar");
  if (!bar) return;
  const opts = [["stars", "sortStars"], ["recent", "sortUpdated"], ["name", "sortAlpha"]];
  const links = opts.map(([key, label]) => S.sort === key
    ? `<span class="current">${esc(t(label))}</span>`
    : `<a href="#projects" class="js-sort" data-sort="${key}">${esc(t(label))}</a>`
  ).join(" | ");
  bar.innerHTML = `${esc(t("sortBy"))}: ${links}<span class="count" id="projectsCount"></span>`;
}

function projectRow(p, i) {
  const l = langOf(p);
  const a = timeAgo(p.updated);
  const d = txt(p.desc);
  return `<tr class="${i % 2 ? "dark" : "light"}">
<td><a class="list name" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.name)}</a></td>
<td>${d ? esc(d) : "&mdash;"}</td>
<td class="col-lang">${l ? `<span class="refs"><span class="tag">${esc(l)}</span></span>` : "&mdash;"}</td>
<td class="col-stars">${p.stars || 0}</td>
<td class="col-commits">${p.commits || 0}</td>
<td class="${a.cls}"${p.updated ? ` title="${esc(String(p.updated).slice(0, 10))}"` : ""}>${a.text ? esc(a.text) : "&mdash;"}</td>
</tr>`;
}

function renderProjects() {
  const body = $("#projectsGrid");
  if (!body) return;
  renderSortBar();
  const list = projectList();
  const q = S.query.trim() !== "";
  const limit = S.expanded || q ? list.length : Math.min(LIMIT, list.length);
  const shown = list.slice(0, limit);
  body.innerHTML = shown.length
    ? shown.map(projectRow).join("")
    : `<tr class="light"><td colspan="6">${esc(t("noProjects"))}</td></tr>`;
  const count = $("#projectsCount");
  if (count) count.textContent = `(${t("showing")} ${shown.length} ${t("of")} ${list.length})`;
  const more = $("#viewMoreWrap");
  if (more) {
    if (!q && list.length > LIMIT) {
      more.innerHTML = `<button type="button" class="btn" id="viewMoreBtn">${esc(S.expanded ? t("lessProjects") : t("allProjects"))} (${list.length})</button>`;
      $("#viewMoreBtn").onclick = () => { S.expanded = !S.expanded; renderProjects(); };
    } else {
      more.innerHTML = "";
    }
  }
}

function renderTagCloud() {
  const el = $("#htmltagcloud");
  if (!el) return;
  const counts = {};
  (D.projects || []).forEach((p) => { const l = langOf(p); if (l) counts[l] = (counts[l] || 0) + 1; });
  const keys = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
  if (!keys.length) { el.innerHTML = ""; return; }
  const max = counts[keys[0]];
  const min = counts[keys[keys.length - 1]];
  el.innerHTML = keys.map((l) => {
    const w = max === min ? 0.25 : (counts[l] - min) / (max - min);
    return `<span class="tagcloud${Math.round(w * 18)}"><a href="#projects" class="js-tag" data-tag="${esc(l)}">&#160;${esc(l)}&#160;</a></span>`;
  }).join("\n");
}

function bindProjects() {
  const bar = $("#sortBar");
  const input = $("#projSearch");
  const re = $("#projSearchRe");
  const form = $("#projSearchForm");
  const all = $("#listAllLink");
  const cloud = $("#htmltagcloud");

  if (bar) {
    bar.onclick = (e) => {
      const a = e.target.closest(".js-sort");
      if (!a) return;
      e.preventDefault();
      S.sort = a.dataset.sort;
      renderProjects();
    };
  }

  const apply = () => {
    S.query = input ? input.value : "";
    S.regex = !!(re && re.checked);
    S.expanded = false;
    renderProjects();
  };
  if (input) {
    let tm;
    input.oninput = () => { clearTimeout(tm); tm = setTimeout(apply, 100); };
  }
  if (re) re.onchange = apply;
  if (form) form.onsubmit = (e) => { e.preventDefault(); apply(); };
  if (all) {
    all.onclick = (e) => {
      e.preventDefault();
      if (input) input.value = "";
      if (re) re.checked = false;
      S.query = "";
      S.expanded = false;
      renderProjects();
      $("#projects").scrollIntoView();
    };
  }
  if (cloud) {
    cloud.onclick = (e) => {
      const a = e.target.closest(".js-tag");
      if (!a) return;
      S.query = a.dataset.tag;
      S.regex = false;
      if (input) input.value = S.query;
      if (re) re.checked = false;
      S.expanded = false;
      renderProjects();
    };
  }
}
