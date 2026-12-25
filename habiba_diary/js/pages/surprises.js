import { t, getLang } from "../i18n.js";
import { icons } from "../icons.js";

const SURPRISE_MESSAGES = [
  // 1. حكمة حلوة / Sweet Wisdom
  {
    id: "w1", cat: "wisdom",
    ar: "مش كل حاجة اتأخرت تبقى راحت، ساعات الحلو بييجي في وقته الصح.",
    en: "Not everything that takes time is lost; sometimes the best things arrive right on time."
  },
  {
    id: "w2", cat: "wisdom",
    ar: "متقارنش بدايتك بنهاية مشوار حد تاني، كل واحد ليه توقيته وطريقه.",
    en: "Never compare your beginning to someone else's finish line; everyone has their own pace."
  },
  {
    id: "w3", cat: "wisdom",
    ar: "اللي بيزرع خير، حتى لو اتأخر، بيلاقي أثره في حياته أضعاف.",
    en: "Whatever kindness you plant, even if it takes time, always blooms back in your life."
  },
  {
    id: "w4", cat: "wisdom",
    ar: "مش لازم تبقى أحسن واحد في الدنيا، كفاية تبقى أحسن من نفسك امبارح.",
    en: "You don't have to be the best in the world—just be a little kinder and wiser than yesterday."
  },

  // 2. كلام يفرّح القلب / Heartwarming Words
  {
    id: "h1", cat: "heartwarming",
    ar: "خليك طيب، بس متنساش إنك تستاهل الطيبة دي لنفسك كمان.",
    en: "Stay gentle and kind, and never forget that you deserve that same kindness too."
  },
  {
    id: "h2", cat: "heartwarming",
    ar: "وجودك في حياة الناس اللي بتحبك فرق كبير أوي، حتى لو مش دايمًا بيقولولك.",
    en: "Your presence in the lives of those who love you means more than words can say."
  },
  {
    id: "h3", cat: "heartwarming",
    ar: "ضحكتك لوحدها كفيلة تغير مود اليوم كله، متبخلش بيها على نفسك.",
    en: "Your smile alone can brighten an entire day—don't hold it back from yourself."
  },
  {
    id: "h4", cat: "heartwarming",
    ar: "إنت تستاهل ناس تحبك على طبيعتك، من غير ما تضطر تتغير عشان ترضي حد.",
    en: "You deserve people who love you just as you are, without ever having to pretend."
  },

  // 3. رسائل تفاؤل / Optimism Notes
  {
    id: "o1", cat: "optimism",
    ar: "يومك الوحش مش معناه إن حياتك وحشة، بكرة أحلى بإذن الله.",
    en: "A hard day does not mean a hard life—brighter mornings are already on their way."
  },
  {
    id: "o2", cat: "optimism",
    ar: "افتكر دايمًا إنك عديت أيام كنت فاكر إنك مش هتعديها، وهتعدي دي كمان.",
    en: "Remember all the days you thought you wouldn't get through—you made it, and you will again."
  },
  {
    id: "o3", cat: "optimism",
    ar: "ادي لنفسك فرصة، إنت كمان تستاهل بداية جديدة وهادية.",
    en: "Give yourself another chance; you deserve a fresh, peaceful beginning too."
  },
  {
    id: "o4", cat: "optimism",
    ar: "بعد كل غيمة تقيلة، السما بتصفى وتنور تاني من جديد.",
    en: "After every heavy cloud, the sky always clears and shines again."
  },

  // 4. نصايح من القلب / Heartfelt Advice
  {
    id: "a1", cat: "advice",
    ar: "خد الدنيا واحدة واحدة، مفيش حاجة مستاهلة تخسر راحتك عشانها.",
    en: "Take life one gentle step at a time; nothing is worth losing your peace of mind."
  },
  {
    id: "a2", cat: "advice",
    ar: "لو تعبت، ارتاح شوية.. الراحة مش ضعف، الراحة هي اللي بتخليك تكمل.",
    en: "If you feel tired, rest for a while—resting isn't giving up, it's how you keep going."
  },
  {
    id: "a3", cat: "advice",
    ar: "احفظ طاقتك للناس والأحلام اللي بتكبرك وتفرحك، وسيبك من أي كلام يضايقك.",
    en: "Save your energy for the people and dreams that uplift you, and let go of the noise."
  },
  {
    id: "a4", cat: "advice",
    ar: "اتكلم مع نفسك بلطف، زي ما بتطبطب على أعز صاحب عندك.",
    en: "Speak to yourself with the same warmth and patience you offer your dearest friend."
  },

  // 5. كلام عن السعادة / About Happiness
  {
    id: "ha1", cat: "happiness",
    ar: "متستناش الدنيا تبقى مثالية عشان تفرح، افرح بالحاجات الصغيرة النهاردة.",
    en: "Don't wait for life to be perfect to be happy—enjoy the little moments today."
  },
  {
    id: "ha2", cat: "happiness",
    ar: "كوباية شاي دافية، أغنية حلوة، وشوية هدوء.. ساعات السعادة بتكون في البساطة دي.",
    en: "A warm cup of tea, a favorite song, and a quiet moment—sometimes joy is that simple."
  },
  {
    id: "ha3", cat: "happiness",
    ar: "السعادة مش محطة بنوصلها، السعادة هي الحاجات الحلوة اللي بنلاحظها وإحنا ماشيين.",
    en: "Happiness isn't a distant destination; it's the beauty we notice along the way."
  },
  {
    id: "ha4", cat: "happiness",
    ar: "اعمل حاجة النهاردة تفرح بيها نفسك، حتى لو كانت صغيرة أوي.",
    en: "Do one small thing today just to make yourself smile."
  },

  // 6. رسائل مفاجأة / Surprise Notes
  {
    id: "s1", cat: "surprise",
    ar: "مفاجأة! إنت النهاردة أحلى وأقوى مما تتخيل ✨",
    en: "Surprise! You are stronger, kinder, and more radiant than you realize today ✨"
  },
  {
    id: "s2", cat: "surprise",
    ar: "رسالة سريعة تفكرك إن في حاجة حلوة مستنياك قريب أوي ♡",
    en: "Just a little note to remind you that something wonderful is waiting for you soon ♡"
  },
  {
    id: "s3", cat: "surprise",
    ar: "لو كنت مستني إشارة عشان تبتسم وتبدأ يومك بطاقة حلوة.. فهي دي الإشارة 🌸",
    en: "If you were waiting for a sign to smile and start fresh—this is it 🌸"
  },
  {
    id: "s4", cat: "surprise",
    ar: "بعتنالك شوية ورد وفراشات مع الرسالة دي عشان يومك يبقى وردي زيك 🦋",
    en: "Sending you virtual roses and butterflies to make your day as bright as you are 🦋"
  }
];

