import { t } from "../i18n.js";

export function renderWorld(container) {
  const visited = new Set(JSON.parse(localStorage.getItem("habiba_visited_realms") || "[]"));
  const realms = t("world.realms");

  container.innerHTML = `
    <div class="page-container">
      <div class="page-header glass-panel">
        <div>
          <h1 class="page-title">${t("world.title")}</h1>
          <p class="page-subtitle">${t("world.subtitle")}</p>
        </div>
        <a href="#/" class="btn-secondary">${t("common.backHome")}</a>
      </div>

      <div class="grid-3">
        ${realms.map(r => `
          <div class="section-card glass-panel" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
            <div>
              <span style="display:inline-block;padding:4px 12px;border-radius:999px;background:var(--baby-pink);color:var(--rose-dark);font-size:0.78rem;font-weight:600;margin-bottom:10px;">${r.tag}</span>
              <h2 style="color:var(--rose-dark);margin-bottom:8px;">${r.name}</h2>
              <p class="page-subtitle">${r.desc}</p>
              <p id="realm-detail-${r.id}" class="${visited.has(r.id) ? "" : "hidden"}" style="margin-top:12px;padding:12px;border-radius:12px;background:rgba(255,255,255,0.75);font-size:0.9rem;color:var(--plum-text);">${r.detail}</p>
            </div>
            <button type="button" class="btn-primary visit-realm-btn" data-id="${r.id}">
              ${visited.has(r.id) ? t("world.visited") : t("world.visitBtn")}
            </button>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  container.querySelectorAll(".visit-realm-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      visited.add(id);
      localStorage.setItem("habiba_visited_realms", JSON.stringify([...visited]));
      container.querySelector(`#realm-detail-${id}`).classList.remove("hidden");
      btn.textContent = t("world.visited");
    });
  });
}
