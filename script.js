// ============================================================
// SIGNAL — shared behavior across all pages
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initFooterYear();
  initRegistrationForm();
  initContactForm();
  initFaqAccordions();
});

/* ---------------- Mobile nav ---------------- */
function initMobileNav() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------------- Footer year ---------------- */
function initFooterYear() {
  const el = document.querySelector("[data-year]");
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------------- Registration form (client-side only) ---------------- */
function initRegistrationForm() {
  const form = document.getElementById("registration-form");
  if (!form) return;

  const status = document.getElementById("registration-status");
  const ticketButtons = document.querySelectorAll("[data-ticket]");
  const ticketField = document.getElementById("ticket-tier");

  ticketButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tier = btn.getAttribute("data-ticket");
      if (ticketField) ticketField.value = tier;
      const formSection = document.getElementById("registration-form-section");
      if (formSection) formSection.scrollIntoView({ behavior: "smooth", block: "start" });
      highlightTierChoice(tier);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm(form)) return;

    const data = new FormData(form);
    const name = data.get("fullName");
    const tier = data.get("ticketTier") || "Standard Pass";

    status.textContent = `You're on the list, ${name.split(" ")[0]}. A confirmation for the ${tier} would normally be emailed to you — this demo has no backend, so nothing was actually sent.`;
    status.classList.add("visible", "success");
    form.reset();
    status.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

function highlightTierChoice(tier) {
  const label = document.getElementById("selected-tier-label");
  if (label) label.textContent = tier;
}

/* ---------------- Contact form (client-side only) ---------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("contact-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm(form)) return;

    const data = new FormData(form);
    status.textContent = `Thanks, ${data.get("name").split(" ")[0]}. Your message is queued — this is a static demo site with no backend, so nothing was actually sent.`;
    status.classList.add("visible", "success");
    form.reset();
  });
}

/* ---------------- Shared validation ---------------- */
function validateForm(form) {
  let valid = true;
  const fields = form.querySelectorAll("[required]");

  fields.forEach((field) => {
    const wrapper = field.closest(".field");
    const errorEl = wrapper ? wrapper.querySelector(".error-msg") : null;
    let message = "";

    if (!field.value.trim()) {
      message = "This field is required.";
    } else if (field.type === "email" && !isValidEmail(field.value)) {
      message = "Enter a valid email address.";
    }

    if (message) {
      valid = false;
      if (wrapper) wrapper.classList.add("has-error");
      if (errorEl) errorEl.textContent = message;
    } else {
      if (wrapper) wrapper.classList.remove("has-error");
      if (errorEl) errorEl.textContent = "";
    }
  });

  return valid;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/* ---------------- FAQ accordions (About / Registration) ---------------- */
function initFaqAccordions() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const question = item.querySelector(".faq-question");
    if (!question) return;
    question.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      question.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });
}
