/* ==========================================================================
   Coven Streetwear — Auth Page Interactions (Login & Sign Up)
   Uses localStorage ("coven_accounts" and "coven_user") for local accounts.
   ========================================================================== */

var COVEN_ACCOUNTS_KEY = "coven_accounts";
var COVEN_USER_KEY     = "coven_user";

document.addEventListener("DOMContentLoaded", () => {
  initPasswordToggles();
  initLoginForm();
  initSignupForm();
});

function loadAccounts() {
  try {
    const raw = localStorage.getItem(COVEN_ACCOUNTS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts) {
  try {
    localStorage.setItem(COVEN_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage failures in restricted contexts
  }
}

function saveUserSession(userObj) {
  try {
    localStorage.setItem(COVEN_USER_KEY, JSON.stringify({
      name:    userObj.name || "",
      email:   userObj.email || "",
      phone:   userObj.phone || "",
      address: userObj.address || "",
      city:    userObj.city || ""
    }));
  } catch {
    // Ignore storage failures in restricted contexts
  }
}

function initPasswordToggles() {
  const toggleButtons = document.querySelectorAll("[data-password-toggle]");

  toggleButtons.forEach((toggleBtn) => {
    const targetId = toggleBtn.getAttribute("data-password-toggle");
    const passwordInput = targetId ? document.getElementById(targetId) : null;
    if (!passwordInput) return;

    toggleBtn.addEventListener("click", () => {
      const isHidden = passwordInput.type === "password";
      passwordInput.type = isHidden ? "text" : "password";
      toggleBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
      toggleBtn.setAttribute("aria-pressed", String(isHidden));
    });
  });
}

function setAuthStatus(statusEl, message, isSuccess) {
  statusEl.classList.remove("is-error", "is-success");
  statusEl.textContent = message;
  if (message) {
    statusEl.classList.add(isSuccess ? "is-success" : "is-error");
  }
}

function initLoginForm() {
  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");
  const statusEl = document.getElementById("loginStatus");

  if (!form || !emailInput || !passwordInput || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !emailInput.checkValidity()) {
      setAuthStatus(statusEl, "Please enter a valid email address.", false);
      emailInput.focus();
      return;
    }

    if (!password) {
      setAuthStatus(statusEl, "Please enter your password.", false);
      passwordInput.focus();
      return;
    }

    const accounts = loadAccounts();
    const account = accounts.find(
      (acc) => acc && acc.email && acc.email.toLowerCase() === email.toLowerCase()
    );

    if (!account) {
      setAuthStatus(statusEl, "No account found with this email. Please sign up first.", false);
      emailInput.focus();
      return;
    }

    if (account.password !== password) {
      setAuthStatus(statusEl, "Incorrect password. Please try again.", false);
      passwordInput.focus();
      return;
    }

    saveUserSession(account);
    setAuthStatus(statusEl, "Welcome back! Signing you in...", true);
    window.setTimeout(() => {
      window.location.href = "account.html";
    }, 350);
  });
}

function initSignupForm() {
  const form = document.getElementById("signupForm");
  const nameInput = document.getElementById("signupName");
  const emailInput = document.getElementById("signupEmail");
  const passwordInput = document.getElementById("signupPassword");
  const confirmInput = document.getElementById("signupConfirmPassword");
  const statusEl = document.getElementById("signupStatus");

  if (!form || !nameInput || !emailInput || !passwordInput || !confirmInput || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmInput.value;

    if (!fullName) {
      setAuthStatus(statusEl, "Please enter your full name.", false);
      nameInput.focus();
      return;
    }

    if (!email || !emailInput.checkValidity()) {
      setAuthStatus(statusEl, "Please enter a valid email address.", false);
      emailInput.focus();
      return;
    }

    if (password.length < 6) {
      setAuthStatus(statusEl, "Password must be at least 6 characters.", false);
      passwordInput.focus();
      return;
    }

    if (password !== confirmPassword) {
      setAuthStatus(statusEl, "Passwords do not match.", false);
      confirmInput.focus();
      return;
    }

    const accounts = loadAccounts();
    const exists = accounts.some(
      (acc) => acc && acc.email && acc.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) {
      setAuthStatus(statusEl, "An account with this email already exists. Please log in.", false);
      emailInput.focus();
      return;
    }

    const newAccount = {
      name: fullName,
      email: email,
      password: password,
      phone: "",
      address: "",
      city: "",
      createdAt: new Date().toISOString()
    };

    accounts.push(newAccount);
    saveAccounts(accounts);
    saveUserSession(newAccount);

    setAuthStatus(statusEl, "Account created! Welcome to Coven.", true);
    window.setTimeout(() => {
      window.location.href = "account.html";
    }, 450);
  });
}
