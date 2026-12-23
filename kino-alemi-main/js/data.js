/* =========================================================
   ДЕРЕКТЕР: фильмдер, жанрлар, үлгі жаңалықтар, тест сұрақтары
   Рейтингтер — IMDb бойынша шамамен (2026), ұзақтығы — минут.
   Жаңалықтар — ОҚУ МАҚСАТЫНДАҒЫ ҮЛГІ ДЕРЕКТЕР (нақты емес).
   ========================================================= */
window.GENRES = {
  drama: { kk: "Драма", ru: "Драма", en: "Drama" },
  comedy: { kk: "Комедия", ru: "Комедия", en: "Comedy" },
  scifi: { kk: "Фантастика", ru: "Фантастика", en: "Sci-Fi" },
  action: { kk: "Экшн", ru: "Боевик", en: "Action" },
  crime: { kk: "Криминал", ru: "Криминал", en: "Crime" },
  thriller: { kk: "Триллер", ru: "Триллер", en: "Thriller" },
  animation: { kk: "Анимация", ru: "Анимация", en: "Animation" },
  history: { kk: "Тарихи", ru: "Исторический", en: "History" },
  romance: { kk: "Романтика", ru: "Мелодрама", en: "Romance" },
  adventure: { kk: "Шытырман", ru: "Приключения", en: "Adventure" },
  family: { kk: "Отбасылық", ru: "Семейный", en: "Family" },
  musical: { kk: "Мюзикл", ru: "Мюзикл", en: "Musical" },
  fantasy: { kk: "Фэнтези", ru: "Фэнтези", en: "Fantasy" }
};
window.MOODS = {
  light: { kk: "Жеңіл, көңілді", ru: "Лёгкое, весёлое", en: "Light & fun" },
  thoughtful: { kk: "Ойландыратын", ru: "Заставляет думать", en: "Thoughtful" },
  tense: { kk: "Шиеленісті", ru: "Напряжённое", en: "Tense" },
  inspiring: { kk: "Шабыттандыратын", ru: "Вдохновляющее", en: "Inspiring" }
};
window.COUNTRY = {
  kz: { kk: "Қазақстан", ru: "Казахстан", en: "Kazakhstan" },
  us: { kk: "АҚШ", ru: "США", en: "USA" },
  uk: { kk: "Ұлыбритания", ru: "Великобритания", en: "UK" },
  kr: { kk: "Оңтүстік Корея", ru: "Южная Корея", en: "South Korea" },
  jp: { kk: "Жапония", ru: "Япония", en: "Japan" },
  fr: { kk: "Франция", ru: "Франция", en: "France" }
};

