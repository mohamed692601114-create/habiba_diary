import { t } from "../i18n.js";
import { icons } from "../icons.js";

export function renderHome(container, openVideoModal) {
  const cards = [
    { route: "/games", icon: icons.gamepad, title: t("cards.games.title"), desc: t("cards.games.desc") },
    { route: "/assistant", icon: icons.robot, title: t("cards.assistant.title"), desc: t("cards.assistant.desc") },
    { route: "/world", icon: icons.star, title: t("cards.world.title"), desc: t("cards.world.desc") },
    { route: "/memories", icon: icons.heart, title: t("cards.memories.title"), desc: t("cards.memories.desc") },
    { route: "/surprises", icon: icons.gift, title: t("cards.surprises.title"), desc: t("cards.surprises.desc") }
  ];

  container.innerHTML = `
    <section class="hero-section">
      <div class="hero-content">
        <div class="hero-welcome">
          <span>${t("hero.welcome")}</span>
          <span aria-hidden="true">♡</span>
        </div>

        <div class="hero-title-wrap">
          <span class="hero-crown" aria-hidden="true">${icons.crown}</span>
          <h1 class="hero-title">${t("hero.brand")}</h1>
          <span class="hero-butterfly" aria-hidden="true">${icons.butterfly}</span>
        </div>

        <p class="hero-subtitle">${t("hero.subtitle")}</p>
        <div class="hero-quote">${t("hero.quote")}</div>

        <div class="hero-cta-group">
          <a href="#/world" class="btn-primary">
            ${icons.rocket}
            <span>${t("hero.startBtn")}</span>
            <span aria-hidden="true">→</span>
          </a>
          <button type="button" id="watch-video-btn" class="btn-secondary">
            ${icons.play}
            <span>${t("hero.watchBtn")}</span>
          </button>
        </div>
      </div>

      <div class="feature-cards-grid">
        ${cards.map(c => `
          <a href="#${c.route}" class="feature-card">
            <div class="feature-card-icon">${c.icon}</div>
            <h2 class="feature-card-title">${c.title}</h2>
            <p class="feature-card-desc">${c.desc}</p>
            <span class="feature-card-arrow" aria-hidden="true">→</span>
          </a>
        `).join("")}
      </div>

      <footer class="hero-footer">
        <div class="social-links" aria-label="Social Media">
          <a href="#/world" class="social-btn" aria-label="Website">🌐</a>
          <a href="#/surprises" class="social-btn" aria-label="YouTube">▶</a>
          <a href="#/assistant" class="social-btn" aria-label="Twitter">✦</a>
          <a href="#/memories" class="social-btn" aria-label="Instagram">♡</a>
        </div>
        <div class="scroll-indicator">
          <span>♡</span>
          <span>↓ ${t("hero.scrollExplore")} ↓</span>
        </div>
        <div class="made-with">${t("hero.madeWith")}</div>
      </footer>
    </section>
  `;

  const watchBtn = container.querySelector("#watch-video-btn");
  if (watchBtn && openVideoModal) {
    watchBtn.addEventListener("click", openVideoModal);
  }
}
