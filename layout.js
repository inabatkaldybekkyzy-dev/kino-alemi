/* =========================================================
   Ортақ макет: Header, Footer, тақырып (Light/Dark),
   тіл ауыстырғыш, «Back to top», Telegram-бот терезесі
   ========================================================= */
(function () {
  const C = window.SITE_CONFIG;
  const page = document.body.dataset.page; // home | about | interactive | portfolio | contact
  const links = [
    ["home", "index.html"], ["about", "about.html"], ["interactive", "interactive.html"],
    ["portfolio", "portfolio.html"], ["contact", "contact.html"]
  ];
  const logo = `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="8" width="36" height="26" rx="5" fill="var(--accent)"/><path d="M2 14h36M2 28h36" stroke="var(--bg)" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M16 15.5v11l9-5.5z" fill="var(--gold)"/></svg>`;

  // ---------- Header ----------
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="container header-inner">
      <a class="logo" href="index.html">${logo}<span data-str="site_name"></span></a>
      <nav class="nav" id="nav" aria-label="Main">
        <ul>${links.map(([k, h]) => `<li><a href="${h}" data-str="nav_${k}" ${k === page ? 'class="active" aria-current="page"' : ""}></a></li>`).join("")}</ul>
      </nav>
      <div class="tools">
        <div class="lang-switch" role="group" aria-label="Language">
          ${LANGS.map(l => `<button type="button" data-lang="${l}" aria-pressed="${l === getLang()}">${l.toUpperCase()}</button>`).join("")}
        </div>
        <button class="icon-btn" id="themeBtn" type="button" aria-label="Theme">🌙</button>
        <button class="icon-btn burger" id="burger" type="button" aria-label="Menu" aria-expanded="false">☰</button>
      </div>
    </div>`;
  document.body.prepend(header);
  const skip = document.createElement("a");
  skip.className = "skip"; skip.href = "#main"; skip.textContent = "Skip to content";
  document.body.prepend(skip);

  // ---------- Footer ----------
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="logo" href="index.html">${logo}<span data-str="site_name"></span></a>
          <p class="muted small" style="margin-top:.7rem" data-str="f_about"></p>
          <p class="small"><span data-str="f_subject"></span></p>
        </div>
        <div>
          <h3 data-str="f_pages"></h3>
          <ul>${links.map(([k, h]) => `<li><a href="${h}" data-str="nav_${k}"></a></li>`).join("")}</ul>
        </div>
        <div>
          <h3 data-str="f_info"></h3>
          <ul class="small">
            <li><b data-str="f_author"></b>: <span id="fAuthor"></span></li>
            <li id="fUni"></li>
            <li id="fSchool"></li>
            <li><b data-str="f_major"></b>: <span id="fMajor"></span></li>
            ${C.email ? `<li><a href="mailto:${C.email}">${C.email}</a></li>` : ""}
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${C.year} <span id="fAuthor2"></span> · <span data-str="site_name"></span></span>
        <span data-str="f_rights"></span>
      </div>
    </div>`;
  document.body.append(footer);

  // ---------- Floating: back to top + Telegram ----------
  const top = document.createElement("button");
  top.className = "to-top"; top.type = "button"; top.textContent = "↑";
  document.body.append(top);
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", () => top.classList.toggle("show", window.scrollY > 500));

  const fab = document.createElement("button");
  fab.className = "tg-fab"; fab.type = "button"; fab.setAttribute("aria-controls", "tgPanel");
  fab.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.4 13.2 1.7 11.7c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg>`;
  const panel = document.createElement("div");
  panel.className = "tg-panel"; panel.id = "tgPanel"; panel.setAttribute("role", "dialog");
  panel.innerHTML = `
    <header><b data-str="tg_title"></b><button type="button" aria-label="Close">×</button></header>
    <div class="tg-body">
      <div class="msg bot" data-str="tg_hello"></div>
      <div class="msg bot" data-str="tg_cmds"></div>
      ${C.telegramBot ? `<a class="btn btn--sm" target="_blank" rel="noopener" href="https://t.me/${C.telegramBot}" data-str="tg_open"></a>` : ""}
      <p class="muted small" style="margin:0" data-str="${C.telegramBot ? "tg_note" : "tg_demo"}"></p>
    </div>`;
  document.body.append(fab, panel);
  fab.addEventListener("click", () => panel.classList.toggle("open"));
  panel.querySelector("header button").addEventListener("click", () => panel.classList.remove("open"));

  // ---------- Theme ----------
  const themeBtn = document.getElementById("themeBtn");
  function applyTheme(th) {
    document.documentElement.dataset.theme = th;
    themeBtn.textContent = th === "dark" ? "☀️" : "🌙";
    localStorage.setItem("theme", th);
  }
  applyTheme(localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  themeBtn.addEventListener("click", () => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

  // ---------- Burger ----------
  const burger = document.getElementById("burger"), nav = document.getElementById("nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });

  // ---------- Language ----------
  document.querySelectorAll(".lang-switch button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
  const kkTitle = document.title;
  document.addEventListener("langchange", () => {
    const names = C.authors.map(a => L(a)).join(", ");
    document.getElementById("fAuthor").textContent = names;
    document.getElementById("fAuthor2").textContent = names;
    document.getElementById("fUni").textContent = L(C.university);
    document.getElementById("fSchool").textContent = L(C.school);
    document.getElementById("fMajor").textContent = L(C.major);
    themeBtn.setAttribute("aria-label", t("theme"));
    burger.setAttribute("aria-label", t("menu"));
    top.setAttribute("aria-label", t("to_top"));
    fab.setAttribute("aria-label", t("tg_title"));
    const titles = window.PAGE_TITLE;
    document.title = titles ? (titles[getLang()] || kkTitle) : kkTitle;
  });

  // ---------- Reveal on scroll ----------
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));

  // Бет жүктелгенде бірден аудару (беттердің өз скрипттері DOMContentLoaded-та тыңдайды)
  document.addEventListener("DOMContentLoaded", () => applyI18n());
})();
