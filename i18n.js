/* =========================================================
   Үштілді интерфейс (KK / RU / EN)
   - HTML-дағы бастапқы мәтін қазақша (kk) болады;
   - [data-i18n="key"] элементтерінің ru/en нұсқалары PAGES сөздігінде;
   - JS ішіндегі динамикалық мәтіндер STR сөздігінде (үш тілде).
   ========================================================= */
window.LANGS = ["kk", "ru", "en"];
window.getLang = () => localStorage.getItem("lang") || "kk";

/* Ортақ динамикалық мәтіндер */
window.STR = {
  nav_home: { kk: "Басты бет", ru: "Главная", en: "Home" },
  nav_about: { kk: "Кино туралы", ru: "О кино", en: "About" },
  nav_interactive: { kk: "Интерактив", ru: "Интерактив", en: "Interactive" },
  nav_portfolio: { kk: "Портфолио", ru: "Портфолио", en: "Portfolio" },
  nav_contact: { kk: "Байланыс", ru: "Контакты", en: "Contact" },
  site_name: { kk: "Кино әлемі", ru: "Мир кино", en: "World of Cinema" },
  theme: { kk: "Тақырыпты ауыстыру", ru: "Сменить тему", en: "Toggle theme" },
  menu: { kk: "Мәзір", ru: "Меню", en: "Menu" },
  to_top: { kk: "Жоғары", ru: "Наверх", en: "Back to top" },
  f_about: { kk: "Фильмдер, актерлер, рейтингтер және AI құралдары туралы мультимедиалық оқу жобасы.", ru: "Мультимедийный учебный проект о фильмах, актёрах, рейтингах и AI-инструментах.", en: "A multimedia study project about films, actors, ratings and AI tools." },
  f_pages: { kk: "Беттер", ru: "Страницы", en: "Pages" },
  f_info: { kk: "Жоба туралы", ru: "О проекте", en: "Project" },
  f_author: { kk: "Авторлар", ru: "Авторы", en: "Authors" },
  f_subject: { kk: "Пән: АКТ (Ақпараттық-коммуникациялық технологиялар)", ru: "Дисциплина: ИКТ (Информационно-коммуникационные технологии)", en: "Course: ICT (Information and Communication Technologies)" },
  f_major: { kk: "Мамандық", ru: "Специальность", en: "Major" },
  f_rights: { kk: "Оқу жобасы. AI-контент белгіленген.", ru: "Учебный проект. AI-контент отмечен.", en: "Study project. AI content is labelled." },
  tg_title: { kk: "Telegram-бот", ru: "Telegram-бот", en: "Telegram bot" },
  tg_hello: { kk: "Сәлем! Мен «Кино әлемі» ботымын 🎬 Жанр жазсаңыз, фильм ұсынамын.", ru: "Привет! Я бот «Мир кино» 🎬 Напишите жанр — подскажу фильм.", en: "Hi! I'm the World of Cinema bot 🎬 Send me a genre and I'll suggest a film." },
  tg_cmds: { kk: "Командалар: /start, /top, /random, /genre комедия", ru: "Команды: /start, /top, /random, /genre комедия", en: "Commands: /start, /top, /random, /genre comedy" },
  tg_demo: { kk: "Бұл терезе — Telegram-бот интерфейсінің үлгісі (демо). Бот коды: telegram-bot/bot.py.", ru: "Это окно — образец интерфейса Telegram-бота (демо). Код бота: telegram-bot/bot.py.", en: "This window is a sample of the Telegram bot interface (demo). Bot code: telegram-bot/bot.py." },
  tg_open: { kk: "Telegram-да ашу", ru: "Открыть в Telegram", en: "Open in Telegram" },
  tg_note: { kk: "Бот коды: telegram-bot/bot.py (токен .env файлында сақталады).", ru: "Код бота: telegram-bot/bot.py (токен хранится в .env).", en: "Bot code: telegram-bot/bot.py (token kept in .env)." }
};

window.t = function (key) {
  const lang = getLang();
  const v = STR[key];
  if (!v) return key;
  return v[lang] || v.kk;
};
window.L = function (obj) { // {kk,ru,en} объектісінен ағымдағы тілді алу
  if (obj == null) return "";
  if (typeof obj === "string") return obj;
  return obj[getLang()] || obj.kk || obj.ru || obj.en || "";
};

/* Бет мәтіндерін аудару */
window.applyI18n = function () {
  const lang = getLang();
  const dict = (window.PAGES && window.PAGES[lang]) || {};
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (el.dataset.kk === undefined) el.dataset.kk = el.innerHTML;
    const key = el.dataset.i18n;
    el.innerHTML = lang === "kk" ? el.dataset.kk : (dict[key] ?? el.dataset.kk);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    if (el.dataset.kkPh === undefined) el.dataset.kkPh = el.placeholder;
    const key = el.dataset.i18nPh;
    el.placeholder = lang === "kk" ? el.dataset.kkPh : (dict[key] ?? el.dataset.kkPh);
  });
  document.querySelectorAll("[data-str]").forEach(el => { el.textContent = t(el.dataset.str); });
  const tkey = document.body.dataset.title;
  if (tkey) document.title = (lang === "kk" ? document.body.dataset.titleKk || document.title : (dict[tkey] || document.title));
  document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
};

window.setLang = function (lang) {
  localStorage.setItem("lang", lang);
  applyI18n();
  document.querySelectorAll(".lang-switch button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
};
