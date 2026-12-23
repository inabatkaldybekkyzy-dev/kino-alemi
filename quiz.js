/* =========================================================
   Кино-тест: 10 сұрақ, жауап нұсқалары араластырылады,
   нәтиже пайдаланушы жауаптарына байланысты өзгереді
   ========================================================= */
Object.assign(STR, {
  qz_start: { kk: "Тестті бастау", ru: "Начать тест", en: "Start quiz" },
  qz_intro: { kk: "10 сұрақ · әр сұраққа бір дұрыс жауап. Нәтижеңіз бен кино-деңгейіңізді бірден көресіз.", ru: "10 вопросов · один правильный ответ. Сразу увидите результат и свой «киноуровень».", en: "10 questions · one correct answer each. You'll see your score and film level at the end." },
  qz_q: { kk: "Сұрақ {a} / {b}", ru: "Вопрос {a} из {b}", en: "Question {a} of {b}" },
  qz_next: { kk: "Келесі →", ru: "Далее →", en: "Next →" },
  qz_res: { kk: "Нәтиже: {a} / {b}", ru: "Результат: {a} из {b}", en: "Score: {a} / {b}" },
  qz_again: { kk: "Қайта өту", ru: "Пройти снова", en: "Try again" },
  qz_l1: { kk: "🎬 Кинокритик! Кино тарихын тамаша білесіз.", ru: "🎬 Кинокритик! Вы отлично знаете историю кино.", en: "🎬 Film critic! You know film history brilliantly." },
  qz_l2: { kk: "🍿 Кинолюбитель. Жақсы нәтиже — «Кино туралы» бетін оқып, деңгейіңізді көтеріңіз.", ru: "🍿 Киноман. Хороший результат — загляните на страницу «О кино».", en: "🍿 Film fan. Good score — read the About page to level up." },
  qz_l3: { kk: "📽️ Жаңа көрермен. «Кино туралы» бетінен бастап, чат-боттан фильм сұраңыз!", ru: "📽️ Начинающий зритель. Начните со страницы «О кино» и спросите чат-бота!", en: "📽️ New viewer. Start with the About page and ask the chatbot for a film!" },
  qz_review: { kk: "Қате жауаптар", ru: "Ошибки", en: "Your mistakes" },
  qz_correct: { kk: "дұрыс жауап", ru: "правильный ответ", en: "correct answer" }
});

(function () {
  const box = document.getElementById("quizBox");
  let order = [], i = 0, score = 0, wrong = [], state = "intro";
  const fill = (s, a, b) => s.replace("{a}", a).replace("{b}", b);
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

  function start() {
    order = shuffle(QUIZ.map((q, k) => ({ k, opts: shuffle(q.o.map((o, idx) => ({ o, right: idx === q.a }))) })));
    i = 0; score = 0; wrong = []; state = "q"; draw();
  }
  function draw() {
    if (state === "intro") {
      box.innerHTML = `<p>${t("qz_intro")}</p><button class="btn" id="qzGo">${t("qz_start")}</button>`;
      box.querySelector("#qzGo").onclick = start; return;
    }
    if (state === "end") {
      const pct = score / QUIZ.length;
      box.innerHTML = `<h3>${fill(t("qz_res"), score, QUIZ.length)}</h3>
        <div class="quiz-bar"><span style="width:${pct * 100}%"></span></div>
        <p class="notice">${pct >= .8 ? t("qz_l1") : pct >= .5 ? t("qz_l2") : t("qz_l3")}</p>
        ${wrong.length ? `<h3 style="margin-top:1rem">${t("qz_review")}</h3><ul>${wrong.map(w => `<li>${L(QUIZ[w].q)} — <b>${t("qz_correct")}: ${L(QUIZ[w].o[QUIZ[w].a])}</b></li>`).join("")}</ul>` : ""}
        <button class="btn" id="qzAgain">${t("qz_again")}</button>`;
      box.querySelector("#qzAgain").onclick = start; return;
    }
    const cur = order[i], q = QUIZ[cur.k];
    box.innerHTML = `<p class="small muted">${fill(t("qz_q"), i + 1, QUIZ.length)}</p>
      <div class="quiz-bar"><span style="width:${i / QUIZ.length * 100}%"></span></div>
      <div class="quiz-q">${L(q.q)}</div>
      <div class="quiz-opts">${cur.opts.map((x, n) => `<button class="quiz-opt" data-n="${n}">${L(x.o)}</button>`).join("")}</div>
      <div style="margin-top:1rem;text-align:right"><button class="btn" id="qzNext" hidden>${t("qz_next")}</button></div>`;
    box.querySelectorAll(".quiz-opt").forEach(b => b.onclick = () => {
      const ch = cur.opts[+b.dataset.n];
      box.querySelectorAll(".quiz-opt").forEach((x, n) => { x.disabled = true; if (cur.opts[n].right) x.classList.add("right"); });
      if (ch.right) score++; else { b.classList.add("wrong"); wrong.push(cur.k); }
      const nx = box.querySelector("#qzNext"); nx.hidden = false; nx.focus();
      nx.onclick = () => { i++; if (i >= QUIZ.length) state = "end"; draw(); };
    });
  }
  document.addEventListener("langchange", draw);
})();
