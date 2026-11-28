/* ==========================================================================
   Coven Streetwear — Contact Us Page Logic (Pure Vanilla JavaScript)
   ========================================================================== */

const COVEN_EMAIL = "i263059@isb.nu.edu.pk";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${COVEN_EMAIL}`;
const COVEN_WHATSAPP_NUMBER = "923302241213";
const CONTACT_DRAFT_KEY = "coven_contact_draft";

const CALL_DIRECTORY = [
  { label: "All Time Available (24 / 7)", numbers: ["03302241213"] },
  { label: "9:00 AM – 6:00 PM Available", numbers: ["03329187475", "03359993205"] },
  { label: "Join Us", numbers: ["03709189791"] },
];

const SIZE_GUIDES = {
  clothes: {
    note: "Coven garments are cut in a relaxed heavyweight streetwear fit. Measurements are garment dimensions.",
    headers: {
      in: ["Size", "Chest (in)", "Length (in)", "Shoulder (in)"],
      cm: ["Size", "Chest (cm)", "Length (cm)", "Shoulder (cm)"],
    },
    rows: [
      { size: "S", chestIn: 42, lengthIn: 27, shoulderIn: 20.5 },
      { size: "M", chestIn: 44, lengthIn: 28, shoulderIn: 21.5 },
      { size: "L", chestIn: 47, lengthIn: 29.5, shoulderIn: 22.5 },
      { size: "XL", chestIn: 50, lengthIn: 30.5, shoulderIn: 23.5 },
      { size: "XXL", chestIn: 53, lengthIn: 31.5, shoulderIn: 24.5 },
    ],
  },
  shoes: {
    note: "Measure heel to longest toe while standing. If between sizes, choose the larger size.",
    headers: {
      in: ["EU", "UK", "US", "Foot Length (in)"],
      cm: ["EU", "UK", "US", "Foot Length (cm)"],
    },
    rows: [
      { eu: "38", uk: "5", us: "6", footCm: 24.0 },
      { eu: "39", uk: "6", us: "7", footCm: 24.7 },
      { eu: "40", uk: "6.5", us: "7.5", footCm: 25.4 },
      { eu: "41", uk: "7.5", us: "8.5", footCm: 26.0 },
      { eu: "42", uk: "8", us: "9", footCm: 26.7 },
      { eu: "43", uk: "9", us: "10", footCm: 27.3 },
      { eu: "44", uk: "9.5", us: "10.5", footCm: 28.0 },
      { eu: "45", uk: "10.5", us: "11.5", footCm: 28.7 },
    ],
  },
};

let activeSizeCategory = "clothes";
let activeUnit = "in";

document.addEventListener("DOMContentLoaded", () => {
  renderCallDirectory();
  initContactForm();
  initModals();
  initReturnFlow();
  initSizeGuide();
});

/* ── Render Call Directory ───────────────────────────────────────────────── */
function renderCallDirectory() {
  const container = document.getElementById("callListContainer");
  if (!container) return;
  container.innerHTML = "";

  CALL_DIRECTORY.forEach((group) => {
    const item = document.createElement("div");
    item.className = "call-item";

    const label = document.createElement("span");
    label.className = "call-label";
    label.textContent = group.label;

    const numbersRow = document.createElement("div");
    numbersRow.className = "call-numbers";

    group.numbers.forEach((num) => {
      const link = document.createElement("a");
      link.className = "call-link";
      link.href = `tel:${num}`;
      link.textContent = num;
      numbersRow.appendChild(link);
    });

    item.appendChild(label);
    item.appendChild(numbersRow);
    container.appendChild(item);
  });
}

/* ════════════════════════════════════════════════════════════════════════
   GET IN TOUCH FORM → sends details to WhatsApp (03302241213)
   ════════════════════════════════════════════════════════════════════════ */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("emailAddress");
  const phoneInput = document.getElementById("phoneNumber");
  const messageInput = document.getElementById("userMessage");
  const clearBtn = document.getElementById("clearAllBtn");
  const statusBox = document.getElementById("contactFormStatus");

  if (!form || !nameInput || !emailInput || !phoneInput || !messageInput || !clearBtn) return;

  restoreContactDraft({ nameInput, emailInput, phoneInput, messageInput });

  [nameInput, emailInput, phoneInput, messageInput].forEach((field) => {
    field.addEventListener("input", () => {
      clearFieldError(field);
      saveContactDraft({ nameInput, emailInput, phoneInput, messageInput });
    });
  });

  clearBtn.addEventListener("click", () => {
    form.reset();
    [nameInput, emailInput, phoneInput, messageInput].forEach(clearFieldError);
    localStorage.removeItem(CONTACT_DRAFT_KEY);
    hideStatus(statusBox);
    nameInput.focus();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const message = messageInput.value.trim();

    let ok = true;
    if (name.length < 2) {
      setFieldError(nameInput, "fullNameError", "Please enter your full name (at least 2 characters).");
      ok = false;
    }
    if (!isValidEmail(email)) {
      setFieldError(emailInput, "emailAddressError", "Please enter a valid email address.");
      ok = false;
    }
    if (!isValidPhone(phone)) {
      setFieldError(phoneInput, "phoneNumberError", "Please enter a valid phone number (7–15 digits).");
      ok = false;
    }
    if (message.length < 5) {
      setFieldError(messageInput, "userMessageError", "Please write a message (at least 5 characters).");
      ok = false;
    }
    if (!ok) return;

    const waText = [
      "New Coven Customer Inquiry",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const waUrl = `https://wa.me/${COVEN_WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    form.reset();
    localStorage.removeItem(CONTACT_DRAFT_KEY);
    showStatus(statusBox, "Opening WhatsApp (03302241213) — your details are pre-filled and ready to send.", false);
  });
}