const FAV_KEY = "habiba_surprise_favs_v1";

export function renderSurprises(container) {
  let activeCat = "all";
  let currentMsg = null;
  let favIds = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]"));

  const cats = t("surprises.categories");
  const catKeys = Object.keys(cats);

  container.innerHTML = `
    <div class="page-container">
      <div class="page-header glass-panel">
        <div>
          <h1 class="page-title">${t("surprises.title")}</h1>
          <p class="page-subtitle">${t("surprises.subtitle")}</p>
        </div>
        <a href="#/" class="btn-secondary">${t("common.backHome")}</a>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:20px;" id="cat-pills">
        <button type="button" class="nav-link active cat-pill" data-cat="all">${t("surprises.allCategories")}</button>
        ${catKeys.map(k => `<button type="button" class="nav-link cat-pill" data-cat="${k}">${cats[k]}</button>`).join("")}
      </div>

      <div class="section-card glass-panel" style="position:relative;text-align:center;max-width:680px;margin:0 auto 24px;padding:38px 28px;box-shadow:0 14px 40px rgba(236,72,153,0.22);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;opacity:0.85;">
          <span style="width:28px;height:28px;display:inline-flex;">${icons.butterfly}</span>
          <span id="msg-cat-badge" class="hidden" style="padding:4px 14px;border-radius:999px;background:var(--baby-pink);color:var(--rose-dark);font-size:0.82rem;font-weight:700;"></span>
          <span style="color:var(--rose-pink);font-size:1.3rem;">♡</span>
        </div>

        <div id="gift-box" style="font-size:3.6rem;margin:10px 0;transition:transform 0.35s ease;">🎁</div>

        <p id="gift-message" class="hidden" style="font-size:1.25rem;font-weight:600;line-height:1.7;color:var(--rose-dark);margin:14px 0 22px;padding:22px;border-radius:18px;background:rgba(255,255,255,0.88);border:1.5px solid var(--baby-pink);box-shadow:0 6px 20px rgba(236,72,153,0.12);"></p>

        <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;">
          <button type="button" id="open-gift-btn" class="btn-primary">${t("surprises.openBtn")}</button>
          <button type="button" id="copy-gift-btn" class="btn-secondary hidden">${t("surprises.copyBtn")}</button>
          <button type="button" id="fav-gift-btn" class="btn-secondary hidden">${t("surprises.favBtn")}</button>
        </div>
      </div>

      <div id="favs-section" class="section-card glass-panel ${favIds.size ? "" : "hidden"}" style="max-width:680px;margin:0 auto;">
        <h3 style="color:var(--rose-dark);margin-bottom:12px;">${t("surprises.favoritesTitle")}</h3>
        <div id="favs-list" style="display:flex;flex-direction:column;gap:10px;"></div>
      </div>
    </div>
  `;

  const boxEl = container.querySelector("#gift-box");
  const msgEl = container.querySelector("#gift-message");
  const badgeEl = container.querySelector("#msg-cat-badge");
  const openBtn = container.querySelector("#open-gift-btn");
  const copyBtn = container.querySelector("#copy-gift-btn");
  const favBtn = container.querySelector("#fav-gift-btn");
  const favsSection = container.querySelector("#favs-section");
  const favsList = container.querySelector("#favs-list");

  function getPool() {
    return activeCat === "all"
      ? SURPRISE_MESSAGES
      : SURPRISE_MESSAGES.filter(m => m.cat === activeCat);
  }

  function updateFavBtn() {
    if (!currentMsg) return;
    favBtn.textContent = favIds.has(currentMsg.id) ? t("surprises.favedBtn") : t("surprises.favBtn");
  }

  function renderFavs() {
    const lang = getLang();
    const saved = SURPRISE_MESSAGES.filter(m => favIds.has(m.id));
    favsSection.classList.toggle("hidden", saved.length === 0);
    favsList.innerHTML = saved.map(m => `
      <div style="padding:12px 16px;border-radius:14px;background:rgba(255,255,255,0.82);border:1px solid var(--baby-pink);display:flex;justify-content:space-between;align-items:center;gap:10px;">
        <span style="font-size:0.95rem;color:var(--plum-text);">${m[lang]}</span>
        <button type="button" class="lang-btn remove-fav" data-id="${m.id}" style="padding:4px 10px;flex-shrink:0;">✕</button>
      </div>
    `).join("");

    favsList.querySelectorAll(".remove-fav").forEach(btn => {
      btn.addEventListener("click", () => {
        favIds.delete(btn.dataset.id);
        localStorage.setItem(FAV_KEY, JSON.stringify([...favIds]));
        updateFavBtn();
        renderFavs();
      });
    });
  }

  function revealRandom() {
    const pool = getPool();
    const candidates = pool.length > 1 && currentMsg
      ? pool.filter(m => m.id !== currentMsg.id)
      : pool;
    currentMsg = candidates[Math.floor(Math.random() * candidates.length)];

    const lang = getLang();
    boxEl.style.transform = "scale(1.18) rotate(-6deg)";
    setTimeout(() => { boxEl.style.transform = "scale(1) rotate(0deg)"; }, 280);
    boxEl.textContent = "✨💖✨";

    badgeEl.textContent = t(`surprises.categories.${currentMsg.cat}`);
    badgeEl.classList.remove("hidden");
    msgEl.textContent = currentMsg[lang];
    msgEl.classList.remove("hidden");

    openBtn.textContent = t("surprises.anotherBtn");
    copyBtn.textContent = t("surprises.copyBtn");
    copyBtn.classList.remove("hidden");
    favBtn.classList.remove("hidden");
    updateFavBtn();
  }

  openBtn.addEventListener("click", revealRandom);

  copyBtn.addEventListener("click", async () => {
    if (!currentMsg) return;
    try {
      await navigator.clipboard.writeText(currentMsg[getLang()]);
      copyBtn.textContent = t("surprises.copiedBtn");
      setTimeout(() => { copyBtn.textContent = t("surprises.copyBtn"); }, 1500);
    } catch {
      copyBtn.textContent = t("surprises.copiedBtn");
    }
  });

  favBtn.addEventListener("click", () => {
    if (!currentMsg) return;
    if (favIds.has(currentMsg.id)) {
      favIds.delete(currentMsg.id);
    } else {
      favIds.add(currentMsg.id);
    }
    localStorage.setItem(FAV_KEY, JSON.stringify([...favIds]));
    updateFavBtn();
    renderFavs();
  });

  container.querySelectorAll(".cat-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      activeCat = pill.dataset.cat;
      container.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      revealRandom();
    });
  });

  renderFavs();
}
