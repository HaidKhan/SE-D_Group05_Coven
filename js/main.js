/* ==========================================================================
   Coven Streetwear — Shared Navigation, Search & Cart State
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initShopDropdown();
  initSearchToggle();
  initAccountRouting();
  syncCartBadge();
  // Re-sync badge whenever cart-store.js fires a cartchange event
  window.addEventListener("cartchange", syncCartBadge);
});

function initMobileMenu() {
  const toggleBtn = document.getElementById("mobileMenuToggle");
  const primaryNav = document.getElementById("primaryNav");

  if (!toggleBtn || !primaryNav) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

function initShopDropdown() {
  const dropdownBtn = document.getElementById("shopDropdownBtn");
  const dropdownItem = dropdownBtn ? dropdownBtn.closest(".nav-dropdown") : null;

  if (!dropdownBtn || !dropdownItem) return;

  dropdownBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = dropdownItem.classList.toggle("open");
    dropdownBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    if (!dropdownItem.contains(event.target)) {
      dropdownItem.classList.remove("open");
      dropdownBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Nested Accessories submenu toggle (Men's / Women's Accessories)
  const subToggleBtns = dropdownItem.querySelectorAll(".dropdown-subtoggle");
  subToggleBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const subItem = btn.closest(".dropdown-subitem");
      if (!subItem) return;
      const isOpen = subItem.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

function initSearchToggle() {
  const searchBtn = document.getElementById("searchToggleBtn");
  const searchPanel = document.getElementById("searchBarPanel");

  if (!searchBtn || !searchPanel) return;

  const form = searchPanel.querySelector(".search-form");
  const input = searchPanel.querySelector("input");

  // Create live results container inside search panel
  let resultsBox = searchPanel.querySelector(".search-results");
  if (!resultsBox) {
    resultsBox = document.createElement("div");
    resultsBox.className = "search-results";
    resultsBox.setAttribute("aria-live", "polite");
    resultsBox.hidden = true;
    searchPanel.appendChild(resultsBox);
  }

  searchBtn.addEventListener("click", () => {
    const isHidden = searchPanel.hasAttribute("hidden");
    if (isHidden) {
      searchPanel.removeAttribute("hidden");
      searchBtn.setAttribute("aria-expanded", "true");
      if (input) input.focus();
    } else {
      searchPanel.setAttribute("hidden", "");
      searchBtn.setAttribute("aria-expanded", "false");
    }
  });

  function renderSearchResults(rawQuery) {
    const query = (rawQuery || "").trim().toLowerCase();
    if (!query) {
      resultsBox.innerHTML = "";
      resultsBox.hidden = true;
      return;
    }
    if (typeof PRODUCTS === "undefined" || !Array.isArray(PRODUCTS)) {
      resultsBox.innerHTML = '<p class="search-empty">Product catalogue unavailable.</p>';
      resultsBox.hidden = false;
      return;
    }

    const matches = PRODUCTS.filter((p) => {
      const hay = [p.name, p.category, p.subCategory || "", p.colorway || "", p.material || "", p.description]
        .join(" ")
        .toLowerCase();
      return hay.includes(query);
    }).slice(0, 8);

    if (!matches.length) {
      resultsBox.innerHTML = '<p class="search-empty">No matching products found for "' + query.replace(/</g, "&lt;") + '".</p>';
      resultsBox.hidden = false;
      return;
    }

    resultsBox.innerHTML = matches.map((p) => {
      const url = typeof getProductUrl === "function" ? getProductUrl(p.id) : ("pages/productpage.html?id=" + p.id);
      const img = typeof getImageSrc === "function" ? getImageSrc(p) : p.image;
      const priceText = typeof formatPrice === "function" ? formatPrice(p.price) : ("PKR " + p.price);
      const label = p.subCategory || p.category;
      return (
        '<a href="' + url + '" class="search-result-item">' +
          '<img src="' + img + '" alt="' + p.imageAlt + '" class="search-result-img">' +
          '<div class="search-result-info">' +
            '<span class="search-result-name">' + p.name + '</span>' +
            '<span class="search-result-meta">' + label + ' &bull; ' + priceText + '</span>' +
          '</div>' +
        '</a>'
      );
    }).join("");
    resultsBox.hidden = false;
  }

  if (input) {
    input.addEventListener("input", () => renderSearchResults(input.value));
  }
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (input) renderSearchResults(input.value);
    });
  }
}

function initAccountRouting() {
  let isLoggedIn = false;
  try {
    const raw = localStorage.getItem("coven_user");
    if (raw) {
      const parsed = JSON.parse(raw);
      isLoggedIn = Boolean(parsed && parsed.email);
    }
  } catch {
    isLoggedIn = false;
  }

  const inPagesDir = window.location.pathname.indexOf("/pages/") !== -1;
  const targetUrl = isLoggedIn
    ? (inPagesDir ? "account.html" : "pages/account.html")
    : (inPagesDir ? "login.html" : "pages/login.html");

  document.querySelectorAll('a.icon-btn[aria-label="Account"]').forEach((link) => {
    link.setAttribute("href", targetUrl);
  });
}

function syncCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;

  try {
    const rawCart = localStorage.getItem("covenCart");
    if (!rawCart) {
      badge.textContent = "0";
      return;
    }

    const items = JSON.parse(rawCart);
    if (!Array.isArray(items)) {
      badge.textContent = "0";
      return;
    }

    const totalCount = items.reduce((sum, item) => {
      const qty = Number(item.quantity);
      return sum + (Number.isFinite(qty) && qty > 0 ? qty : 1);
    }, 0);

    badge.textContent = String(totalCount);
  } catch {
    badge.textContent = "0";
  }
}