function saveContactDraft({ nameInput, emailInput, phoneInput, messageInput }) {
  try {
    localStorage.setItem(
      CONTACT_DRAFT_KEY,
      JSON.stringify({
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        message: messageInput.value,
      })
    );
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

function restoreContactDraft({ nameInput, emailInput, phoneInput, messageInput }) {
  try {
    const raw = localStorage.getItem(CONTACT_DRAFT_KEY);
    if (!raw) return;
    const draft = JSON.parse(raw);
    if (draft.name) nameInput.value = draft.name;
    if (draft.email) emailInput.value = draft.email;
    if (draft.phone) phoneInput.value = draft.phone;
    if (draft.message) messageInput.value = draft.message;
  } catch {
    // Ignore malformed saved draft
  }
}

/* ════════════════════════════════════════════════════════════════════════
   MODALS
   ════════════════════════════════════════════════════════════════════════ */
function initModals() {
  document.getElementById("openReturnModalBtn")?.addEventListener("click", () => openModal("returnModal"));
  document.getElementById("openSizeGuideBtn")?.addEventListener("click", () => openModal("sizeGuideModal"));

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
  });

  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) closeModal(overlay.id);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".modal-overlay:not([hidden])").forEach((modal) => closeModal(modal.id));
  });
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (id === "returnModal") resetReturnModalView();
  el.removeAttribute("hidden");
  document.body.style.overflow = "hidden";
  el.querySelector(".modal-close-btn")?.focus();
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.setAttribute("hidden", "");
  document.body.style.overflow = "";
}

/* ════════════════════════════════════════════════════════════════════════
   RETURN POLICY FLOW → Policy → Form → Completion Stage (Success or Direct Mail)
   ════════════════════════════════════════════════════════════════════════ */
