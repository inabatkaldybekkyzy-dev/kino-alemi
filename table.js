/* =========================================================
   Динамикалық кесте: іздеу, сұрыптау, сүзгілеу,
   қосу, жою, CSV экспорт; localStorage-та сақтау
   ========================================================= */
Object.assign(STR, {
  tb_all: { kk: "Барлығы", ru: "Все", en: "All" },
  tb_kz: { kk: "Қазақстан", ru: "Казахстан", en: "Kazakhstan" },
  tb_world: { kk: "Шетел", ru: "Зарубежные", en: "International" },
  tb_shown: { kk: "Көрсетілген: {a} / {b} фильм", ru: "Показано: {a} из {b} фильмов", en: "Showing {a} of {b} films" },
  tb_added: { kk: "✓ Фильм қосылды және браузерде сақталды.", ru: "✓ Фильм добавлен и сохранён в браузере.", en: "✓ Film added and saved in your browser." },
  tb_err: { kk: "Барлық өрістерді дұрыс толтырыңыз (жыл 1895–2030, рейтинг 1–10).", ru: "Заполните все поля корректно (год 1895–2030, рейтинг 1–10).", en: "Please fill in all fields correctly (year 1895–2030, rating 1–10)." },
  tb_del: { kk: "Жою", ru: "Удалить", en: "Delete" },
  tb_empty: { kk: "Ештеңе табылмады", ru: "Ничего не найдено", en: "Nothing found" }
});

(function () {
  const $ = id => document.getElementById(id);
  const KEY = "kino_user_films";
  let userFilms = JSON.parse(localStorage.getItem(KEY) || "[]");
  let sortKey = "r", sortDir = -1;
  const all = () => FILMS.concat(userFilms);
  const title = f => L(f.t);

  function options() {
    const g = $("tGenre").value || "all", c = $("tCountry").value || "all";
    $("tGenre").innerHTML = `<option value="all">${t("tb_all")}</option>` + Object.keys(GENRES).map(k => `<option value="${k}">${L(GENRES[k])}</option>`).join("");
    $("tCountry").innerHTML = `<option value="all">${t("tb_all")}</option><option value="kz">${t("tb_kz")}</option><option value="world">${t("tb_world")}</option>`;
    $("tGenre").value = g; $("tCountry").value = c;
    $("fG").innerHTML = Object.keys(GENRES).map(k => `<option value="${k}">${L(GENRES[k])}</option>`).join("");
    $("fC").innerHTML = Object.keys(COUNTRY).map(k => `<option value="${k}">${L(COUNTRY[k])}</option>`).join("");
  }

  function render() {
    const q = $("tSearch").value.trim().toLowerCase(), g = $("tGenre").value, c = $("tCountry").value;
    let rows = all().filter(f =>
      (!q || [f.t.kk, f.t.ru, f.t.en, f.d].join(" ").toLowerCase().includes(q)) &&
      (g === "all" || f.g.includes(g)) &&
      (c === "all" || (c === "kz" ? f.c === "kz" : f.c !== "kz")));
    rows.sort((a, b) => {
      const va = sortKey === "title" ? title(a) : sortKey === "g" ? L(GENRES[a.g[0]]) : sortKey === "c" ? L(COUNTRY[a.c]) : a[sortKey];
      const vb = sortKey === "title" ? title(b) : sortKey === "g" ? L(GENRES[b.g[0]]) : sortKey === "c" ? L(COUNTRY[b.c]) : b[sortKey];
      return (typeof va === "number" ? va - vb : String(va).localeCompare(String(vb))) * sortDir;
    });
    $("filmTable").querySelector("tbody").innerHTML = rows.length ? rows.map(f => `
      <tr><td><b>${esc(title(f))}</b></td><td>${f.y}</td><td>${f.g.map(x => L(GENRES[x])).join(", ")}</td><td>${L(COUNTRY[f.c])}</td>
      <td>${esc(f.d)}</td><td>${f.m || "—"}</td><td class="rating">${f.r.toFixed(1)}</td>
      <td>${f.user ? `<button class="row-del" data-id="${f.id}" title="${t("tb_del")}" aria-label="${t("tb_del")}">✕</button>` : ""}</td></tr>`).join("")
      : `<tr><td colspan="8" class="muted">${t("tb_empty")}</td></tr>`;
    $("tCount").textContent = t("tb_shown").replace("{a}", rows.length).replace("{b}", all().length);
    document.querySelectorAll("#filmTable th[data-k]").forEach(th => th.setAttribute("aria-sort", th.dataset.k === sortKey ? (sortDir > 0 ? "ascending" : "descending") : "none"));
    return rows;
  }
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

  ["tSearch", "tGenre", "tCountry"].forEach(id => $(id).addEventListener("input", render));
  document.querySelectorAll("#filmTable th[data-k]").forEach(th => th.addEventListener("click", () => {
    sortDir = sortKey === th.dataset.k ? -sortDir : 1; sortKey = th.dataset.k; render();
  }));
  $("filmTable").addEventListener("click", e => {
    const b = e.target.closest(".row-del"); if (!b) return;
    userFilms = userFilms.filter(f => String(f.id) !== b.dataset.id);
    localStorage.setItem(KEY, JSON.stringify(userFilms)); render();
  });

  $("addForm").addEventListener("submit", e => {
    e.preventDefault();
    const tt = $("fT").value.trim(), y = +$("fY").value, d = $("fD").value.trim(), r = +$("fR").value;
    const ok = tt && d && y >= 1895 && y <= 2030 && r >= 1 && r <= 10;
    $("addMsg").textContent = ok ? t("tb_added") : t("tb_err");
    $("addMsg").style.color = ok ? "var(--ok)" : "var(--err)";
    if (!ok) return;
    userFilms.push({ id: "u" + Date.now(), user: true, t: { kk: tt, ru: tt, en: tt }, y, g: [$("fG").value], c: $("fC").value, d, m: 0, r, mood: [] });
    localStorage.setItem(KEY, JSON.stringify(userFilms));
    e.target.reset(); render();
  });

  // CSV экспорт (файл экспорттау — қосымша мүмкіндік)
  $("tExport").addEventListener("click", () => {
    const rows = render();
    const head = ["Title", "Year", "Genre", "Country", "Director", "Minutes", "IMDb"];
    const csv = [head].concat(rows.map(f => [title(f), f.y, f.g.map(x => L(GENRES[x])).join("/"), L(COUNTRY[f.c]), f.d, f.m || "", f.r]))
      .map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    a.download = "films.csv"; a.click(); URL.revokeObjectURL(a.href);
  });

  document.addEventListener("langchange", () => { options(); render(); });
})();
