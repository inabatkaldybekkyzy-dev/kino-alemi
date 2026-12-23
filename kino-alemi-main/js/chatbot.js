/* =========================================================
   «КиноКеңесші» чат-боты — оқу симуляциясы
   Әдіс: кілт сөздер арқылы ниетті тану (intent matching)
   + фильмдер базасынан іздеу + КиноАгентті шақыру.
   Нақты нейрожелі емес (сайтта ашық көрсетілген).
   ========================================================= */
(function () {
  const log = document.getElementById("chatLog"), form = document.getElementById("chatForm"), input = document.getElementById("chatIn");
  const typing = document.getElementById("typing"), suggBox = document.getElementById("chatSugg");

  const R = {
    hello: { kk: "Сәлем! Мен КиноКеңесшімін 🎬 Жанр («комедия», «фантастика»), көңіл-күй («көңілді», «ойландыратын») жазыңыз немесе «қазақ киносы», «Оскар», «рейтинг» туралы сұраңыз.", ru: "Привет! Я КиноСоветник 🎬 Напишите жанр («комедия», «фантастика»), настроение («весёлое», «задуматься») или спросите про «казахское кино», «Оскар», «рейтинг».", en: "Hi! I'm CineAdvisor 🎬 Type a genre (“comedy”, “sci-fi”), a mood (“fun”, “thoughtful”), or ask about “Kazakh cinema”, “Oscars” or “ratings”." },
    genre: { kk: "«{g}» жанрынан мыналарды ұсынамын:", ru: "Из жанра «{g}» советую:", en: "From the “{g}” genre I recommend:" },
    mood: { kk: "Көңіл-күйіңізге ({m}) сай фильмдер:", ru: "Под настроение ({m}) подойдут:", en: "For a {m} mood try:" },
    kazakh: { kk: "Қазақ киносының үздіктері: «Қыз Жібек» (1970) — классика; «Тұлпан» (2008) — Канн жүлдесі; «Айка» (2018) — Каннда үздік әйел рөлі; «Келін» (2009) — Оскардың қысқа тізімі. Қайсысы туралы толығырақ айтайын?", ru: "Лучшее из казахского кино: «Кыз Жибек» (1970) — классика; «Тюльпан» (2008) — приз Канн; «Айка» (2018) — лучшая женская роль в Каннах; «Келин» (2009) — шорт-лист «Оскара». О каком рассказать подробнее?", en: "Kazakh cinema highlights: Kyz Zhibek (1970) — a classic; Tulpan (2008) — Cannes prize; Ayka (2018) — Best Actress at Cannes; Kelin (2009) — Oscar shortlist. Which one shall I tell you about?" },
    oscar: { kk: "«Оскар» — АҚШ Киноакадемиясының 1929 жылдан бері берілетін сыйлығы. 2020 жылы «Паразиттер» «Үздік фильм» номинациясын жеңген алғашқы ағылшын тілді емес фильм болды.", ru: "«Оскар» — премия Американской киноакадемии, вручается с 1929 года. В 2020 году «Паразиты» стали первым неанглоязычным фильмом, победившим в номинации «Лучший фильм».", en: "The Oscars are the US Academy Awards, presented since 1929. In 2020 Parasite became the first non-English-language film to win Best Picture." },
    rating: { kk: "IMDb рейтингі — көрермендердің 1–10 баллдық бағаларының салмақталған орташасы. Rotten Tomatoes — сыншылардың оң пікір пайызы. Біздің базадағы ең жоғары рейтинг: «{f}» (★{r}).", ru: "Рейтинг IMDb — взвешенное среднее зрительских оценок от 1 до 10. Rotten Tomatoes — процент положительных рецензий критиков. Самый высокий рейтинг в нашей базе: «{f}» (★{r}).", en: "IMDb rating is a weighted average of 1–10 audience votes. Rotten Tomatoes is the share of positive critic reviews. Highest in our database: “{f}” (★{r})." },
    top: { kk: "Базадағы рейтингі ең жоғары 3 фильм:", ru: "Три фильма с самым высоким рейтингом:", en: "Top 3 films by rating:" },
    random: { kk: "Кездейсоқ таңдау 🎲:", ru: "Случайный выбор 🎲:", en: "Random pick 🎲:" },
    director: { kk: "{d} режиссерлік еткен фильмдер:", ru: "Фильмы режиссёра {d}:", en: "Films directed by {d}:" },
    film: { kk: "«{t}» — {y} ж., {g}. Режиссер: {d}. Ел: {c}. Ұзақтығы {m} мин, IMDb ★{r}.", ru: "«{t}» — {y} г., {g}. Режиссёр: {d}. Страна: {c}. {m} мин, IMDb ★{r}.", en: "“{t}” — {y}, {g}. Director: {d}. Country: {c}. {m} min, IMDb ★{r}." },
    thanks: { kk: "Рақмет! Жақсы көрілім болсын 🍿", ru: "Пожалуйста! Приятного просмотра 🍿", en: "You're welcome! Enjoy the film 🍿" },
    help: { kk: "Мен мыналарды білемін: жанр бойынша ұсыну, көңіл-күй бойынша ұсыну, үздік фильмдер, кездейсоқ фильм, режиссер бойынша іздеу, қазақ киносы, Оскар, рейтингтер. Фильм атын жазсаңыз, ол туралы айтамын.", ru: "Я умею: советовать по жанру и настроению, показывать топ фильмов, выбирать случайный фильм, искать по режиссёру, рассказывать о казахском кино, «Оскаре» и рейтингах. Напишите название фильма — расскажу о нём.", en: "I can: recommend by genre or mood, show top films, pick a random film, search by director, and talk about Kazakh cinema, the Oscars and ratings. Type a film title and I'll describe it." },
    fallback: { kk: "Кешіріңіз, түсінбедім 🤔 Төмендегі батырмалардың бірін таңдаңыз немесе жанр атауын жазыңыз.", ru: "Извините, не понял 🤔 Выберите одну из кнопок ниже или напишите жанр.", en: "Sorry, I didn't get that 🤔 Pick a button below or type a genre." },
    agent: { kk: "КиноАгентке сұраныс жібердім (жанр: {g}). Нәтиже:", ru: "Отправил запрос КиноАгенту (жанр: {g}). Результат:", en: "I asked CineAgent (genre: {g}). Result:" }
  };
  const SUGG = {
    kk: ["Комедия ұсын", "Қазақ киносы", "Үздік фильмдер", "Кездейсоқ фильм", "Оскар деген не?", "Көмек"],
    ru: ["Посоветуй комедию", "Казахское кино", "Лучшие фильмы", "Случайный фильм", "Что такое Оскар?", "Помощь"],
    en: ["Recommend a comedy", "Kazakh cinema", "Top films", "Random film", "What is the Oscar?", "Help"]
  };
  // Кілт сөздер (үш тілде, кіші әріппен, түбір түрінде)
  const KW = {
    hello: ["сәлем", "салем", "қайырлы", "привет", "здравств", "hello", "hi ", "hey"],
    thanks: ["рақмет", "рахмет", "спасибо", "thank"],
    help: ["көмек", "не істей", "помощ", "что умеешь", "help"],
    kazakh: ["қазақ", "казах", "kazakh", "отандық", "қазақфильм"],
    oscar: ["оскар", "oscar", "academy"],
    rating: ["рейтинг", "rating", "imdb", "баға", "оценк"],
    top: ["үздік", "ең жақсы", "лучш", "топ", "top", "best"],
    random: ["кездейсоқ", "кез келген", "случайн", "random", "any film"],
    director: ["режиссер", "режиссёр", "director", "nolan", "нолан"]
  };
  const GENRE_KW = {
    comedy: ["комедия", "comedy", "күлкілі", "смешн", "funny"], drama: ["драма", "drama"], scifi: ["фантаст", "sci-fi", "scifi", "ғарыш", "космос", "space"],
    action: ["экшн", "боевик", "action"], crime: ["криминал", "crime", "мафия"], thriller: ["триллер", "thriller"], animation: ["анимац", "мульт", "animation", "cartoon"],
    history: ["тарих", "истор", "history"], romance: ["махаббат", "романт", "мелодрам", "romance", "love"], family: ["отбасы", "семей", "family", "балалар", "детск", "kids"],
    musical: ["мюзикл", "musical", "музык"], fantasy: ["фэнтези", "fantasy", "ертегі", "сказк"], adventure: ["шытырман", "приключ", "adventure"]
  };
  const MOOD_KW = {
    light: ["көңілді", "жеңіл", "весел", "весёл", "лёгк", "легк", "fun", "light", "happy"],
    thoughtful: ["ойланд", "терең", "задума", "глубок", "thought", "deep"],
    tense: ["шиеленіс", "қорқынышты", "напряж", "страшн", "tense", "scary", "thrill"],
    inspiring: ["шабыт", "мотивац", "вдохнов", "inspir", "motivat"]
  };

  const fill = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
  const line = f => `• ${L(f.t)} (${f.y}) ★${f.r}`;
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const has = (txt, list) => list.some(w => txt.includes(w));

  function reply(raw) {
    const txt = " " + raw.toLowerCase() + " ";
    // 1) Фильм атауы базада бар ма?
    const film = FILMS.find(f => [f.t.kk, f.t.ru, f.t.en].some(n => n.length > 3 && txt.includes(n.toLowerCase())));
    if (film) return fill(L(R.film), { t: L(film.t), y: film.y, g: film.g.map(g => L(GENRES[g])).join(", "), d: film.d, c: L(COUNTRY[film.c]), m: film.m, r: film.r });
    // 2) Жанр → КиноАгентті шақыру (агент + чат-бот интеграциясы)
    const g = Object.keys(GENRE_KW).find(k => has(txt, GENRE_KW[k]));
    if (g) {
      const res = CineAgent.recommend({ genres: [g], moods: [], time: 0, origin: has(txt, KW.kazakh) ? "kz" : "any", min: 6 });
      const list = res.list.filter(x => x.f.g.includes(g));
      return fill(L(R.agent), { g: L(GENRES[g]) }) + "\n" + (list.length ? list : res.list).map(x => line(x.f)).join("\n");
    }
    // 3) Көңіл-күй
    const m = Object.keys(MOOD_KW).find(k => has(txt, MOOD_KW[k]));
    if (m) {
      const list = FILMS.filter(f => f.mood.includes(m)).sort((a, b) => b.r - a.r).slice(0, 3);
      return fill(L(R.mood), { m: L(MOODS[m]).toLowerCase() }) + "\n" + list.map(line).join("\n");
    }
    if (has(txt, KW.kazakh)) return L(R.kazakh);
    if (has(txt, KW.oscar)) return L(R.oscar);
    if (has(txt, KW.rating)) { const b = [...FILMS].sort((a, b) => b.r - a.r)[0]; return fill(L(R.rating), { f: L(b.t), r: b.r }); }
    if (has(txt, KW.top)) return L(R.top) + "\n" + [...FILMS].sort((a, b) => b.r - a.r).slice(0, 3).map(line).join("\n");
    if (has(txt, KW.random)) return L(R.random) + "\n" + line(pick(FILMS));
    const dir = [...new Set(FILMS.map(f => f.d))].find(d => d.split(/[ ,&]+/).some(p => p.length > 3 && txt.includes(p.toLowerCase())));
    if (dir || has(txt, KW.director)) {
      const d = dir || "Christopher Nolan";
      return fill(L(R.director), { d }) + "\n" + FILMS.filter(f => f.d === d).map(line).join("\n");
    }
    if (has(txt, KW.thanks)) return L(R.thanks);
    if (has(txt, KW.help)) return L(R.help);
    if (has(txt, KW.hello)) return L(R.hello);
    return L(R.fallback);
  }

  function add(text, who) {
    const d = document.createElement("div");
    d.className = "msg " + who;
    d.style.whiteSpace = "pre-line";
    d.textContent = text;
    log.append(d);
    log.scrollTop = log.scrollHeight;
  }
  function send(text) {
    if (!text.trim()) return;
    add(text, "user");
    typing.textContent = "…";
    setTimeout(() => { typing.textContent = ""; add(reply(text), "bot"); }, 450);
  }
  form.addEventListener("submit", e => { e.preventDefault(); send(input.value); input.value = ""; });
  suggBox.addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) send(b.textContent); });
  function renderSugg() { suggBox.innerHTML = SUGG[getLang()].map(s => `<button type="button" class="chip">${s}</button>`).join(""); }
  let greeted = false;
  document.addEventListener("langchange", () => { renderSugg(); if (!greeted) { add(L(R.hello), "bot"); greeted = true; } });
})();
