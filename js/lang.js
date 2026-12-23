const T = {
  en: {
    sortBy: "Sort", sortStars: "By stars", sortUpdated: "Last updated", sortAlpha: "Alphabetical",
    allProjects: "All projects", lessProjects: "Collapse", showing: "showing", of: "of",
    noProjects: "No projects match your query.", repos: "repositories on GitHub", stars: "stars", forks: "forks"
  },
  ru: {
    sortBy: "Сортировка", sortStars: "По звёздам", sortUpdated: "Обновлено", sortAlpha: "По алфавиту",
    allProjects: "Все проекты", lessProjects: "Свернуть", showing: "показано", of: "из",
    noProjects: "Ничего не найдено.", repos: "репозиториев на GitHub", stars: "звёзд", forks: "форков"
  }
};
const t = (k) => T[S.lang][k];

function applyLang() {
  document.documentElement.lang = S.lang;
  $$("[data-ru]").forEach((el) => {
    if (el.dataset.en == null) el.dataset.en = el.textContent;
    el.textContent = S.lang === "ru" ? el.dataset.ru : el.dataset.en;
  });
  $$("[data-ru-title]").forEach((el) => {
    if (el.dataset.enTitle == null) el.dataset.enTitle = el.getAttribute("title") || "";
    el.setAttribute("title", S.lang === "ru" ? el.dataset.ruTitle : el.dataset.enTitle);
  });
  $$(".js-lang-btn").forEach((b) => {
    const on = b.dataset.lang === S.lang;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on);
  });
}

function bindLang() {
  $$(".js-lang-btn").forEach((b) => {
    b.onclick = () => {
      S.lang = b.dataset.lang;
      localStorage.setItem("rawumi.lang", S.lang);
      applyLang();
      renderAll();
    };
  });
}
