function renderAll() {
  renderHero();
  renderProjects();
  renderTagCloud();
  renderServices();
  renderContact();
  renderSocials();
}

function boot() {
  applyLang();
  bindLang();
  bindProjects();
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();
  renderAll();
  syncGithub();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
