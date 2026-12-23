function renderHero() {
  const meta = $("#heroMeta");
  if (!meta) return;
  const st = (D.git && D.git.stats) || {};
  const repos = st.repos || (D.projects || []).length;
  meta.textContent = `${repos} ${t("repos")} · ${st.stars || 0} ${t("stars")} · ${st.forks || 0} ${t("forks")}`;
}

function renderServices() {
  const body = $("#servicesGrid");
  if (!body) return;
  body.innerHTML = (D.services || []).map((s, i) => `<tr class="${i % 2 ? "dark" : "light"}">
<td><a class="list name" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></td>
<td>${esc(txt(s.kind))}</td>
<td class="col-lang"><a class="text" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(host(s.url))}</a></td>
</tr>`).join("");
}

function socialRow(s, i) {
  const ext = /^mailto:/.test(s.url) ? "" : ' target="_blank" rel="noopener"';
  return `<tr class="${i % 2 ? "dark" : "light"}">
<td><a class="list name" href="${esc(s.url)}"${ext}>${esc(s.name)}</a></td>
<td>${esc(s.value)}</td>
<td class="col-lang"><a class="text" href="${esc(s.url)}"${ext}>${esc(host(s.url))}</a></td>
</tr>`;
}

function renderContact() {
  const body = $("#contactGrid");
  if (!body) return;
  const all = D.socials || [];
  const picked = [];
  ["telegram", "github", "mail", "bsky"].forEach((n) => {
    const s = all.find((x) => x.name === n);
    if (s) picked.push(s);
  });
  if (picked.length < 3) all.forEach((s) => { if (!picked.includes(s) && picked.length < 4) picked.push(s); });
  body.innerHTML = picked.map(socialRow).join("");
}

function renderSocials() {
  const body = $("#socialsList");
  if (!body) return;
  body.innerHTML = (D.socials || []).map(socialRow).join("");
}