window.FILMS = [
  { id: 1, t: { kk: "Шоушенктен қашу", ru: "Побег из Шоушенка", en: "The Shawshank Redemption" }, y: 1994, g: ["drama"], c: "us", d: "Frank Darabont", m: 142, r: 9.3, mood: ["inspiring", "thoughtful"] },
  { id: 2, t: { kk: "Шоқынған әке", ru: "Крёстный отец", en: "The Godfather" }, y: 1972, g: ["crime", "drama"], c: "us", d: "Francis Ford Coppola", m: 175, r: 9.2, mood: ["tense", "thoughtful"] },
  { id: 3, t: { kk: "Қараңғы рыцарь", ru: "Тёмный рыцарь", en: "The Dark Knight" }, y: 2008, g: ["action", "crime"], c: "us", d: "Christopher Nolan", m: 152, r: 9.0, mood: ["tense"] },
  { id: 4, t: { kk: "Бастама", ru: "Начало", en: "Inception" }, y: 2010, g: ["scifi", "action"], c: "us", d: "Christopher Nolan", m: 148, r: 8.8, mood: ["tense", "thoughtful"] },
  { id: 5, t: { kk: "Интерстеллар", ru: "Интерстеллар", en: "Interstellar" }, y: 2014, g: ["scifi", "drama"], c: "us", d: "Christopher Nolan", m: 169, r: 8.7, mood: ["thoughtful", "inspiring"] },
  { id: 6, t: { kk: "Паразиттер", ru: "Паразиты", en: "Parasite" }, y: 2019, g: ["thriller", "drama"], c: "kr", d: "Bong Joon-ho", m: 132, r: 8.5, mood: ["tense", "thoughtful"] },
  { id: 7, t: { kk: "Елестер әкеткен", ru: "Унесённые призраками", en: "Spirited Away" }, y: 2001, g: ["animation", "fantasy"], c: "jp", d: "Hayao Miyazaki", m: 125, r: 8.6, mood: ["light", "inspiring"] },
  { id: 8, t: { kk: "Форрест Гамп", ru: "Форрест Гамп", en: "Forrest Gump" }, y: 1994, g: ["drama", "comedy"], c: "us", d: "Robert Zemeckis", m: 142, r: 8.8, mood: ["inspiring", "light"] },
  { id: 9, t: { kk: "Коко құпиясы", ru: "Тайна Коко", en: "Coco" }, y: 2017, g: ["animation", "family"], c: "us", d: "Lee Unkrich", m: 105, r: 8.4, mood: ["light", "inspiring"] },
  { id: 10, t: { kk: "Оппенгеймер", ru: "Оппенгеймер", en: "Oppenheimer" }, y: 2023, g: ["drama", "history"], c: "us", d: "Christopher Nolan", m: 180, r: 8.3, mood: ["thoughtful"] },
  { id: 11, t: { kk: "Дюна: Екінші бөлім", ru: "Дюна: Часть вторая", en: "Dune: Part Two" }, y: 2024, g: ["scifi", "adventure"], c: "us", d: "Denis Villeneuve", m: 166, r: 8.5, mood: ["tense"] },
  { id: 12, t: { kk: "Матрица", ru: "Матрица", en: "The Matrix" }, y: 1999, g: ["scifi", "action"], c: "us", d: "Lana & Lilly Wachowski", m: 136, r: 8.7, mood: ["tense", "thoughtful"] },
  { id: 13, t: { kk: "Жоғары", ru: "Вверх", en: "Up" }, y: 2009, g: ["animation", "adventure"], c: "us", d: "Pete Docter", m: 96, r: 8.3, mood: ["light", "inspiring"] },
  { id: 14, t: { kk: "1+1", ru: "1+1", en: "The Intouchables" }, y: 2011, g: ["comedy", "drama"], c: "fr", d: "Olivier Nakache, Éric Toledano", m: 112, r: 8.5, mood: ["light", "inspiring"] },
  { id: 15, t: { kk: "Амели", ru: "Амели", en: "Amélie" }, y: 2001, g: ["comedy", "romance"], c: "fr", d: "Jean-Pierre Jeunet", m: 122, r: 8.3, mood: ["light"] },
  { id: 16, t: { kk: "Ла-Ла Ленд", ru: "Ла-Ла Ленд", en: "La La Land" }, y: 2016, g: ["musical", "romance"], c: "us", d: "Damien Chazelle", m: 128, r: 8.0, mood: ["light", "inspiring"] },
  { id: 17, t: { kk: "Қыз Жібек", ru: "Кыз Жибек", en: "Kyz Zhibek" }, y: 1970, g: ["drama", "romance", "history"], c: "kz", d: "Сұлтан Ходжиков", m: 130, r: 7.9, mood: ["thoughtful", "inspiring"] },
  { id: 18, t: { kk: "Келін", ru: "Келин", en: "Kelin" }, y: 2009, g: ["drama"], c: "kz", d: "Ермек Тұрсынов", m: 85, r: 6.9, mood: ["thoughtful", "tense"] },
  { id: 19, t: { kk: "Тұлпан", ru: "Тюльпан", en: "Tulpan" }, y: 2008, g: ["drama", "comedy"], c: "kz", d: "Сергей Дворцевой", m: 100, r: 7.2, mood: ["thoughtful", "light"] },
  { id: 20, t: { kk: "Айка", ru: "Айка", en: "Ayka" }, y: 2018, g: ["drama"], c: "kz", d: "Сергей Дворцевой", m: 100, r: 6.7, mood: ["tense", "thoughtful"] },
  { id: 21, t: { kk: "Көшпенділер", ru: "Кочевник", en: "Nomad: The Warrior" }, y: 2005, g: ["history", "action"], c: "kz", d: "Sergei Bodrov, Ivan Passer", m: 112, r: 5.9, mood: ["tense"] },
  { id: 22, t: { kk: "Шал", ru: "Шал", en: "The Old Man" }, y: 2012, g: ["drama", "adventure"], c: "kz", d: "Ермек Тұрсынов", m: 88, r: 7.3, mood: ["thoughtful"] },
  { id: 23, t: { kk: "Томирис", ru: "Томирис", en: "Tomiris" }, y: 2019, g: ["history", "action"], c: "kz", d: "Ақан Сатаев", m: 155, r: 6.6, mood: ["tense", "inspiring"] }
];

