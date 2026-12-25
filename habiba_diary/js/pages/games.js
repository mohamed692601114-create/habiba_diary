import { t, getLang } from "../i18n.js";

const SYMBOLS = ["🌹", "🦋", "👑", "✨", "💖", "🌙"];

const QUIZ = {
  en: [
    { q: "Which gemstone is known as the stone of unconditional love and gentle pink beauty?", opts: ["Rose Quartz", "Emerald", "Obsidian"], a: 0 },
    { q: "What do butterflies symbolize in many dreamy stories?", opts: ["Transformation & Joy", "Winter Storms", "Silence"], a: 0 },
    { q: "Which time of day paints the sky in soft rose and lavender?", opts: ["Midnight", "Twilight / Sunset", "Noon"], a: 1 }
  ],
  ar: [
    { q: "أي حجر كريم يُعرف بحجر المحبة والجمال الوردي اللطيف؟", opts: ["الكوارتز الوردي", "الزمرد", "الأوبسيديان"], a: 0 },
    { q: "إلى ماذا ترمز الفراشات في القصص الحالمة؟", opts: ["التجدد والبهجة", "عواصف الشتاء", "الصمت"], a: 0 },
    { q: "في أي وقت تتلون السماء بدرجات الوردي واللافندر؟", opts: ["منتصف الليل", "الغروب والشفق", "الظهيرة"], a: 1 }
  ]
};

export function renderGames(container) {
  let cards = [...SYMBOLS, ...SYMBOLS].sort(() => Math.random() - 0.5);
  let flipped = [];
  let matched = new Set();
  let moves = 0;
  let qIndex = 0;
  let score = 0;

  container.innerHTML = `
    <div class="page-container">
      <div class="page-header glass-panel">
        <div>
          <h1 class="page-title">${t("games.title")}</h1>
          <p class="page-subtitle">${t("games.subtitle")}</p>
        </div>
        <a href="#/" class="btn-secondary">${t("common.backHome")}</a>
      </div>

      <div class="grid-2">
        <div class="section-card glass-panel">
          <h2>${t("games.memoryTitle")}</h2>
          <p class="page-subtitle">${t("games.memoryDesc")}</p>
          <div style="display:flex;gap:16px;margin-top:12px;font-weight:600;color:var(--rose-deep);">
            <span>${t("games.moves")}: <strong id="g-moves">0</strong></span>
            <span>${t("games.matches")}: <strong id="g-matches">0</strong>/6</span>
          </div>
          <div id="memory-grid" class="memory-grid"></div>
          <p id="memory-win" class="hidden" style="margin-top:12px;font-weight:700;color:var(--rose-deep);">${t("games.winMsg")}</p>
          <button type="button" id="restart-memory" class="btn-primary" style="margin-top:14px;">${t("games.restart")}</button>
        </div>

        <div class="section-card glass-panel">
          <h2>${t("games.quizTitle")}</h2>
          <p class="page-subtitle">${t("games.quizDesc")}</p>
          <div style="margin-top:12px;font-weight:600;color:var(--rose-deep);">
            ${t("games.score")}: <strong id="q-score">0</strong>
          </div>
          <div id="quiz-box" style="margin-top:16px;"></div>
        </div>
      </div>
    </div>
  `;

  const gridEl = container.querySelector("#memory-grid");
  const movesEl = container.querySelector("#g-moves");
  const matchesEl = container.querySelector("#g-matches");
  const winEl = container.querySelector("#memory-win");

  function drawMemory() {
    gridEl.innerHTML = cards.map((sym, i) => {
      const isOpen = flipped.includes(i) || matched.has(i);
      return `<button type="button" class="memory-tile ${isOpen ? "flipped" : ""}" data-idx="${i}">${isOpen ? sym : "?"}</button>`;
    }).join("");

    gridEl.querySelectorAll(".memory-tile").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        if (flipped.length === 2 || flipped.includes(idx) || matched.has(idx)) return;
        flipped.push(idx);
        drawMemory();
        if (flipped.length === 2) {
          moves++;
          movesEl.textContent = moves;
          const [a, b] = flipped;
          if (cards[a] === cards[b]) {
            matched.add(a);
            matched.add(b);
            matchesEl.textContent = matched.size / 2;
            flipped = [];
            if (matched.size === cards.length) winEl.classList.remove("hidden");
            drawMemory();
          } else {
            setTimeout(() => {
              flipped = [];
              drawMemory();
            }, 650);
          }
        }
      });
    });
  }

  container.querySelector("#restart-memory").addEventListener("click", () => {
    cards = [...SYMBOLS, ...SYMBOLS].sort(() => Math.random() - 0.5);
    flipped = [];
    matched = new Set();
    moves = 0;
    movesEl.textContent = "0";
    matchesEl.textContent = "0";
    winEl.classList.add("hidden");
    drawMemory();
  });

  const quizBox = container.querySelector("#quiz-box");
  const scoreEl = container.querySelector("#q-score");

  function drawQuiz() {
    const list = QUIZ[getLang()];
    if (qIndex >= list.length) {
      quizBox.innerHTML = `<p style="font-weight:700;color:var(--rose-deep);font-size:1.1rem;">${t("games.quizDone")} (${score}/${list.length})</p>`;
      return;
    }
    const item = list[qIndex];
    quizBox.innerHTML = `
      <p style="font-weight:600;margin-bottom:12px;">${item.q}</p>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${item.opts.map((opt, idx) => `<button type="button" class="btn-secondary q-opt" data-opt="${idx}" style="justify-content:flex-start;">${opt}</button>`).join("")}
      </div>
    `;
    quizBox.querySelectorAll(".q-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        if (Number(btn.dataset.opt) === item.a) {
          score++;
          scoreEl.textContent = score;
        }
        qIndex++;
        drawQuiz();
      });
    });
  }

  drawMemory();
  drawQuiz();
}
