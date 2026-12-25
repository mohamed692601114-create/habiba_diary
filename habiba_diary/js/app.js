import { getLang, setLang, t } from "./i18n.js";
import { icons } from "./icons.js";
import { renderHome } from "./pages/home.js";
import { renderGames } from "./pages/games.js";
import { renderAssistant } from "./pages/assistant.js";
import { renderWorld } from "./pages/world.js";
import { renderMemories } from "./pages/memories.js";
import { renderSurprises } from "./pages/surprises.js";

const routes = {
  "/": renderHome,
  "/games": renderGames,
  "/assistant": renderAssistant,
  "/world": renderWorld,
  "/memories": renderMemories,
  "/surprises": renderSurprises
};

function getRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/";
  return routes[hash] ? hash : "/";
}

function updateStaticI18n() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  const langBtn = document.querySelector("#lang-switcher .lang-label");
  if (langBtn) langBtn.textContent = t("langName");
}

function openVideoModal() {
  const modal = document.querySelector("#video-modal");
  const body = document.querySelector("#video-modal-body");
  const highlights = t("videoModal.highlights");
  body.innerHTML = `
    <h2 id="video-modal-title" style="font-family:var(--font-display);color:var(--rose-dark);margin-bottom:8px;">${t("videoModal.title")}</h2>
    <p class="page-subtitle" style="margin-bottom:16px;">${t("videoModal.subtitle")}</p>
    <ul style="display:flex;flex-direction:column;gap:8px;margin-bottom:20px;padding-inline-start:20px;color:var(--plum-text);">
      ${highlights.map(h => `<li>${h}</li>`).join("")}
    </ul>
    <a href="#/world" id="modal-go-btn" class="btn-primary">${t("videoModal.cta")}</a>
  `;
  modal.classList.remove("hidden");
  body.querySelector("#modal-go-btn").addEventListener("click", () => modal.classList.add("hidden"));
}

function renderCurrentRoute() {
  const route = getRoute();
  const main = document.querySelector("#main-content");
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.route === route);
  });
  routes[route](main, openVideoModal);
}

function initDecor() {
  const decor = document.querySelector("#floating-decor");
  if (!decor) return;
  for (let i = 0; i < 12; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDelay = `${Math.random() * 10}s`;
    p.style.animationDuration = `${10 + Math.random() * 8}s`;
    decor.appendChild(p);
  }
}

function initSearch() {
  const input = document.querySelector("#global-search");
  const resultsEl = document.querySelector("#search-results");
  if (!input || !resultsEl) return;

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      resultsEl.classList.add("hidden");
      return;
    }
    const items = [
      { route: "/games", label: t("cards.games.title") },
      { route: "/assistant", label: t("cards.assistant.title") },
      { route: "/world", label: t("cards.world.title") },
      { route: "/memories", label: t("cards.memories.title") },
      { route: "/surprises", label: t("cards.surprises.title") }
    ].filter(i => i.label.toLowerCase().includes(q));

    resultsEl.innerHTML = items.length
      ? items.map(i => `<a href="#${i.route}" class="search-result-item">${i.label}</a>`).join("")
      : `<div class="search-result-item">${t("nav.noResults")}</div>`;
    resultsEl.classList.remove("hidden");

    resultsEl.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        resultsEl.classList.add("hidden");
        input.value = "";
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setLang(getLang());
  document.querySelector(".brand-butterfly").innerHTML = icons.butterfly;
  updateStaticI18n();
  initDecor();
  initSearch();
  renderCurrentRoute();

  window.addEventListener("hashchange", renderCurrentRoute);

  document.querySelector("#lang-switcher").addEventListener("click", () => {
    setLang(getLang() === "en" ? "ar" : "en");
    updateStaticI18n();
    renderCurrentRoute();
  });

  const menuBtn = document.querySelector("#mobile-menu-btn");
  const navLinks = document.querySelector("#nav-links");
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

  document.querySelector("#close-video-modal").addEventListener("click", () => {
    document.querySelector("#video-modal").classList.add("hidden");
  });
});