/* Кино жаңалықтары — ҮЛГІ деректер (AI-агентті көрсету үшін ойдан құрастырылған) */
window.NEWS = [
  { d: "2026-12-14", cat: "festival", tags: ["award", "premiere"], t: { kk: "Халықаралық фестивальде қысқаметражды қазақ фильмі бас жүлде алды", ru: "Казахстанская короткометражка получила гран-при международного фестиваля", en: "Kazakh short film wins grand prix at an international festival" } },
  { d: "2026-12-12", cat: "boxoffice", tags: ["record", "growth"], t: { kk: "Желтоқсанның алғашқы демалысында прокат өткен жылдан 12% жоғары", ru: "Сборы первых выходных декабря на 12% выше прошлогодних", en: "First December weekend box office up 12% year on year" } },
  { d: "2026-12-11", cat: "streaming", tags: ["growth", "premiere"], t: { kk: "Стриминг платформасы отандық сериалдың екінші маусымын жариялады", ru: "Стриминговая платформа анонсировала второй сезон казахстанского сериала", en: "A streaming platform announces season two of a Kazakh series" } },
  { d: "2026-12-10", cat: "tech", tags: ["ai", "risk"], t: { kk: "Студиялар AI-дубляж бойынша этикалық ережелерді талқылауда", ru: "Студии обсуждают этические правила AI-дубляжа", en: "Studios debate ethical rules for AI dubbing" } },
  { d: "2026-12-09", cat: "kazakh", tags: ["premiere", "growth"], t: { kk: "Қазақфильм жаңа тарихи жобаның түсірілімін бастады", ru: "Казахфильм начал съёмки нового исторического проекта", en: "Kazakhfilm starts shooting a new historical project" } },
  { d: "2026-12-07", cat: "boxoffice", tags: ["decline"], t: { kk: "Күзгі маусымда кинотеатрларға келушілер саны аздап төмендеді", ru: "Посещаемость кинотеатров осенью немного снизилась", en: "Cinema attendance dipped slightly during the autumn season" } },
  { d: "2026-12-05", cat: "tech", tags: ["ai", "growth"], t: { kk: "AI құралдары анимациялық студиялардағы өндіріс уақытын қысқартты", ru: "AI-инструменты сократили сроки производства в анимационных студиях", en: "AI tools shorten production time at animation studios" } },
  { d: "2026-12-03", cat: "festival", tags: ["award"], t: { kk: "Жас режиссерлер байқауына 300-ден астам өтінім түсті", ru: "На конкурс молодых режиссёров подано более 300 заявок", en: "Young directors' competition receives over 300 entries" } },
  { d: "2026-12-01", cat: "streaming", tags: ["decline", "risk"], t: { kk: "Жазылым бағасының өсуі қолданушылардың бір бөлігін кетірді", ru: "Рост цен на подписку оттолкнул часть пользователей", en: "Subscription price rises push away some users" } },
  { d: "2026-11-28", cat: "kazakh", tags: ["record", "award"], t: { kk: "Отандық комедия жыл басынан бері ең көп көрілген фильм атанды", ru: "Отечественная комедия стала самым кассовым фильмом года", en: "A local comedy becomes the year's most watched film" } },
  { d: "2026-11-25", cat: "tech", tags: ["premiere"], t: { kk: "Алматыда IMAX форматындағы жаңа зал ашылды", ru: "В Алматы открылся новый зал формата IMAX", en: "A new IMAX hall opens in Almaty" } },
  { d: "2026-11-20", cat: "festival", tags: ["premiere", "growth"], t: { kk: "«Еуразия» кинофестивалінің бағдарламасы кеңейді", ru: "Программа кинофестиваля «Евразия» расширилась", en: "Eurasia film festival expands its programme" } }
];
window.NEWS_CATS = {
  festival: { kk: "Фестивальдер", ru: "Фестивали", en: "Festivals" },
  boxoffice: { kk: "Прокат", ru: "Прокат", en: "Box office" },
  streaming: { kk: "Стриминг", ru: "Стриминг", en: "Streaming" },
  tech: { kk: "Технология / AI", ru: "Технологии / AI", en: "Tech / AI" },
  kazakh: { kk: "Қазақ киносы", ru: "Казахское кино", en: "Kazakh cinema" }
};
/* Тегтердің «көңіл-күй» салмағы (агенттің жіктеу ережесі) */
window.TAG_WEIGHT = { award: 2, record: 2, growth: 1, premiere: 1, ai: 0, risk: -1, decline: -2 };

