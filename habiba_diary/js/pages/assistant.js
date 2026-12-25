import { t, getLang } from "../i18n.js";

export function renderAssistant(container) {
  const messages = [{ role: "bot", text: t("assistant.welcomeMsg") }];

  container.innerHTML = `
    <div class="page-container">
      <div class="page-header glass-panel">
        <div>
          <h1 class="page-title">${t("assistant.title")}</h1>
          <p class="page-subtitle">${t("assistant.subtitle")}</p>
          <small style="color:var(--rose-deep);font-weight:600;">${t("assistant.statusLocal")}</small>
        </div>
        <a href="#/" class="btn-secondary">${t("common.backHome")}</a>
      </div>

      <div class="glass-panel chat-window">
        <div id="chat-messages" class="chat-messages"></div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          ${t("assistant.suggestions").map(s => `<button type="button" class="lang-btn suggestion-chip">${s}</button>`).join("")}
        </div>
        <form id="chat-form" class="chat-input-row">
          <input type="text" id="chat-input" class="text-input" placeholder="${t("assistant.placeholder")}" required />
          <button type="submit" class="btn-primary">${t("assistant.send")}</button>
        </form>
      </div>
    </div>
  `;

  const msgEl = container.querySelector("#chat-messages");
  const inputEl = container.querySelector("#chat-input");
  const formEl = container.querySelector("#chat-form");

  function renderMsgs() {
    msgEl.innerHTML = messages.map(m => `<div class="chat-bubble ${m.role}">${m.text}</div>`).join("");
    msgEl.scrollTop = msgEl.scrollHeight;
  }

  async function sendMessage(text) {
    messages.push({ role: "user", text });
    renderMsgs();
    inputEl.value = "";

    messages.push({ role: "bot", text: "..." });
    renderMsgs();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, lang: getLang() })
      });
      if (res.ok) {
        const data = await res.json();
        messages[messages.length - 1].text = data.reply;
      } else {
        throw new Error("API not configured");
      }
    } catch {
      const lang = getLang();
      messages[messages.length - 1].text = lang === "ar"
        ? `شكراً لرسالتكِ اللطيفة: «${text}». لتفعيل الردود الذكية المباشرة، يرجى إضافة GEMINI_API_KEY في إعدادات البيئة على Vercel أو Netlify.`
        : `Thank you for your lovely message: "${text}". To enable live AI responses, configure GEMINI_API_KEY in your Vercel or Netlify environment variables.`;
    }
    renderMsgs();
  }

  formEl.addEventListener("submit", e => {
    e.preventDefault();
    const val = inputEl.value.trim();
    if (val) sendMessage(val);
  });

  container.querySelectorAll(".suggestion-chip").forEach(chip => {
    chip.addEventListener("click", () => sendMessage(chip.textContent));
  });

  renderMsgs();
}
