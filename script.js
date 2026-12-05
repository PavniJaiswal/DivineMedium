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
    document.title = "DivineMedium | अंशु जैसवाल — समग्र स्वास्थ्य एवं प्राकृतिक उपचार";
  } else {
    document.title = "DivineMedium | Ansshu Jaiswal — Holistic Wellness & Natural Healing";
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

// DOM Initializer & Scroll Listeners
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Apply initial theme and language
  initTheme();
  setLanguage(currentLang);
  initNumerologyLab();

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
