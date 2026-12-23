const GH_KEY = "rawumi.ghstats";

function applyGithub(repos) {
  const by = Object.fromEntries(repos.map((r) => [r.name.toLowerCase(), r]));
  const seen = new Set();
  const out = [];
  (D.projects || []).forEach((p) => {
    const k = p.name.toLowerCase();
    const r = by[k];
    if (!r) return;
    seen.add(k);
    p.stars = r.stargazers_count || 0;
    p.lang = r.language || p.lang;
    p.url = r.html_url;
    out.push(p);
  });
  repos.forEach((r) => {
    const k = r.name.toLowerCase();
    if (k === "name-cho" || seen.has(k)) return;
    out.push({
      name: r.name, lang: r.language || "", stars: r.stargazers_count || 0,
      url: r.html_url, desc: { en: r.description || "", ru: r.description || "" }
    });
  });
  D.git = D.git || {};
  D.git.stats = {
    stars: repos.reduce((a, r) => a + (r.stargazers_count || 0), 0),
    forks: repos.reduce((a, r) => a + (r.forks_count || 0), 0),
    repos: repos.length
  };
  D.projects = out;
}

function syncGithub() {
  if (!window.fetch) return;
  const apply = (repos) => {
    if (!repos || !repos.length) return;
    applyGithub(repos);
    renderHero();
    renderProjects();
    renderTagCloud();
  };
  try {
    const c = JSON.parse(localStorage.getItem(GH_KEY) || "null");
    if (c && Date.now() - c.t < 3600000) return apply(c.repos);
  } catch (e) {}
  fetch("https://api.github.com/users/nyapiu/repos?per_page=100", {
    headers: { Accept: "application/vnd.github+json" }
  }).then((r) => (r.ok ? r.json() : null))
    .then((repos) => {
      if (!repos || !repos.length) return;
      try { localStorage.setItem(GH_KEY, JSON.stringify({ t: Date.now(), repos })); } catch (e) {}
      apply(repos);
    })
    .catch(() => {});
}