function initReturnFlow() {
  const policyView = document.getElementById("returnPolicyView");
  const formView = document.getElementById("returnFormView");
  const completionView = document.getElementById("returnCompletionView");
  const modalTitle = document.getElementById("returnModalTitle");
  const showFormBtn = document.getElementById("showReturnFormBtn");
  const backBtn = document.getElementById("backToPolicyBtn");
  const returnForm = document.getElementById("returnApplyForm");
  const dateInput = document.getElementById("deliveryDate");
  const reasonInput = document.getElementById("returnReason");
  const emailInput = document.getElementById("returnEmail");
  const sendBtn = document.getElementById("sendToCovenBtn");

  const doneBtn = document.getElementById("returnDoneBtn");
  const retryBtn = document.getElementById("retryReturnFormBtn");
  const closeErrorBtn = document.getElementById("closeReturnErrorBtn");
  const copyEmailBtn = document.getElementById("copyReturnEmailBtn");

  if (!returnForm) return;

  if (dateInput) dateInput.setAttribute("max", getTodayISO());

  showFormBtn?.addEventListener("click", () => {
    policyView?.setAttribute("hidden", "");
    completionView?.setAttribute("hidden", "");
    formView?.removeAttribute("hidden");
    if (modalTitle) modalTitle.textContent = "Apply for Return";
    dateInput?.focus();
  });

  backBtn?.addEventListener("click", resetReturnModalView);
  doneBtn?.addEventListener("click", () => closeModal("returnModal"));
  closeErrorBtn?.addEventListener("click", () => closeModal("returnModal"));

  retryBtn?.addEventListener("click", () => {
    completionView?.setAttribute("hidden", "");
    formView?.removeAttribute("hidden");
    if (modalTitle) modalTitle.textContent = "Apply for Return";
    dateInput?.focus();
  });

  copyEmailBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(COVEN_EMAIL);
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy Email";
      }, 2000);
    } catch {
      copyEmailBtn.textContent = COVEN_EMAIL;
    }
  });

  [dateInput, reasonInput, emailInput].forEach((field) => {
    field?.addEventListener("input", () => clearFieldError(field));
  });

  returnForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const date = dateInput?.value ?? "";
    const reason = reasonInput?.value.trim() ?? "";
    const email = emailInput?.value.trim() ?? "";

    let ok = true;
    const dateCheck = validateDeliveryDate(date);
    if (!dateCheck.valid) {
      setFieldError(dateInput, "deliveryDateError", dateCheck.message);
      ok = false;
    }
    if (reason.length < 5) {
      setFieldError(reasonInput, "returnReasonError", "Please explain why you want to return.");
      ok = false;
    }
    if (!isValidEmail(email)) {
      setFieldError(emailInput, "returnEmailError", "Please enter a valid email address.");
      ok = false;
    }
    if (!ok) return;

    setButtonState(sendBtn, true, "Sending…");

    const result = await sendReturnEmail({
      deliveryDate: date,
      email,
      reason,
    });

    setButtonState(sendBtn, false, "Send to Coven");

    showReturnCompletionStage({
      ok: result.ok,
      errorMessage: result.message,
      deliveryDate: date,
      email,
      reason,
    });
  });
}

async function sendReturnEmail({ deliveryDate, email, reason }) {
  if (window.location.protocol === "file:") {
    return {
      ok: false,
      message:
        "Email completion is not possible directly from a local file path. Please send your return request directly to the email below:",
    };
  }

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email,
        deliveryDate,
        reason,
        _subject: "return",
        _replyto: email,
        _captcha: "false",
        _template: "table",
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.success === "false" || data.success === false) {
      return {
        ok: false,
        message:
          "Email completion is not possible at this time. Please email your return details directly to the address below:",
      };
    }

    return { ok: true, message: "" };
  } catch {
    return {
      ok: false,
      message:
        "Email completion is not possible right now (network or server error). Please email your return details directly to the address below:",
    };
  }
}

function showReturnCompletionStage({ ok, errorMessage, deliveryDate, email, reason }) {
  const policyView = document.getElementById("returnPolicyView");
  const formView = document.getElementById("returnFormView");
  const completionView = document.getElementById("returnCompletionView");
  const successBox = document.getElementById("returnCompletionSuccess");
  const errorBox = document.getElementById("returnCompletionError");
  const modalTitle = document.getElementById("returnModalTitle");
  const summaryList = document.getElementById("returnSummaryList");
  const errorReasonEl = document.getElementById("returnErrorReason");
  const directMailtoBtn = document.getElementById("directMailtoBtn");

  policyView?.setAttribute("hidden", "");
  formView?.setAttribute("hidden", "");
  completionView?.removeAttribute("hidden");

  if (ok) {
    if (modalTitle) modalTitle.textContent = "Return Request Completed";
    successBox?.removeAttribute("hidden");
    errorBox?.setAttribute("hidden", "");

    if (summaryList) {
      summaryList.innerHTML = "";
      [
        `Delivery Date: ${deliveryDate}`,
        `Your Email: ${email}`,
        `Reason: ${reason}`,
      ].forEach((line) => {
        const p = document.createElement("p");
        p.style.margin = "0";
        p.textContent = line;
        summaryList.appendChild(p);
      });
    }

    document.getElementById("returnApplyForm")?.reset();
  } else {
    if (modalTitle) modalTitle.textContent = "Completion Error — Direct Mail";
    successBox?.setAttribute("hidden", "");
    errorBox?.removeAttribute("hidden");

    if (errorReasonEl && errorMessage) {
      errorReasonEl.textContent = errorMessage;
    }

    if (directMailtoBtn) {
      const mailBody = [
        "Return Request Details:",
        `Product Delivery Date: ${deliveryDate}`,
        `Customer Email: ${email}`,
        "",
        "Reason for Return:",
        reason,
      ].join("\n");
      directMailtoBtn.href = `mailto:${COVEN_EMAIL}?subject=${encodeURIComponent("return")}&body=${encodeURIComponent(mailBody)}`;
    }
  }
}

