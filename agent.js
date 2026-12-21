/* =========================================================
   КиноАгент — AI-агент оқу прототипі
   1) Ұсыныс агенті: көп критерийлі ұпайлау (scoring) алгоритмі
   2) Жаңалықтар агенті: жіктеу + тональдық талдау + дайджест
   3) Wikipedia агенті: нақты ашық REST API + мәтінді талдау
   ========================================================= */
Object.assign(STR, {
  ag_top: { kk: "Агент ұсынған үздік 3 фильм", ru: "Топ-3 фильма от агента", en: "Agent's top 3 films" },
  ag_none: { kk: "Шарттарға сай фильм табылмады. Рейтинг шегін төмендетіп немесе жанрды өзгертіп көріңіз.", ru: "Подходящих фильмов не найдено. Снизьте минимальный рейтинг или измените жанр.", en: "No films match. Try lowering the minimum rating or changing the genre." },
  ag_log: { kk: "Агент логы (шешім қадамдары)", ru: "Лог агента (шаги решения)", en: "Agent log (decision steps)" },
  ag_score: { kk: "ұпай", ru: "баллов", en: "points" },
  ag_why: { kk: "Себебі", ru: "Почему", en: "Why" },
  rs_genre: { kk: "жанр сәйкес", ru: "совпадает жанр", en: "genre match" },
  rs_mood: { kk: "көңіл-күй сәйкес", ru: "совпадает настроение", en: "mood match" },
  rs_time: { kk: "уақытқа сыяды", ru: "укладывается по времени", en: "fits your time" },
  rs_rating: { kk: "жоғары рейтинг", ru: "высокий рейтинг", en: "high rating" },
  rs_kz: { kk: "отандық кино", ru: "отечественное кино", en: "Kazakh film" },
  min: { kk: "мин", ru: "мин", en: "min" },
  n_all: { kk: "Барлық санаттар", ru: "Все категории", en: "All categories" },
  n_total: { kk: "Жаңалық", ru: "Новостей", en: "News items" },
  n_pos: { kk: "Позитив", ru: "Позитив", en: "Positive" },
  n_neg: { kk: "Негатив", ru: "Негатив", en: "Negative" },
  n_index: { kk: "Көңіл-күй индексі", ru: "Индекс настроения", en: "Sentiment index" },
  n_bycat: { kk: "Санаттар бойынша бөлініс", ru: "Распределение по категориям", en: "By category" },
  n_digest: { kk: "Агент дайджесті", ru: "Дайджест агента", en: "Agent digest" },
  n_list: { kk: "Өңделген жаңалықтар", ru: "Обработанные новости", en: "Processed items" },
  n_sample: { kk: "Үлгі деректер · нақты жаңалық емес", ru: "Примерные данные · не реальные новости", en: "Sample data · not real news" },
  n_empty: { kk: "Бұл кезеңде жаңалық жоқ.", ru: "За этот период новостей нет.", en: "No news in this period." },
  w_load: { kk: "Wikipedia-дан жүктелуде…", ru: "Загрузка из Wikipedia…", en: "Loading from Wikipedia…" },
  w_nf: { kk: "Мақала табылмады. Атауды басқаша жазып көріңіз.", ru: "Статья не найдена. Попробуйте другое написание.", en: "Article not found. Try a different spelling." },
  w_err: { kk: "Желі қатесі: интернет байланысын тексеріңіз.", ru: "Ошибка сети: проверьте подключение к интернету.", en: "Network error: check your connection." },
  w_an: { kk: "Агент талдауы", ru: "Анализ агента", en: "Agent analysis" },
  w_words: { kk: "сөз", ru: "слов", en: "words" },
  w_years: { kk: "Табылған жылдар", ru: "Найденные годы", en: "Years found" },
  w_type: { kk: "Түрі", ru: "Тип", en: "Type" },
  w_film: { kk: "фильм/кино туралы мақала", ru: "статья о фильме/кино", en: "film-related article" },
  w_person: { kk: "тұлға туралы мақала", ru: "статья о персоне", en: "article about a person" },
  w_other: { kk: "жалпы мақала", ru: "общая статья", en: "general article" },
  w_inbase: { kk: "Біздің базада бар", ru: "Есть в нашей базе", en: "In our database" },
  w_read: { kk: "Толық оқу →", ru: "Читать полностью →", en: "Read more →" },
  w_src: { kk: "Дереккөз: Wikipedia REST API (CC BY-SA)", ru: "Источник: Wikipedia REST API (CC BY-SA)", en: "Source: Wikipedia REST API (CC BY-SA)" }
});

