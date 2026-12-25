import { t } from "../i18n.js";

const STORAGE_KEY = "habiba_memories_v1";

export function renderMemories(container) {
  let memories = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

  container.innerHTML = `
    <div class="page-container">
      <div class="page-header glass-panel">
        <div>
          <h1 class="page-title">${t("memories.title")}</h1>
          <p class="page-subtitle">${t("memories.subtitle")}</p>
        </div>
        <a href="#/" class="btn-secondary">${t("common.backHome")}</a>
      </div>

      <div class="grid-2">
        <form id="memory-form" class="section-card glass-panel" style="display:flex;flex-direction:column;gap:12px;">
          <h2>${t("memories.addTitle")}</h2>
          <input type="text" id="mem-title" class="text-input" placeholder="${t("memories.titlePlaceholder")}" required />
          <textarea id="mem-note" class="textarea-input" rows="4" placeholder="${t("memories.notePlaceholder")}" required></textarea>
          <label style="font-weight:600;color:var(--rose-dark);">${t("memories.moodLabel")}</label>
          <select id="mem-mood" class="select-input">
            ${t("memories.moods").map(m => `<option value="${m}">${m}</option>`).join("")}
          </select>
          <button type="submit" class="btn-primary">${t("memories.saveBtn")}</button>
        </form>

        <div id="memories-list" class="section-card glass-panel" style="display:flex;flex-direction:column;gap:12px;max-height:460px;overflow-y:auto;"></div>
      </div>
    </div>
  `;

  const listEl = container.querySelector("#memories-list");
  const formEl = container.querySelector("#memory-form");

  function drawMemories() {
    if (memories.length === 0) {
      listEl.innerHTML = `<p class="page-subtitle">${t("memories.empty")}</p>`;
      return;
    }
    listEl.innerHTML = memories.map((m, idx) => `
      <div style="padding:14px;border-radius:14px;background:rgba(255,255,255,0.82);border:1px solid var(--baby-pink);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="color:var(--rose-dark);">${m.title}</strong>
          <span style="padding:2px 10px;border-radius:999px;background:var(--baby-pink);font-size:0.75rem;font-weight:600;">${m.mood}</span>
        </div>
        <p style="font-size:0.9rem;color:var(--plum-text);margin-bottom:8px;">${m.note}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;color:var(--muted-rose);">
          <span>${m.date}</span>
          <button type="button" class="lang-btn del-mem" data-idx="${idx}" style="padding:3px 10px;">${t("memories.deleteBtn")}</button>
        </div>
      </div>
    `).join("");

    listEl.querySelectorAll(".del-mem").forEach(btn => {
      btn.addEventListener("click", () => {
        memories.splice(Number(btn.dataset.idx), 1);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
        drawMemories();
      });
    });
  }

  formEl.addEventListener("submit", e => {
    e.preventDefault();
    const title = container.querySelector("#mem-title").value.trim();
    const note = container.querySelector("#mem-note").value.trim();
    const mood = container.querySelector("#mem-mood").value;
    if (!title || !note) return;
    memories.unshift({ title, note, mood, date: new Date().toLocaleDateString() });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
    formEl.reset();
    drawMemories();
  });

  drawMemories();
}
