/**
 * DivineMedium by Ansshu Jaiswal
 * Interactive Scripts, Language Switcher (EN / HI) & Theme Manager (Light / Dark)
 */

let currentLang = localStorage.getItem("divine_medium_lang") || "en";
let currentTheme = localStorage.getItem("divine_medium_theme") || 
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
let activeModalKey = null;

// ==========================================================================
// Theme Management (Light / Dark)
// ==========================================================================
function initTheme() {
  document.documentElement.setAttribute("data-theme", currentTheme);
}

function toggleTheme() {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);
  try {
    localStorage.setItem("divine_medium_theme", currentTheme);
  } catch (e) {
    console.error("Local storage error:", e);
  }
  if (typeof window.updateGyanIllustration === "function") window.updateGyanIllustration();
}

// ==========================================================================
// Language Management (English & Hindi)
// ==========================================================================
function setLanguage(lang) {
  if (lang !== "en" && lang !== "hi") return;
  currentLang = lang;
  document.documentElement.setAttribute("lang", lang);

  try {
    localStorage.setItem("divine_medium_lang", lang);
  } catch (e) {
    console.error("Local storage error:", e);
  }

  // Update document title & meta
  if (lang === "hi") {
    document.title = "DivineMedium | अंशु जैसवाल - समग्र स्वास्थ्य एवं प्राकृतिक उपचार";
  } else {
    document.title = "DivineMedium | Ansshu Jaiswal - Holistic Wellness & Natural Healing";
  }

  // Update Language Switcher UI buttons
  const enBtn = document.getElementById("lang-en-btn");
  const hiBtn = document.getElementById("lang-hi-btn");
  if (enBtn && hiBtn) {
    if (lang === "hi") {
      hiBtn.classList.add("active");
      enBtn.classList.remove("active");
    } else {
      enBtn.classList.add("active");
      hiBtn.classList.remove("active");
    }
  }

  // Translate all DOM elements with data-i18n
  const trans = translations[lang];
  if (!trans) return;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (trans[key]) {
      // Use innerHTML so keys with markup (like <strong> or <br/>) render properly
      el.innerHTML = trans[key];
    }
  });

  // Translate placeholders with data-i18n-placeholder
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (trans[key]) {
      el.setAttribute("placeholder", trans[key]);
    }
  });

  if (typeof window.refreshAllMudrasLibrary === "function") {
    window.refreshAllMudrasLibrary();
    const mudraModal = document.getElementById("mudra-detail-modal");
    if (mudraModal) {
      mudraModal.hidden = true;
      document.body.style.overflow = "";
    }
  }

  // If a modal is currently open, re-render it in the new language
  if (activeModalKey) {
    renderModalContent(activeModalKey);
  }
}

// ==========================================================================
// Interactive Modality Modal
// ==========================================================================
function renderModalContent(key) {
  const langPack = modalityDetailsI18n[currentLang] || modalityDetailsI18n["en"];
  const data = langPack[key];
  if (!data) return;

  const content = document.getElementById("modal-content-body");
  if (!content) return;

  const highlightsHTML = data.highlights
    .map(
      (h) => `
      <li>
        <span>✦</span>
        <div><strong>${h.label}:</strong> ${h.desc}</div>
      </li>
    `
    )
    .join("");

  content.innerHTML = `
    <div class="modal-header-tag">${data.tag}</div>
    <h2 class="modal-header-title">${data.title}</h2>
    <p class="modal-intro">${data.intro}</p>

    <h4 class="modal-section-h">${currentLang === "hi" ? "यह आपके स्वास्थ्य को कैसे बदलता है:" : "How It Transforms Your Health:"}</h4>
    <ul class="modal-list">
      ${highlightsHTML}
    </ul>

    <div class="modal-remedy-highlight">
      ${data.remedyTip}
    </div>

    <div class="modal-cta-row">
      <button class="btn btn-primary" onclick="selectModalityAndScroll('${data.ctaTopic}')">
        ${data.btnBook}
      </button>
      <button class="btn btn-outline" onclick="closeModalityModal()">
        ${data.btnExplore}
      </button>
    </div>
  `;
}