window.CineAgent = {
  /* prefs: {genres:[], moods:[], time:0|110|140, origin:'any'|'kz'|'world', min:Number} */
  recommend(prefs, n = 3) {
    const log = [];
    log.push(`▶ input: genres=[${prefs.genres}] moods=[${prefs.moods}] time=${prefs.time || "∞"} origin=${prefs.origin} min=${prefs.min}`);
    let pool = FILMS.filter(f => f.r >= prefs.min);
    log.push(`1) filter rating ≥ ${prefs.min}: ${FILMS.length} → ${pool.length}`);
    if (prefs.origin === "kz") pool = pool.filter(f => f.c === "kz");
    if (prefs.origin === "world") pool = pool.filter(f => f.c !== "kz");
    log.push(`2) filter origin=${prefs.origin}: → ${pool.length}`);
    const scored = pool.map(f => {
      let s = 0; const why = [];
      const gm = f.g.filter(g => prefs.genres.includes(g)).length;
      if (gm) { s += 3 * gm; why.push(t("rs_genre")); }
      const mm = f.mood.filter(m => prefs.moods.includes(m)).length;
      if (mm) { s += 2 * mm; why.push(t("rs_mood")); }
      if (prefs.time && f.m <= prefs.time) { s += 1.5; why.push(t("rs_time")); }
      if (prefs.time && f.m > prefs.time) s -= 2;
      s += (f.r - 6) * 0.8; if (f.r >= 8.5) why.push(t("rs_rating"));
      if (f.c === "kz" && prefs.origin !== "world") { s += 0.5; why.push(t("rs_kz")); }
      return { f, s: Math.round(s * 10) / 10, why };
    }).sort((a, b) => b.s - a.s);
    log.push(`3) score = 3·genre + 2·mood + 1.5·time + 0.8·(rating−6) + 0.5·kz`);
    scored.slice(0, 5).forEach((x, i) => log.push(`   #${i + 1} ${x.f.t.en} → ${x.s}`));
    log.push(`4) return top ${n}`);
    return { list: scored.slice(0, n), log };
  },

  analyzeNews(cat, days) {
    const today = new Date("2026-12-17");
    const items = NEWS.filter(n => (cat === "all" || n.cat === cat) && (today - new Date(n.d)) / 864e5 <= days);
    const scored = items.map(n => ({ ...n, s: n.tags.reduce((a, tg) => a + (TAG_WEIGHT[tg] || 0), 0) }));
    const byCat = {}; const tagCount = {};
    scored.forEach(n => { byCat[n.cat] = (byCat[n.cat] || 0) + 1; n.tags.forEach(tg => tagCount[tg] = (tagCount[tg] || 0) + 1); });
    const pos = scored.filter(n => n.s > 0).length, neg = scored.filter(n => n.s < 0).length;
    const index = scored.length ? Math.round(scored.reduce((a, n) => a + n.s, 0) / scored.length * 50) / 10 : 0;
    const topTags = Object.entries(tagCount).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
    const topCat = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
    return { items: scored, byCat, pos, neg, index, topTags, topCat };
  }
};