window.QUIZ = [
  { q: { kk: "Люмьер ағайындылары алғашқы ақылы көпшілік кинопоказды қай жылы өткізді?", ru: "В каком году братья Люмьер провели первый платный публичный киносеанс?", en: "In which year did the Lumière brothers hold the first paid public film screening?" }, o: ["1895", "1905", "1885", "1927"], a: 0 },
  { q: { kk: "Тарихтағы ең көп кассалық табыс жинаған фильм қайсы?", ru: "Какой фильм собрал больше всех в истории проката?", en: "Which film is the highest-grossing of all time?" }, o: ["Avatar (2009)", "Titanic (1997)", "Avengers: Endgame (2019)", "Star Wars (1977)"], a: 0 },
  { q: { kk: "«Қыз Жібек» (1970) фильмінің режиссері кім?", ru: "Кто режиссёр фильма «Кыз Жибек» (1970)?", en: "Who directed Kyz Zhibek (1970)?" }, o: ["Сұлтан Ходжиков", "Шәкен Айманов", "Ермек Тұрсынов", "Ақан Сатаев"], a: 0 },
  { q: { kk: "«Үздік фильм» Оскарын алған алғашқы ағылшын тілді емес фильм?", ru: "Первый неанглоязычный фильм, получивший «Оскар» за лучший фильм?", en: "The first non-English-language film to win the Best Picture Oscar?" }, o: ["Parasite", "Amélie", "Spirited Away", "Roma"], a: 0 },
  { q: { kk: "«Айка» (2018) фильмі қай фестивальде жүлде алды?", ru: "На каком фестивале был награждён фильм «Айка» (2018)?", en: "At which festival did Ayka (2018) win an award?" }, o: ["Канн / Cannes", "Венеция / Venice", "Берлин / Berlin", "Sundance"], a: 0 },
  { q: { kk: "«Қазақфильм» киностудиясы кімнің есімімен аталады?", ru: "Чьё имя носит киностудия «Казахфильм»?", en: "Kazakhfilm studio is named after whom?" }, o: ["Шәкен Айманов", "Мұхтар Әуезов", "Сұлтан Ходжиков", "Абай Құнанбайұлы"], a: 0 },
  { q: { kk: "IMDb рейтингі қандай шкаламен беріледі?", ru: "По какой шкале выставляется рейтинг IMDb?", en: "What scale does the IMDb rating use?" }, o: ["1–10", "0–100%", "1–5 ★", "A–F"], a: 0 },
  { q: { kk: "Алғашқы толықметражды дыбысты фильм «Джаз әншісі» қай жылы шықты?", ru: "В каком году вышел первый полнометражный звуковой фильм «Певец джаза»?", en: "When was The Jazz Singer, the first feature-length talkie, released?" }, o: ["1927", "1915", "1939", "1950"], a: 0 },
  { q: { kk: "Алғашқы қазақ көркем фильмі қайсы?", ru: "Какой фильм считается первым казахским художественным фильмом?", en: "Which film is considered the first Kazakh feature film?" }, o: ["«Амангелді» (1938)", "«Қыз Жібек» (1970)", "«Абай әндері» (1945)", "«Келін» (2009)"], a: 0 },
  { q: { kk: "Кинодағы «монтаж» дегеніміз не?", ru: "Что такое «монтаж» в кино?", en: "What is “editing” (montage) in film?" }, o: [{ kk: "Кадрларды іріктеп, реттілікке біріктіру", ru: "Отбор кадров и их соединение в последовательность", en: "Selecting shots and joining them into a sequence" }, { kk: "Декорация құру", ru: "Создание декораций", en: "Building sets" }, { kk: "Актерлерді таңдау", ru: "Подбор актёров", en: "Casting actors" }, { kk: "Фильмді жарнамалау", ru: "Реклама фильма", en: "Promoting the film" }], a: 0 }
];