function resetReturnModalView() {
  document.getElementById("returnPolicyView")?.removeAttribute("hidden");
  document.getElementById("returnFormView")?.setAttribute("hidden", "");
  document.getElementById("returnCompletionView")?.setAttribute("hidden", "");
  document.getElementById("returnCompletionSuccess")?.setAttribute("hidden", "");
  document.getElementById("returnCompletionError")?.setAttribute("hidden", "");

  const title = document.getElementById("returnModalTitle");
  if (title) title.textContent = "Return Policy";

  const form = document.getElementById("returnApplyForm");
  if (form) {
    form.reset();
    form.querySelectorAll(".form-rect").forEach(clearFieldError);
  }
}

function validateDeliveryDate(value) {
  if (!value) return { valid: false, message: "Please select your product delivery date." };

  const [y, m, d] = value.split("-").map(Number);
  const selected = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.round((today - selected) / 864e5);

  if (diffDays < 0) return { valid: false, message: "Delivery date cannot be in the future." };
  if (diffDays > 3) return { valid: false, message: "Return is only applicable within 3 days after delivery." };

  return { valid: true, message: "" };
}

/* ════════════════════════════════════════════════════════════════════════
   SIZE GUIDE MODAL
   ════════════════════════════════════════════════════════════════════════ */
function initSizeGuide() {
  document.querySelectorAll("[data-size-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSizeCategory = btn.getAttribute("data-size-tab");
      document.querySelectorAll("[data-size-tab]").forEach((t) => {
        t.classList.toggle("active", t === btn);
        t.setAttribute("aria-selected", String(t === btn));
      });
      renderSizeTable();
    });
  });

  document.querySelectorAll("[data-unit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeUnit = btn.getAttribute("data-unit");
      document.querySelectorAll("[data-unit]").forEach((u) => u.classList.toggle("active", u === btn));
      renderSizeTable();
    });
  });

  renderSizeTable();
}

function renderSizeTable() {
  const noteEl = document.getElementById("sizeGuideNote");
  const wrapper = document.getElementById("sizeGuideTableWrapper");
  if (!noteEl || !wrapper) return;

  const guide = SIZE_GUIDES[activeSizeCategory];
  noteEl.textContent = guide.note;

  const table = document.createElement("table");
  table.className = "size-table";

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  guide.headers[activeUnit].forEach((h) => {
    const th = Object.assign(document.createElement("th"), { scope: "col", textContent: h });
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);

  const tbody = document.createElement("tbody");
  guide.rows.forEach((row) => {
    const tr = document.createElement("tr");
    let cells = [];

    if (activeSizeCategory === "clothes") {
      cells =
        activeUnit === "in"
          ? [row.size, row.chestIn, row.lengthIn, row.shoulderIn]
          : [row.size, toCm(row.chestIn), toCm(row.lengthIn), toCm(row.shoulderIn)];
    } else {
      cells = [row.eu, row.uk, row.us, activeUnit === "cm" ? row.footCm.toFixed(1) : toIn(row.footCm)];
    }

    cells.forEach((v) => {
      const td = Object.assign(document.createElement("td"), { textContent: String(v) });
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });

  table.appendChild(thead);
  table.appendChild(tbody);
  wrapper.innerHTML = "";
  wrapper.appendChild(table);
}

/* ════════════════════════════════════════════════════════════════════════
   SHARED HELPERS
   ════════════════════════════════════════════════════════════════════════ */
function toCm(inches) {
  return (inches * 2.54).toFixed(1);
}

function toIn(cm) {
  return (cm / 2.54).toFixed(1);
}

function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

function isValidPhone(v) {
  const d = v.replace(/\D/g, "");
  return d.length >= 7 && d.length <= 15;
}

function getTodayISO() {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
}

function setFieldError(input, spanId, msg) {
  input?.classList.add("is-invalid");
  const el = document.getElementById(spanId);
  if (el) el.textContent = msg;
}

function clearFieldError(input) {
  input?.classList.remove("is-invalid");
  const group = input?.closest(".form-group");
  const errorEl = group?.querySelector(".field-error");
  if (errorEl) errorEl.textContent = "";
}

function setButtonState(btn, loading, label) {
  if (!btn) return;
  btn.disabled = loading;
  btn.textContent = label;
}

function hideStatus(el) {
  if (!el) return;
  el.hidden = true;
  el.textContent = "";
  el.classList.remove("is-error");
}

function showStatus(el, msg, isError) {
  if (!el) return;
  el.textContent = msg;
  el.classList.toggle("is-error", Boolean(isError));
  el.hidden = false;
}