(function () {
  const $ = id => document.getElementById(id);
  // ---------- Tabs ----------
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach(tb => tb.addEventListener("click", () => {
    tabs.forEach(x => { x.setAttribute("aria-selected", x === tb); $(x.getAttribute("aria-controls")).hidden = x !== tb; });
  }));

  // ---------- Recommender ----------
  const sel = { genres: new Set(["drama"]), moods: new Set(["inspiring"]) };
  function chips() {
    $("rGenres").innerHTML = Object.keys(GENRES).map(k => `<button type="button" class="chip" data-k="${k}" aria-pressed="${sel.genres.has(k)}">${L(GENRES[k])}</button>`).join("");
    $("rMoods").innerHTML = Object.keys(MOODS).map(k => `<button type="button" class="chip" data-k="${k}" aria-pressed="${sel.moods.has(k)}">${L(MOODS[k])}</button>`).join("");
  }
  function toggle(set, e) {
    const b = e.target.closest(".chip"); if (!b) return;
    set.has(b.dataset.k) ? set.delete(b.dataset.k) : set.add(b.dataset.k);
    b.setAttribute("aria-pressed", set.has(b.dataset.k));
  }
  $("rGenres").addEventListener("click", e => toggle(sel.genres, e));
  $("rMoods").addEventListener("click", e => toggle(sel.moods, e));
  $("rMin").addEventListener("input", e => $("rMinV").textContent = (+e.target.value).toFixed(1));

  window.renderRec = function (res, box) {
    if (!res.list.length) { box.innerHTML = `<p class="notice">${t("ag_none")}</p>`; return; }
    box.innerHTML = `<h3>${t("ag_top")}</h3>` + res.list.map((x, i) => `
      <div class="rec"><div class="num">${i + 1}</div><div>
        <b>${L(x.f.t)}</b> <span class="muted">(${x.f.y})</span> · <span class="rating">★ ${x.f.r}</span><br>
        <span class="small muted">${x.f.g.map(g => L(GENRES[g])).join(", ")} · ${L(COUNTRY[x.f.c])} · ${x.f.d} · ${x.f.m} ${t("min")}</span><br>
        <span class="small"><b>${t("ag_why")}:</b> ${x.why.join(", ") || "—"} · <b>${x.s}</b> ${t("ag_score")}</span>
      </div></div>`).join("") +
      `<details><summary class="small">${t("ag_log")}</summary><div class="log">${res.log.join("\n")}</div></details>`;
  };
  let lastRec = null;
  $("rRun").addEventListener("click", () => {
    lastRec = { genres: [...sel.genres], moods: [...sel.moods], time: +$("rTime").value, origin: $("rOrigin").value, min: +$("rMin").value };
    renderRec(CineAgent.recommend(lastRec), $("rOut"));
  });

  // ---------- News agent ----------
  function catOptions() {
    const v = $("nCat").value || "all";
    $("nCat").innerHTML = `<option value="all">${t("n_all")}</option>` + Object.keys(NEWS_CATS).map(k => `<option value="${k}">${L(NEWS_CATS[k])}</option>`).join("");
    $("nCat").value = v;
  }
  const digest = {
    kk: r => `Соңғы кезеңде ${r.items.length} жаңалық өңделді. Ең белсенді санат — «${L(NEWS_CATS[r.topCat[0]])}» (${r.topCat[1]}). Позитивті жаңалықтар ${r.pos}, негативті ${r.neg}; жалпы көңіл-күй индексі ${r.index > 0 ? "оң" : r.index < 0 ? "теріс" : "бейтарап"} (${r.index}). Басты трендтер: ${r.topTags.join(", ")}.`,
    ru: r => `За период обработано новостей: ${r.items.length}. Самая активная категория — «${L(NEWS_CATS[r.topCat[0]])}» (${r.topCat[1]}). Позитивных ${r.pos}, негативных ${r.neg}; общий индекс настроения ${r.index > 0 ? "положительный" : r.index < 0 ? "отрицательный" : "нейтральный"} (${r.index}). Главные тренды: ${r.topTags.join(", ")}.`,
    en: r => `${r.items.length} news items processed. Most active category: “${L(NEWS_CATS[r.topCat[0]])}” (${r.topCat[1]}). ${r.pos} positive, ${r.neg} negative; overall sentiment index is ${r.index > 0 ? "positive" : r.index < 0 ? "negative" : "neutral"} (${r.index}). Top trends: ${r.topTags.join(", ")}.`
  };
  function runNews() {
    const r = CineAgent.analyzeNews($("nCat").value, +$("nDays").value), box = $("nOut");
    if (!r.items.length) { box.innerHTML = `<p class="notice">${t("n_empty")}</p>`; return; }
    const max = Math.max(...Object.values(r.byCat));
    box.innerHTML = `
      <p><span class="badge-ai">${t("n_sample")}</span></p>
      <div class="kpis">
        <div class="kpi"><b>${r.items.length}</b>${t("n_total")}</div>
        <div class="kpi"><b style="color:var(--ok)">${r.pos}</b>${t("n_pos")}</div>
        <div class="kpi"><b style="color:var(--err)">${r.neg}</b>${t("n_neg")}</div>
        <div class="kpi"><b>${r.index > 0 ? "+" : ""}${r.index}</b>${t("n_index")}</div>
      </div>
      <h3>${t("n_bycat")}</h3>
      ${Object.entries(r.byCat).map(([k, v]) => `<div class="hbar"><span>${L(NEWS_CATS[k])}</span><div style="width:${v / max * 100}%"></div><b>${v}</b></div>`).join("")}
      <h3 style="margin-top:1rem">${t("n_digest")}</h3><p class="notice">${digest[getLang()](r)}</p>
      <h3>${t("n_list")}</h3>
      ${r.items.map(n => `<div class="news-item"><span class="small muted">${n.d}</span> <span class="tag">${L(NEWS_CATS[n.cat])}</span><span class="tag ${n.s > 0 ? "pos" : n.s < 0 ? "neg" : ""}">${n.s > 0 ? "▲ +" + n.s : n.s < 0 ? "▼ " + n.s : "● 0"}</span><br>${L(n.t)}</div>`).join("")}`;
  }
  $("nRun").addEventListener("click", runNews);

  // ---------- Wikipedia agent (real API) ----------
  const SUGG = { kk: ["Қыз Жібек (фильм)", "Шәкен Айманов", "Қазақфильм"], ru: ["Кыз Жибек (фильм)", "Начало (фильм)", "Казахфильм"], en: ["Tulpan (film)", "Parasite (2019 film)", "Kazakhfilm"] };
  function sugg() { $("wSugg").innerHTML = SUGG[getLang()].map(s => `<button type="button" class="chip">${s}</button>`).join(""); }
  $("wSugg").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) { $("wQ").value = b.textContent; wiki(b.textContent); } });
  $("wForm").addEventListener("submit", e => { e.preventDefault(); wiki($("wQ").value.trim()); });

  async function wiki(q) {
    if (!q) return;
    const box = $("wOut"), lang = getLang();
    box.innerHTML = `<p class="muted">${t("w_load")}</p>`;
    try {
      // 1-қадам: іздеу (opensearch) → нақты мақала атауын табу
      const s = await fetch(`https://${lang}.wikipedia.org/w/api.php?action=opensearch&limit=1&format=json&origin=*&search=${encodeURIComponent(q)}`).then(r => r.json());
      const title = s[1] && s[1][0];
      if (!title) { box.innerHTML = `<p class="notice">${t("w_nf")}</p>`; return; }
      // 2-қадам: мақаланың қысқаша мазмұнын алу
      const d = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`).then(r => r.json());
      const text = d.extract || "";
      // 3-қадам: агент талдауы
      const words = text.split(/\s+/).filter(Boolean).length;
      const years = [...new Set(text.match(/\b(18|19|20)\d{2}\b/g) || [])].sort();
      const low = (text + " " + (d.description || "")).toLowerCase();
      const isFilm = /(фильм|film|кино|movie|режисс|director)/.test(low);
      const isPerson = /(туған|родил|born|актер|актёр|actor|actress|режиссёр|режиссер)/.test(low) && !/^.*фильм/.test((d.description || "").toLowerCase());
      const type = isPerson && !/(фильм|film)/.test((d.description || "").toLowerCase()) ? t("w_person") : isFilm ? t("w_film") : t("w_other");
      const inBase = FILMS.filter(f => [f.t.kk, f.t.ru, f.t.en].some(n => low.includes(n.toLowerCase()) || title.toLowerCase().includes(n.toLowerCase())));
      box.innerHTML = `
        <div class="wiki">
          ${d.thumbnail ? `<img src="${d.thumbnail.source}" alt="${d.title}" style="border-radius:10px">` : "<div></div>"}
          <div>
            <h3>${d.title}</h3>
            ${d.description ? `<p class="muted small">${d.description}</p>` : ""}
            <p>${text}</p>
            ${d.content_urls ? `<a href="${d.content_urls.desktop.page}" target="_blank" rel="noopener">${t("w_read")}</a>` : ""}
          </div>
        </div>
        <h3 style="margin-top:1rem">${t("w_an")}</h3>
        <div class="kpis">
          <div class="kpi"><b>${words}</b>${t("w_words")}</div>
          <div class="kpi"><b>~${Math.max(1, Math.round(words / 180))}</b>${t("min")}</div>
          <div class="kpi"><b style="font-size:1rem">${years.join(", ") || "—"}</b>${t("w_years")}</div>
          <div class="kpi"><b style="font-size:1rem">${type}</b>${t("w_type")}</div>
        </div>
        ${inBase.length ? `<p class="notice notice--ok">${t("w_inbase")}: ${inBase.map(f => `${L(f.t)} (${f.y}, ★${f.r})`).join("; ")}</p>` : ""}
        <p class="muted small">${t("w_src")}</p>`;
    } catch (err) {
      box.innerHTML = `<p class="notice">${t("w_err")}</p>`;
    }
  }

  document.addEventListener("langchange", () => {
    chips(); catOptions(); sugg();
    if (lastRec) renderRec(CineAgent.recommend(lastRec), $("rOut"));
    if ($("nOut").innerHTML) runNews();
  });
})();