function openModalityModal(key) {
  activeModalKey = key;
  renderModalContent(key);

  const modal = document.getElementById("modality-modal");
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeModalityModal() {
  activeModalKey = null;
  const modal = document.getElementById("modality-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function selectModalityAndScroll(modalityName) {
  closeModalityModal();
  const selectElem = document.getElementById("modality-select");
  if (selectElem) {
    for (let i = 0; i < selectElem.options.length; i++) {
      if (selectElem.options[i].text.includes(modalityName) || selectElem.options[i].value.includes(modalityName)) {
        selectElem.selectedIndex = i;
        break;
      }
    }
  }
  const contactSection = document.getElementById("contact");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
  }
}

// ==========================================================================
// Consultation Form Handler & WhatsApp Integration
// ==========================================================================
const WHATSAPP_NUMBER = "919950156773";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildWhatsAppMessage({ id, name, email, phone, modalityLabel, notes }) {
  if (currentLang === "hi") {
    const notesText = notes || "उल्लेखित नहीं";
    return [
      "नमस्ते अंशु, मैं DivineMedium पर परामर्श बुक करना चाहता/चाहती हूँ।",
      "",
      "*परामर्श अनुरोध विवरण:*",
      `• *नाम:* ${name}`,
      `• *फ़ोन / व्हाट्सएप:* ${phone}`,
      `• *ईमेल:* ${email}`,
      `• *रुचि का क्षेत्र:* ${modalityLabel}`,
      `• *लक्ष्य / समस्या:* ${notesText}`,
      `• *संदर्भ आईडी:* ${id}`
    ].join("\n");
  }

  const notesText = notes || "Not specified";
  return [
    "Hello Ansshu Ji, I would like to book a consultation at DivineMedium.",
    "",
    "*Consultation Request Details:*",
    `• *Name:* ${name}`,
    `• *Phone / WhatsApp:* ${phone}`,
    `• *Email:* ${email}`,
    `• *Area of Interest:* ${modalityLabel}`,
    `• *Goals / Notes:* ${notesText}`,
    `• *Reference ID:* ${id}`
  ].join("\n");
}

function handleFormSubmit(event) {
  event.preventDefault();
  const name = document.getElementById("full-name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const selectElem = document.getElementById("modality-select");
  const modality = selectElem.value;
  const modalityLabel = selectElem.options[selectElem.selectedIndex]
    ? selectElem.options[selectElem.selectedIndex].text.trim()
    : modality;
  const notes = document.getElementById("health-notes").value.trim();
  const feedback = document.getElementById("form-feedback");

  if (!name || !email || !phone) {
    alert(currentLang === "hi" ? "कृपया सभी आवश्यक विवरण भरें।" : "Please complete all required fields.");
    return;
  }

  const inquiryId = "DM-" + Date.now();

  // Save consultation record locally
  const inquiry = {
    id: inquiryId,
    name,
    email,
    phone,
    modality,
    modalityLabel,
    notes,
    lang: currentLang,
    date: new Date().toISOString()
  };

  try {
    const inquiries = JSON.parse(localStorage.getItem("divine_medium_inquiries") || "[]");
    inquiries.push(inquiry);
    localStorage.setItem("divine_medium_inquiries", JSON.stringify(inquiries));
  } catch (e) {
    console.error("Local storage error:", e);
  }

  // Build consolidated WhatsApp message & open WhatsApp
  const consolidatedMessage = buildWhatsAppMessage({
    id: inquiryId,
    name,
    email,
    phone,
    modalityLabel,
    notes
  });
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(consolidatedMessage)}`;

  // Open WhatsApp immediately in response to form submission; fall back to same-tab redirect if popup blocked
  const popup = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  if (!popup || popup.closed || typeof popup.closed === "undefined") {
    window.location.href = whatsappUrl;
  }

  // Bilingual Confirmation & fallback WhatsApp button
  const safeName = escapeHtml(name);
  const safeModality = escapeHtml(modalityLabel);
  const safePreview = escapeHtml(consolidatedMessage);

  feedback.className = "form-feedback success";
  if (currentLang === "hi") {
    feedback.innerHTML = `
      <strong>धन्यवाद, ${safeName}! ✨</strong><br />
      <em>${safeModality}</em> हेतु आपका समेकित विवरण व्हाट्सएप पर भेजने के लिए तैयार है। यदि व्हाट्सएप स्वतः नहीं खुला है, तो नीचे दिए गए बटन पर क्लिक करें:
      <div class="feedback-actions">
        <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
          व्हाट्सएप पर संदेश खोलें
        </a>
      </div>
      <div class="feedback-preview">${safePreview}</div>
    `;
  } else {
    feedback.innerHTML = `
      <strong>Thank you, ${safeName}! ✨</strong><br />
      Your consolidated consultation message for <em>${safeModality}</em> is ready on WhatsApp. If WhatsApp didn't open automatically, click below:
      <div class="feedback-actions">
        <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
          Open Message in WhatsApp
        </a>
      </div>
      <div class="feedback-preview">${safePreview}</div>
    `;
  }
  feedback.style.display = "block";

  // Reset inputs
  document.getElementById("consultation-form").reset();
  feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// ==========================================================================
// Gated Numerology Lab (front-end demo gate)
function setNumerologyLabAccess(isSignedIn) {
  const authCard = document.getElementById("numerology-auth-card");
  const labContent = document.getElementById("numerology-lab-content");
  if (!authCard || !labContent) return;
  authCard.hidden = isSignedIn;
  labContent.hidden = !isSignedIn;
}

function initNumerologyLab() {
  const loginForm = document.getElementById("numerology-login-form");
  const logoutButton = document.getElementById("numerology-logout");
  const error = document.getElementById("numerology-login-error");
  if (!loginForm || !logoutButton) return;

  setNumerologyLabAccess(sessionStorage.getItem("divine_medium_numerology_access") === "true");
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("numerology-email").value.trim().toLowerCase();
    const password = document.getElementById("numerology-password").value;
    if (email !== "test@divinemedium.com" || password !== "DivineTest123!") {
      error.classList.add("visible");
      return;
    }
    sessionStorage.setItem("divine_medium_numerology_access", "true");
    error.classList.remove("visible");
    setNumerologyLabAccess(true);
  });
  logoutButton.addEventListener("click", () => {
    sessionStorage.removeItem("divine_medium_numerology_access");
    setNumerologyLabAccess(false);
  });
}

// ========================================================================
// Hast Mudra Therapy Course (separate front-end demo gate)
function setMudraCourseAccess(isSignedIn) {
  const authCard = document.getElementById("mudra-auth-card");
  if (authCard) authCard.hidden = !isSignedIn;
}

function initMudraCourse() {
  const loginForm = document.getElementById("mudra-login-form");
  const error = document.getElementById("mudra-login-error");
  const logoutButton = document.getElementById("mudra-logout");
  if (document.getElementById("mudra-course-material")) {
    if (sessionStorage.getItem("divine_medium_mudra_access") !== "true") {
      window.location.href = "../sign-in/";
      return;
    }
    if (logoutButton) logoutButton.addEventListener("click", () => {
      sessionStorage.removeItem("divine_medium_mudra_access");
      window.location.href = "../sign-in/";
    });
    return;
  }
  if (!loginForm || !error) return;
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("mudra-email").value.trim().toLowerCase();
    const password = document.getElementById("mudra-password").value;
    if (email !== "mudra@divinemedium.com" || password !== "MudraCourse123!") {
      error.classList.add("visible");
      return;
    }
    sessionStorage.setItem("divine_medium_mudra_access", "true");
    error.classList.remove("visible");
    window.location.href = "../course-material/";
  });
}

function initAllMudrasLibrary() {
  const grid = document.getElementById("mudra-library-grid");
  const search = document.getElementById("mudra-search");
  const category = document.getElementById("mudra-category");
  const count = document.getElementById("mudra-result-count");
  const empty = document.getElementById("mudra-empty-state");
  const clear = document.getElementById("mudra-clear-filters");
  if (!grid || !search || !category || !count || !empty || !clear) return;
  const modal = document.getElementById("mudra-detail-modal");
  const illustration = modal?.querySelector(".mudra-detail-visual img");
  let activeMudraName = "Gyan Mudra";
  const updateGyanIllustration = (mudraName = activeMudraName) => {
    if (illustration) {
      const slug = mudraName === "Adi Mudra" ? "adi" : mudraName === "Chinmaya Mudra" ? "chinmaya" : mudraName === "Chin Mudra" ? "chin" : "gyan";
      illustration.src = document.documentElement.getAttribute("data-theme") === "dark" ? `../../../assets/mudra-${slug}-dark.png` : `../../../assets/mudra-${slug}-light.png`;
    }
  };
  window.updateGyanIllustration = updateGyanIllustration;
  updateGyanIllustration();
  const localizeLibrary = () => {
    const hi = currentLang === "hi";
    const text = hi ? {search:"मुद्राएं खोजें", placeholder:"नाम, श्रेणी या उद्देश्य से खोजें…", category:"श्रेणी", all:"सभी श्रेणियां", clear:"फ़िल्टर हटाएं", empty:"आपकी खोज से कोई मुद्रा नहीं मिली।", focus:"एकाग्रता · जागरूकता", posture:"अंगूठे और तर्जनी के अगले भाग को हल्के से स्पर्श करें।", categoryName:"पंचतत्व"} : {search:"Search mudras", placeholder:"Search by name, category, or focus…", category:"Category", all:"All categories", clear:"Clear filters", empty:"No mudras match your search.", focus:"Focus · awareness", posture:"Thumb and index finger touch gently.", categoryName:"Panchatattva"};
    document.querySelector('label[for="mudra-search"]').textContent = text.search; document.getElementById("mudra-search").placeholder = text.placeholder; document.querySelector('label[for="mudra-category"]').textContent = text.category; document.querySelector('#mudra-category option[value="all"]').textContent = text.all; clear.textContent = text.clear; empty.textContent = text.empty;
    return text;
  };
  const mudras = [
    ["Gyan Mudra", "element", "Focus · awareness", "Thumb and index finger touch gently."],
    ["Chin Mudra", "meditation", "Introversion · steadiness", "Thumb and index touch; palms face down."],
    ["Chinmaya Mudra", "prana", "Inward energy awareness", "Thumb and index touch; other fingers fold."],
    ["Adi Mudra", "meditation", "Quiet · foundational practice", "Thumb folds into the palm; fingers cover it."],
  ];
  const render = () => {
    const query = search.value.trim().toLowerCase();
    const selected = category.value;
    const filtered = mudras.filter(([name, type, focus, posture]) => selected === "all" || type === selected).filter((item) => item.join(" ").toLowerCase().includes(query));
    count.textContent = `${filtered.length} mudra${filtered.length === 1 ? "" : "s"}`;
    empty.hidden = filtered.length > 0;
    const text = localizeLibrary();
    const localizedNames = { "Gyan Mudra": "ज्ञान मुद्रा", "Chin Mudra": "चिन् मुद्रा", "Chinmaya Mudra": "चिन्मय मुद्रा", "Adi Mudra": "आदि मुद्रा" };
    grid.innerHTML = filtered.map(([name, type], index) => `<button class="mudra-library-card" type="button" data-mudra-name="${name}"><div class="mudra-library-number">${String(index + 1).padStart(2, "0")}</div><span class="mudra-library-category">${text.categoryName}</span><h3>${currentLang === "hi" ? localizedNames[name] : name}</h3><p>${currentLang === "hi" ? ({"Chin Mudra":"अंतर्मुखता · स्थिरता", "Chinmaya Mudra":"भीतरी ऊर्जा-जागरूकता", "Adi Mudra":"शांति · आरंभिक अभ्यास", "Gyan Mudra":text.focus}[name]) : filtered[index][2]}</p><small>${currentLang === "hi" ? ({"Chin Mudra":"अंगूठा-तर्जनी जुड़ी; हथेलियां नीचे", "Chinmaya Mudra":"बाकी उंगलियां मुड़ी हुई", "Adi Mudra":"अंगूठा हथेली के भीतर", "Gyan Mudra":text.posture}[name]) : filtered[index][3]}</small></button>`).join("");
  };
  grid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-mudra-name]");
    if (!card || !modal) return;
    const hi = currentLang === "hi";
    const names = { "Gyan Mudra": hi ? "ज्ञान मुद्रा / Knowledge Mudra" : "Gyan Mudra / Knowledge Mudra", "Chin Mudra": hi ? "चिन् मुद्रा / Chin Mudra" : "Chin Mudra", "Chinmaya Mudra": hi ? "चिन्मय मुद्रा / Chinmaya Mudra" : "Chinmaya Mudra", "Adi Mudra": hi ? "आदि मुद्रा / Adi Mudra" : "Adi Mudra" };
    const summaries = { "Gyan Mudra": hi ? "अंगूठे और तर्जनी को हल्के से मिलाएं और हथेलियां ऊपर रखें।" : "Touch the thumb and index fingertips and rest palms upward.", "Chin Mudra": hi ? "अंगूठे-तर्जनी को जोड़ें, बाकी उंगलियां सीधी रखें और हथेलियां नीचे रखें।" : "Join thumb and index, extend the other fingers, and rest palms downward.", "Chinmaya Mudra": hi ? "अंगूठे-तर्जनी को जोड़कर बाकी उंगलियों को सहज मोड़ें।" : "Join thumb and index, then fold the other fingers into a relaxed fist.", "Adi Mudra": hi ? "अंगूठे को हथेली में मोड़कर बाकी उंगलियों से ढकें।" : "Fold the thumb into the palm and gently cover it with the other fingers." };
    const dialog = modal.querySelector(".mudra-detail-dialog");
    activeMudraName = card.dataset.mudraName;
    dialog.querySelector("h2").textContent = names[activeMudraName];
    updateGyanIllustration(activeMudraName);
    dialog.querySelector("p").textContent = summaries[card.dataset.mudraName];
    modal.hidden = false; document.body.style.overflow = "hidden";
  });
  window.refreshAllMudrasLibrary = render;
  modal?.querySelectorAll("[data-mudra-close]").forEach((button) => button.addEventListener("click", () => { modal.hidden = true; document.body.style.overflow = ""; }));
  localizeLibrary();
  search.addEventListener("input", render);
  category.addEventListener("change", render);
  clear.addEventListener("click", () => { search.value = ""; category.value = "all"; render(); search.focus(); });
  render();
}

function initRootNumberCalculator() {
  const form = document.getElementById("root-number-form");
  const input = document.getElementById("root-birth-day");
  const result = document.getElementById("root-number-result");
  const value = document.getElementById("root-number-value");
  const error = document.getElementById("root-number-error");
  if (!form || !input || !result || !value || !error) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const day = Number(input.value);
    if (!Number.isInteger(day) || day < 1 || day > 31) {
      error.classList.add("visible");
      result.classList.remove("visible");
      return;
    }
    let root = day;
    while (root > 9) root = String(root).split("").reduce((sum, digit) => sum + Number(digit), 0);
    value.textContent = root;
    error.classList.remove("visible");
    result.classList.add("visible");
  });
}

function initLifePathCalculator() {
  const form = document.getElementById("life-path-form");
  const input = document.getElementById("life-path-birth-date");
  const result = document.getElementById("life-path-result");
  const value = document.getElementById("life-path-value");
  const error = document.getElementById("life-path-error");
  if (!form || !input || !result || !value || !error) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const digits = input.value.replace(/\D/g, "");
    if (digits.length !== 8) {
      error.classList.add("visible");
      result.classList.remove("visible");
      return;
    }
    const sum = digits.split("").reduce((total, digit) => total + Number(digit), 0);
    let reduced = sum;
    while (reduced > 9) reduced = String(reduced).split("").reduce((total, digit) => total + Number(digit), 0);
    value.textContent = sum > 9 ? `${sum}/${reduced}` : String(reduced);
    error.classList.remove("visible");
    result.classList.add("visible");
  });
}

function initKuaCalculator() {
  const form = document.getElementById("kua-form");
  const input = document.getElementById("kua-birth-date");
  const gender = document.getElementById("kua-gender");
  const result = document.getElementById("kua-result");
  const value = document.getElementById("kua-value");
  const error = document.getElementById("kua-error");
  if (!form || !input || !gender || !result || !value || !error) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const parts = input.value.split("-").map(Number);
    const [year, month, day] = parts;
    if (!year || !month || !day || !gender.value) {
      error.classList.add("visible");
      result.classList.remove("visible");
      return;
    }
    const adjustedYear = month < 2 || (month === 2 && day < 4) ? year - 1 : year;
    const yearSum = String(adjustedYear).split("").reduce((total, digit) => total + Number(digit), 0);
    let reducedYear = yearSum;
    while (reducedYear > 9) reducedYear = String(reducedYear).split("").reduce((total, digit) => total + Number(digit), 0);
    let kua = gender.value === "male" ? 11 - reducedYear : reducedYear + 4;
    while (kua > 9) kua = String(kua).split("").reduce((total, digit) => total + Number(digit), 0);
    if (kua === 5) kua = gender.value === "male" ? 2 : 8;
    value.textContent = kua;
    error.classList.remove("visible");
    result.classList.add("visible");
  });
}

function initUnifiedNumerologyCalculator() {
  const form = document.getElementById("unified-numerology-form");
  const input = document.getElementById("unified-birth-date");
  const gender = document.getElementById("unified-gender");
  const results = document.getElementById("unified-results");
  const error = document.getElementById("unified-calculator-error");
  const insight = document.getElementById("root-insight");
  const lifePathInsight = document.getElementById("life-path-insight");
  if (!form || !input || !gender || !results || !error || !insight || !lifePathInsight) return;

  const rootQualities = {
    0: { title: "The open field", dates: "Born on the 10th, 20th, or 30th", strengths: ["Infinite", "Open-minded", "Full of potential", "Welcomes new beginnings"], growth: ["Can feel limitless", "May struggle with direction", "Needs grounding"] },
    1: { title: "The initiator", dates: "", strengths: ["Confident", "Independent", "Natural leader"], growth: ["Ego-centric", "Controlling"] },
    2: { title: "The nurturer", dates: "Born on the 2nd, 11th, 20th, or 29th", strengths: ["Emotional", "Sensitive", "Supportive"], growth: ["Mood swings", "Dependent"] },
    3: { title: "The storyteller", dates: "Born on the 3rd, 12th, 21st, or 30th", strengths: ["Expressive", "Optimistic", "Social and fun"], growth: ["Gossipy", "Superficial"] },
    4: { title: "The builder", dates: "Born on the 4th, 13th, 22nd, or 31st", strengths: ["Practical", "Dependable", "Disciplined"], growth: ["Intolerant", "Stubborn"] },
    5: { title: "The explorer", dates: "", strengths: ["Enthusiastic", "Versatile", "Adaptable"], growth: ["Unpredictable", "Unreliable"] },
    6: { title: "The caregiver", dates: "Born on the 6th, 15th, or 24th", strengths: ["Caring", "Responsible", "Helpful"], growth: ["Possessive", "Jealous"] },
    7: { title: "The seeker", dates: "Born on the 7th, 16th, or 25th", strengths: ["Analytical", "Calm", "Intuitive"], growth: ["Suspicious", "Withdrawn"] },
    8: { title: "The achiever", dates: "Born on the 8th, 17th, or 26th", strengths: ["Realistic", "Hardworking", "Ambitious"], growth: ["Dominating", "Materialistic"] },
    9: { title: "The humanitarian", dates: "Born on the 9th, 18th, or 27th", strengths: ["Energetic", "Passionate", "Generous"], growth: ["Aggressive", "Revengeful"] }
  };

  const renderList = (element, items) => { element.innerHTML = items.map((item) => `<li>${item}</li>`).join(""); };
  const lifePathQualities = {
    1: { planet: "Sun · Number 1", day: "Sunday", qualities: "Soul energy, confidence, consistency, power, self-growth and development", signifies: "Self, masculinity, the future, the soul, momentary anger, gold and the East." },
    2: { planet: "Moon · Number 2", day: "Monday", qualities: "Peace of mind, connection, the public, nurturing and the mother", signifies: "Mind, reflection, femininity, night, emotions, silver and the North-East." },
    3: { planet: "Jupiter · Number 3", day: "Thursday", qualities: "Knowledge, expansion, children, education, spirituality, teachers and optimism", signifies: "The spiritual teacher, guide, truth, religion and philosophy." },
    4: { planet: "Rahu · Number 4", day: "Saturday", qualities: "Obsession, attachment, distorted perception, psychic ability and extremes", signifies: "Fame, foreign lands, fulfilment of worldly desires, status, power and worldly success." },
    5: { planet: "Mercury · Number 5", day: "Wednesday", qualities: "Speech, communication, skills, intellect, dexterity, curiosity and playfulness", signifies: "Intelligence, wisdom, education, speech, writing and communication." },
    6: { planet: "Venus · Number 6", day: "Friday", qualities: "Pleasure, love, sensual desire, happiness, service, devotion and vitality", signifies: "The feminine spirit, beauty, grace, charm, refinement, luxury, wealth and charisma." },
    7: { planet: "Ketu · Number 7", day: "Tuesday", qualities: "Dissatisfaction, detachment, solitude, intense scrutiny and liberation", signifies: "Loss, perception, wisdom, self-doubt, negation, fantasies, confusion and illusions." },
    8: { planet: "Saturn · Number 8", day: "Saturday", qualities: "Ambition, responsibility, perseverance, hard work, stress and isolation", signifies: "Discipline, order, structure, dependability, stability, separation, solitude and limitation." },
    9: { planet: "Mars · Number 9", day: "Tuesday", qualities: "Physical strength, focus, opinions, aggression, logic, discipline and determination", signifies: "Energy, action, passion, courage, strength, motivation, anger, boldness, injury, war, red and the South." }
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const parts = input.value.split("-").map(Number);
    const [year, month, day] = parts;
    if (!year || !month || !day || !gender.value) {
      error.classList.add("visible");
      results.hidden = true;
      return;
    }

    let root = day;
    while (root > 9) root = String(root).split("").reduce((sum, digit) => sum + Number(digit), 0);

    const dateDigits = input.value.replace(/\D/g, "");
    const lifePathSum = dateDigits.split("").reduce((sum, digit) => sum + Number(digit), 0);
    let lifePathReduced = lifePathSum;
    while (lifePathReduced > 9) lifePathReduced = String(lifePathReduced).split("").reduce((sum, digit) => sum + Number(digit), 0);

    const adjustedYear = month < 2 || (month === 2 && day < 4) ? year - 1 : year;
    const yearSum = String(adjustedYear).split("").reduce((sum, digit) => sum + Number(digit), 0);
    let reducedYear = yearSum;
    while (reducedYear > 9) reducedYear = String(reducedYear).split("").reduce((sum, digit) => sum + Number(digit), 0);
    let kua = gender.value === "male" ? 11 - reducedYear : reducedYear + 4;
    while (kua > 9) kua = String(kua).split("").reduce((sum, digit) => sum + Number(digit), 0);
    if (kua === 5) kua = gender.value === "male" ? 2 : 8;

    document.getElementById("unified-root-value").textContent = root;
    document.getElementById("unified-life-path-value").textContent = lifePathSum > 9 ? `${lifePathSum}/${lifePathReduced}` : lifePathReduced;
    document.getElementById("unified-kua-value").textContent = kua;
    const insightNumber = [10, 20, 30].includes(day) ? 0 : root;
    const insightData = rootQualities[insightNumber];
    document.getElementById("root-insight-title").textContent = insightData.title;
    document.getElementById("root-insight-number").textContent = insightNumber;
    document.getElementById("root-insight-dates").textContent = insightData.dates;
    renderList(document.getElementById("root-insight-strengths"), insightData.strengths);
    renderList(document.getElementById("root-insight-growth"), insightData.growth);
    insight.hidden = false;
    const lifePathData = lifePathQualities[lifePathReduced];
    document.getElementById("life-path-insight-title").textContent = lifePathData.planet;
    document.getElementById("life-path-insight-number").textContent = lifePathReduced;
    document.getElementById("life-path-insight-day").textContent = `Associated day: ${lifePathData.day}`;
    document.getElementById("life-path-insight-signifies").textContent = `Signifies: ${lifePathData.signifies}`;
    document.getElementById("life-path-insight-qualities").innerHTML = `<strong>Key themes</strong><span>${lifePathData.qualities}</span>`;
    lifePathInsight.hidden = false;
    error.classList.remove("visible");
    results.hidden = false;
  });
}

function initNameNumberCalculator() {
  const form = document.getElementById("name-number-form");
  const input = document.getElementById("name-number-input");
  const result = document.getElementById("name-number-result");
  const value = document.getElementById("name-number-value");
  const breakdown = document.getElementById("name-number-breakdown");
  const error = document.getElementById("name-number-error");
  if (!form || !input || !result || !value || !breakdown || !error) return;

  const chaldeanValues = { A: 1, B: 2, C: 3, D: 4, E: 5, U: 6, O: 7, F: 8, I: 1, K: 2, G: 3, M: 4, H: 5, V: 6, Z: 7, P: 8, J: 1, R: 2, L: 3, T: 4, N: 5, W: 6, Q: 1, S: 3, X: 5, Y: 1 };
  const reduceNumber = (number) => {
    let reduced = number;
    while (reduced > 9) reduced = String(reduced).split("").reduce((sum, digit) => sum + Number(digit), 0);
    return reduced;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const letters = input.value.toUpperCase().replace(/[^A-Z]/g, "").split("");
    if (!letters.length) {
      error.classList.add("visible");
      result.hidden = true;
      return;
    }
    const total = letters.reduce((sum, letter) => sum + (chaldeanValues[letter] || 0), 0);
    const reduced = reduceNumber(total);
    value.textContent = reduced;
    breakdown.textContent = `${input.value.trim()} → ${total}/${reduced}`;
    error.classList.remove("visible");
    result.hidden = false;
  });
}

function initLoShuCalculator() {
  const form = document.getElementById("loshu-calculator-form");
  const dateInput = document.getElementById("loshu-birth-date");
  const genderInput = document.getElementById("loshu-gender");
  const results = document.getElementById("loshu-results");
  const error = document.getElementById("loshu-error");
  const remediesList = document.getElementById("loshu-remedies-list");
  const remediesSummary = document.getElementById("loshu-remedies-summary");
  if (!form || !dateInput || !genderInput || !results || !error || !remediesList || !remediesSummary) return;

  const reduceNumber = (number) => {
    let value = number;
    while (value > 9) value = String(value).split("").reduce((sum, digit) => sum + Number(digit), 0);
    return value;
  };

  const getKua = (year, month, day, gender) => {
    const adjustedYear = month < 2 || (month === 2 && day < 4) ? year - 1 : year;
    const yearSum = String(adjustedYear).split("").reduce((sum, digit) => sum + Number(digit), 0);
    const reducedYear = reduceNumber(yearSum);
    let kua = gender === "male" ? 11 - reducedYear : reducedYear + 4;
    kua = reduceNumber(kua);
    return kua === 5 ? (gender === "male" ? 2 : 8) : kua;
  };

  const renderGrid = (targetId, counts) => {
    const target = document.getElementById(targetId);
    const order = [4, 9, 2, 3, 5, 7, 8, 1, 6];
    target.innerHTML = order.map((digit) => `<div class="loshu-cell">${counts[digit] ? String(digit).repeat(counts[digit]) : ""}</div>`).join("");
  };

  const remedies = {
    1: { element: "Water", className: "water", action: "Drink water and offer water to the Sun." },
    2: { element: "Earth", className: "earth", action: "Wear a clear quartz crystal bracelet or necklace." },
    3: { element: "Wood", className: "wood", action: "Wear or use wooden items such as pens, bracelets or furniture." },
    4: { element: "Wood", className: "wood", action: "Wear or use wooden items such as pens, bracelets or furniture." },
    5: { element: "Earth", className: "earth", action: "Wear a clear quartz crystal bracelet or necklace." },
    6: { element: "Metal", className: "metal", action: "Wear a mixed-metal strap watch." },
    7: { element: "Metal", className: "metal", action: "Wear a mixed-metal strap watch." },
    8: { element: "Earth", className: "earth", action: "Wear a clear quartz crystal bracelet or necklace." },
    9: { element: "Fire", className: "fire", action: "Wear a red thread." }
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const parts = dateInput.value.split("-").map(Number);
    const [year, month, day] = parts;
    if (!year || !month || !day || !genderInput.value) {
      error.classList.add("visible");
      results.hidden = true;
      return;
    }
    const dateDigits = dateInput.value.replace(/\D/g, "").split("").map(Number).filter(Boolean);
    const baseCounts = Object.fromEntries(Array.from({ length: 10 }, (_, digit) => [digit, 0]));
    dateDigits.forEach((digit) => { baseCounts[digit] += 1; });
    const level2 = { ...baseCounts };
    const root = reduceNumber(day);
    const lifeSum = dateDigits.reduce((sum, digit) => sum + digit, 0);
    const lifePath = reduceNumber(lifeSum);
    if (![1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30].includes(day)) level2[root] += 1;
    level2[lifePath] += 1;
    const level3 = { ...level2 };
    level3[getKua(year, month, day, genderInput.value)] += 1;
    renderGrid("loshu-grid-level-1", baseCounts);
    renderGrid("loshu-grid-level-2", level2);
    renderGrid("loshu-grid-level-3", level3);
    const missingNumbers = Object.keys(remedies).map(Number).filter((number) => !level3[number]);
    remediesSummary.textContent = missingNumbers.length
      ? `Your Level 3 Lo Shu grid is missing ${missingNumbers.length} number${missingNumbers.length === 1 ? "" : "s"}. Consider these supportive practices:`
      : "Your Level 3 Lo Shu grid contains all numbers from 1 to 9; no missing-number remedies are shown.";
    const groupedRemedies = missingNumbers.reduce((groups, number) => {
      const remedy = remedies[number];
      const key = `${remedy.element}-${remedy.action}`;
      if (!groups[key]) groups[key] = { ...remedy, numbers: [] };
      groups[key].numbers.push(number);
      return groups;
    }, {});
    remediesList.style.setProperty("--remedy-columns", Object.keys(groupedRemedies).length);
    remediesList.innerHTML = Object.values(groupedRemedies).map((remedy) => {
      const numberLabel = remedy.numbers.length > 1
        ? `Numbers ${remedy.numbers.join(", ")}`
        : `Number ${remedy.numbers[0]}`;
      return `<article><span class="remedy-element ${remedy.className}">${remedy.element}</span><h3>${numberLabel}</h3><p>${remedy.action}</p></article>`;
    }).join("");
    document.getElementById("loshu-generated-remedies").hidden = !missingNumbers.length;
    error.classList.remove("visible");
    results.hidden = false;
  });
}

// Shared header loader keeps every page on the same navigation component.
async function loadSharedHeader() {
  const target = document.getElementById("shared-header") || document.querySelector(".site-header");
  if (!target) return;

  // Pages can be nested at different depths; each page may override this path.
  const headerPath = document.body.dataset.headerPath || "../components/header.html";

  try {
    const response = await fetch(headerPath);
    if (!response.ok) throw new Error(`Header request failed: ${response.status}`);
    const headerMarkup = await response.text();
    target.outerHTML = headerMarkup.trim();

    // The shared component uses one-level-relative URLs. Rewrite them for
    // deeper pages such as /mudra-therapy/sign-in/ and /course-material/.
    const relativeRoot = (headerPath.match(/^(?:\.\.\/)+/) || ["../"])[0];
    const loadedHeader = document.querySelector(".site-header");
    if (loadedHeader && relativeRoot !== "../") {
      loadedHeader.querySelectorAll("a[href^='../'], img[src^='../']").forEach((element) => {
        const attribute = element.hasAttribute("href") ? "href" : "src";
        element.setAttribute(attribute, element.getAttribute(attribute).replace(/^\.\.\//, relativeRoot));
      });
    }
  } catch (error) {
    console.error("Unable to load shared header:", error);
  }
}

// DOM Initializer & Scroll Listeners
// ==========================================================================
document.addEventListener("DOMContentLoaded", async () => {
  await loadSharedHeader();

  // Apply initial theme and language
  initTheme();
  setLanguage(currentLang);
  initNumerologyLab();
  initMudraCourse();
  initAllMudrasLibrary();
  initRootNumberCalculator();
  initLifePathCalculator();
  initKuaCalculator();
  initUnifiedNumerologyCalculator();
  initNameNumberCalculator();
  initLoShuCalculator();

  const header = document.getElementById("header");
  const navMenu = document.getElementById("nav-menu");
  const mobileToggle = document.getElementById("mobile-toggle");
  const navLinks = document.querySelectorAll(".nav-link");

  // Mobile Menu Toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });

    document.addEventListener("click", (event) => {
      if (!navMenu.contains(event.target) && !mobileToggle.contains(event.target)) {
        navMenu.classList.remove("active");
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
      });
    });
  }

  // Header scroll state & active nav link
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    const sections = document.querySelectorAll("section[id]");
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  // Modal Backdrop Click & Escape Key
  const modalOverlay = document.getElementById("modality-modal");
  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        closeModalityModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModalityModal();
    }
  });
});
