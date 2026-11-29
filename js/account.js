/* ==========================================================================
   Coven Streetwear — My Account Page Interactions
   Uses localStorage ("coven_user", "coven_accounts") + js/cart-store.js.
   Redirects to login.html if no user is logged in.
   ========================================================================== */

var COVEN_USER_STORAGE_KEY     = "coven_user";
var COVEN_ACCOUNTS_STORAGE_KEY = "coven_accounts";

document.addEventListener("DOMContentLoaded", () => {
  const user = getLoggedInUser();
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  renderProfileHeader(user);
  renderAccountOverview(user);
  renderOrderHistory(user);
  renderAccountCart();
  renderAddressBook(user);
  initAccountSidebar();
  initAddressForm();
  initLogoutAction();

  window.addEventListener("cartchange", renderAccountCart);
});

function getLoggedInUser() {
  try {
    const rawUser = localStorage.getItem(COVEN_USER_STORAGE_KEY);
    if (!rawUser) return null;
    const user = JSON.parse(rawUser);
    if (!user || !user.email) return null;
    return user;
  } catch {
    return null;
  }
}

function updateStoredUser(updatedFields) {
  const current = getLoggedInUser();
  if (!current) return null;
  const merged = { ...current, ...updatedFields };

  try {
    localStorage.setItem(COVEN_USER_STORAGE_KEY, JSON.stringify(merged));
    const rawAcc = localStorage.getItem(COVEN_ACCOUNTS_STORAGE_KEY);
    const accounts = rawAcc ? JSON.parse(rawAcc) : [];
    if (Array.isArray(accounts)) {
      const next = accounts.map((acc) => {
        if (acc && acc.email && acc.email.toLowerCase() === merged.email.toLowerCase()) {
          return { ...acc, ...updatedFields };
        }
        return acc;
      });
      localStorage.setItem(COVEN_ACCOUNTS_STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // Ignore storage failures
  }
  return merged;
}

function renderProfileHeader(user) {
  const nameEl = document.getElementById("accountProfileName");
  const emailEl = document.getElementById("accountProfileEmail");
  if (nameEl) nameEl.textContent = user.name || "Coven Member";
  if (emailEl) emailEl.textContent = user.email || "";
}

function renderAccountOverview(user) {
  const grid = document.getElementById("accountOverviewGrid");
  if (!grid) return;

  const orders = typeof getOrderHistory === "function" ? getOrderHistory(user.email) : [];
  const addressText = user.address && user.city
    ? `${user.address}, ${user.city}`
    : (user.address || user.city || "Not saved yet");

  grid.innerHTML = `
    <div class="account-detail-card">
      <span class="account-detail-label">Full Name</span>
      <strong class="account-detail-value">${user.name || "—"}</strong>
    </div>
    <div class="account-detail-card">
      <span class="account-detail-label">Email</span>
      <strong class="account-detail-value">${user.email || "—"}</strong>
    </div>
    <div class="account-detail-card">
      <span class="account-detail-label">Phone (Ph#)</span>
      <strong class="account-detail-value">${user.phone || "Not saved yet"}</strong>
    </div>
    <div class="account-detail-card">
      <span class="account-detail-label">Saved Address</span>
      <strong class="account-detail-value">${addressText}</strong>
    </div>
    <div class="account-detail-card">
      <span class="account-detail-label">Orders Placed</span>
      <strong class="account-detail-value">${orders.length}</strong>
    </div>
  `;
}

function renderOrderHistory(user) {
  const listEl = document.getElementById("accountOrdersList");
  if (!listEl) return;

  const orders = typeof getOrderHistory === "function" ? getOrderHistory(user.email) : [];

  if (!orders.length) {
    listEl.innerHTML = `
      <div class="order-empty-state">
        <svg class="order-box-icon" width="56" height="44" viewBox="0 0 56 44" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="4" y="4" width="48" height="36" rx="3"/>
          <line x1="4" y1="16" x2="52" y2="16"/>
          <line x1="4" y1="28" x2="52" y2="28"/>
        </svg>
        <p class="order-empty-text">No order yet</p>
        <a href="men.html" class="start-shopping-btn">Start Shopping</a>
      </div>`;
    return;
  }

  listEl.innerHTML = orders.map((order) => {
    const dateStr = order.date ? new Date(order.date).toLocaleDateString("en-PK", {
      year: "numeric", month: "short", day: "numeric"
    }) : "";
    const itemsHtml = (order.items || []).map((item) => `
      <li class="account-order-item">
        <span><strong>${item.quantity}x</strong> ${item.name} (Size: ${item.size})</span>
        <span>${formatPrice(item.lineTotal)}</span>
      </li>
    `).join("");

    const cust = order.customer || {};
    const shipTo = [cust.address, cust.city].filter(Boolean).join(", ");

    return `
      <article class="account-order-card">
        <div class="account-order-header">
          <div>
            <strong class="account-order-number">${order.orderNumber || "CVN-0000"}</strong>
            <span class="account-order-date">${dateStr}</span>
          </div>
          <span class="account-order-status">Confirmed</span>
        </div>
        <ul class="account-order-items">${itemsHtml}</ul>
        <div class="account-order-footer">
          <span class="account-order-meta">${shipTo ? `Deliver to: ${shipTo}` : ""}${cust.paymentMethod ? ` &bull; ${cust.paymentMethod}` : ""}</span>
          <strong class="account-order-total">Total: ${formatPrice(order.totals ? order.totals.total : 0)}</strong>
        </div>
      </article>
    `;
  }).join("");
}

function renderAccountCart() {
  const cartEl = document.getElementById("accountCartList");
  if (!cartEl || typeof getCartDetails !== "function") return;

  const details = getCartDetails();
  const totals = getCartTotals();

  if (!details.length) {
    cartEl.innerHTML = `
      <div class="order-empty-state">
        <p class="order-empty-text">Your cart is currently empty</p>
        <a href="men.html" class="start-shopping-btn">Start Shopping</a>
      </div>`;
    return;
  }

  const rows = details.map((item) => `
    <div class="account-order-item">
      <span><strong>${item.quantity}x</strong> ${item.name} (Size: ${item.size})</span>
      <span>${formatPrice(item.lineTotal)}</span>
    </div>
  `).join("");

  cartEl.innerHTML = `
    <div class="account-order-card">
      <div class="account-order-items">${rows}</div>
      <div class="account-order-footer">
        <strong class="account-order-total">Total (incl. delivery): ${formatPrice(totals.total)}</strong>
        <a href="cart.html" class="start-shopping-btn">Go to Cart</a>
      </div>
    </div>
  `;
}

function renderAddressBook(user) {
  const cardEl = document.getElementById("accountAddressCard");
  const phoneInput = document.getElementById("accountAddrPhone");
  const streetInput = document.getElementById("accountAddrStreet");
  const citySelect = document.getElementById("accountAddrCity");

  if (phoneInput) phoneInput.value = user.phone || "";
  if (streetInput) streetInput.value = user.address || "";
  if (citySelect) citySelect.value = user.city || "";

  if (!cardEl) return;
  if (!user.address && !user.city && !user.phone) {
    cardEl.innerHTML = `<p class="account-address-empty">No saved address yet. Add one below (or it will auto-save at checkout).</p>`;
  } else {
    cardEl.innerHTML = `
      <div class="account-detail-card">
        <span class="account-detail-label">Default Shipping Address</span>
        <strong class="account-detail-value">${user.name}</strong>
        <p class="account-address-line">${user.address || "—"}</p>
        <p class="account-address-line">${user.city || "—"} &bull; Ph#: ${user.phone || "—"}</p>
      </div>
    `;
  }
}

function initAddressForm() {
  const form = document.getElementById("accountAddressForm");
  const phoneInput = document.getElementById("accountAddrPhone");
  const streetInput = document.getElementById("accountAddrStreet");
  const citySelect = document.getElementById("accountAddrCity");
  const msgEl = document.getElementById("accountAddrMsg");

  if (!form || !phoneInput || !streetInput || !citySelect || !msgEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const phone = phoneInput.value.trim();
    const address = streetInput.value.trim();
    const city = citySelect.value;

    if (!/^\d{11}$/.test(phone)) {
      msgEl.textContent = "Please enter an 11-digit phone number.";
      msgEl.className = "account-form-msg is-error";
      return;
    }
    if (!address) {
      msgEl.textContent = "Please enter your street address.";
      msgEl.className = "account-form-msg is-error";
      return;
    }
    if (!city) {
      msgEl.textContent = "Please select a city.";
      msgEl.className = "account-form-msg is-error";
      return;
    }

    const updated = updateStoredUser({ phone, address, city });
    if (updated) {
      renderAccountOverview(updated);
      renderAddressBook(updated);
      msgEl.textContent = "Address saved! Checkout will auto-fill these details.";
      msgEl.className = "account-form-msg is-success";
    }
  });
}

function initAccountSidebar() {
  const navButtons = document.querySelectorAll(".account-nav-btn[data-section]");
  const panels = document.querySelectorAll(".account-panel[data-panel]");

  if (!navButtons.length || !panels.length) return;

  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetSection = button.getAttribute("data-section");

      navButtons.forEach((btn) => {
        const isSelected = btn === button;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });

      panels.forEach((panel) => {
        const matches = panel.getAttribute("data-panel") === targetSection;
        if (matches) {
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "");
        }
      });
    });
  });
}

function initLogoutAction() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", () => {
    try {
      localStorage.removeItem(COVEN_USER_STORAGE_KEY);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    window.location.href = "login.html";
  });
}
