/* =============================================================
   COVEN — Women Accessories  (page JavaScript)
   Reads product data from js/products.js and adds items via
   js/cart-store.js (no local cart drawer or duplicate data).
   ============================================================= */
(function () {
  "use strict";

  const WOMEN_ACCESSORIES = typeof getProductsByCategory === "function"
    ? getProductsByCategory("accessorieswomen")
    : [];

  const MEMBER_KEY = "coven_member_profile";

  const state = {
    category : "All",
    query    : "",
    sort     : "featured",
    member   : load(MEMBER_KEY, { name: "" })
  };

  // DOM refs
  const gridEl          = document.getElementById("accessories-grid");
  const emptyEl         = document.getElementById("empty-state");
  const emptyMsgEl      = document.getElementById("empty-state-message");
  const countEl         = document.getElementById("results-count");
  const searchInput     = document.getElementById("catalog-search-input");
  const clearSearchBtn  = document.getElementById("clear-search-btn");
  const sortSelect      = document.getElementById("sort-select");
  const resetBtn        = document.getElementById("reset-filters-btn");
  const catBtns         = document.querySelectorAll(".wa-cat-btn");

  const qvModal         = document.getElementById("quickview-modal");
  const qvContent       = document.getElementById("qv-content");
  const closeQvBtn      = document.getElementById("close-quickview-btn");

  const shopDDBtn       = document.getElementById("shop-dropdown-btn");
  const shopDDItem      = shopDDBtn ? shopDDBtn.closest(".nav-item-dropdown") : null;
  const mobMenuBtn      = document.getElementById("mobile-menu-btn");
  const primaryNav      = document.getElementById("primary-nav");
  const toastEl         = document.getElementById("toast");

  let toastTimer = null;

  function load(key, fallback) {
    try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; }
    catch { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3200);
  }

  function getFiltered() {
    const q = state.query.trim().toLowerCase();
    let list = WOMEN_ACCESSORIES.filter(p => {
      const catOk = state.category === "All" || p.subCategory === state.category;
      const qOk   = !q || [p.name, p.subCategory || "", p.material || "", p.description].some(s => s.toLowerCase().includes(q));
      return catOk && qOk;
    });
    if      (state.sort === "price-asc")  list.sort((a, b) => a.price - b.price);
    else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (state.sort === "newest")     list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    return list;
  }

  function renderGrid() {
    const items = getFiltered();
    gridEl.innerHTML = "";
    countEl.textContent = `Showing ${items.length} ${items.length === 1 ? "item" : "items"}`;

    if (!items.length) {
      gridEl.hidden = true;
      emptyEl.hidden = false;
      const trimmedQuery = state.query.trim();
      emptyMsgEl.textContent = trimmedQuery
        ? `We couldn't find anything matching "${trimmedQuery}". Try another search.`
        : "No products available in this category. Clear filters to view all accessories.";
      return;
    }
    gridEl.hidden = false;
    emptyEl.hidden = true;

    items.forEach(p => {
      const card = document.createElement("article");
      card.className = "wa-card";
      card.dataset.id = p.id;
      const imgSrc = getImageSrc(p);
      const productUrl = getProductUrl(p.id);

      card.innerHTML = `
        <div class="wa-card__media">
          <a href="${productUrl}" class="wa-card__img-btn" aria-label="View ${p.name}">
            <img
              class="wa-card__img"
              src="${imgSrc}"
              alt="${p.imageAlt}"
              loading="lazy"
            >
            <div class="wa-card__img-placeholder">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="1.4"/>
                <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" stroke-width="1.4"/>
                <path d="M21 15l-5-5L5 21" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>Image coming soon</span>
            </div>
          </a>
          <button type="button" class="wa-card__qv" aria-label="Quick view ${p.name}">Quick View</button>
        </div>
        <div class="wa-card__body">
          <p class="wa-card__cat">${p.subCategory || "Accessory"}</p>
          <h3 class="wa-card__name"><a href="${productUrl}">${p.name}</a></h3>
          <p class="wa-card__desc">${p.description}</p>
          <p class="wa-card__price">${formatPrice(p.price)}</p>
          <button type="button" class="wa-card__add">Add to Cart</button>
        </div>`;

      const img = card.querySelector(".wa-card__img");
      const placeholder = card.querySelector(".wa-card__img-placeholder");
      img.addEventListener("error", () => {
        img.classList.add("is-broken");
        placeholder.classList.add("is-visible");
      });

      card.querySelector(".wa-card__qv").addEventListener("click", () => openQV(p.id));
      card.querySelector(".wa-card__add").addEventListener("click", () => handleAddToCart(p.id));

      gridEl.appendChild(card);
    });
  }

  function handleAddToCart(id) {
    const p = getProductById(id);
    if (!p || typeof addToCart !== "function") return;
    const res = addToCart(p.id, p.sizes[0] || "One size", 1);
    toast(res.ok ? `${p.name} added to your bag.` : res.message);
  }

  function openQV(id) {
    const p = getProductById(id);
    if (!p) return;
    qvContent.innerHTML = "";

    const imgBox = document.createElement("div");
    imgBox.className = "qv-image-box";
    const img = document.createElement("img");
    img.src = getImageSrc(p);
    img.alt = p.imageAlt;
    img.addEventListener("error", () => { img.style.display = "none"; });
    imgBox.appendChild(img);

    const details = document.createElement("div");
    details.className = "qv-details";
    details.innerHTML = `
      <p class="hero-eyebrow" style="margin-bottom:0.5rem">${p.subCategory || "Accessory"}</p>
      <h2 id="qv-title">${p.name}</h2>
      <p class="card-price">${formatPrice(p.price)}</p>
      <p class="modal-subtitle">${p.description}</p>
      <div class="wa-qv-specs">
        <div class="wa-qv-spec-row"><span class="wa-qv-spec-label">Material</span><span class="wa-qv-spec-value">${p.material || "Premium Finish"}</span></div>
        <div class="wa-qv-spec-row"><span class="wa-qv-spec-label">Category</span><span class="wa-qv-spec-value">${p.subCategory || "Women Accessories"}</span></div>
        <div class="wa-qv-spec-row"><span class="wa-qv-spec-label">Delivery</span><span class="wa-qv-spec-value">Nationwide (Pakistan)</span></div>
      </div>`;

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary btn-full";
    addBtn.textContent = "Add to Bag";
    addBtn.addEventListener("click", () => { handleAddToCart(p.id); closeModal(qvModal); });
    details.appendChild(addBtn);

    const viewLink = document.createElement("a");
    viewLink.href = getProductUrl(p.id);
    viewLink.className = "btn btn-outline btn-full";
    viewLink.style.marginTop = "0.6rem";
    viewLink.textContent = "View Full Details";
    details.appendChild(viewLink);

    qvContent.appendChild(imgBox);
    qvContent.appendChild(details);
    openModal(qvModal);
  }

  function openModal(el)  { if (!el) return; el.hidden = false; el.querySelector(".close-btn")?.focus(); }
  function closeModal(el) { if (!el) return; el.hidden = true; }

  function closeAll() {
    closeModal(qvModal);
    if (shopDDItem) {
      shopDDItem.classList.remove("open");
      shopDDBtn?.setAttribute("aria-expanded", "false");
    }
    primaryNav?.classList.remove("primary-nav--open");
    mobMenuBtn?.setAttribute("aria-expanded", "false");
  }

  /* Search */
  function handleSearchUpdate() {
    clearSearchBtn.hidden = searchInput.value.length === 0;
    state.query = searchInput.value;
    renderGrid();
  }
  searchInput.addEventListener("input", handleSearchUpdate);
  searchInput.addEventListener("search", handleSearchUpdate);
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.query = "";
    clearSearchBtn.hidden = true;
    renderGrid();
    searchInput.focus();
  });

  /* Category pills */
  catBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.category;
      catBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle("wa-cat-btn--active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      renderGrid();
    });
  });

  /* Sort */
  sortSelect.addEventListener("change", () => { state.sort = sortSelect.value; renderGrid(); });

  /* Reset */
  resetBtn.addEventListener("click", () => {
    state.category = "All"; state.query = ""; state.sort = "featured";
    searchInput.value = ""; clearSearchBtn.hidden = true; sortSelect.value = "featured";
    catBtns.forEach(b => {
      const isAll = b.dataset.category === "All";
      b.classList.toggle("wa-cat-btn--active", isAll);
      b.setAttribute("aria-pressed", isAll ? "true" : "false");
    });
    renderGrid();
  });

  /* Quick view modal */
  closeQvBtn.addEventListener("click", () => closeModal(qvModal));
  qvModal.addEventListener("click", e => { if (e.target === qvModal) closeModal(qvModal); });

  /* Shop dropdown & nested Accessories menu */
  if (shopDDBtn && shopDDItem) {
    shopDDBtn.addEventListener("click", e => {
      e.stopPropagation();
      const isOpen = shopDDItem.classList.toggle("open");
      shopDDBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    shopDDItem.querySelectorAll(".dropdown-subtoggle").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const subItem = btn.closest(".dropdown-subitem");
        if (!subItem) return;
        const isOpen = subItem.classList.toggle("open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    });
  }

  document.addEventListener("click", e => {
    if (shopDDItem && !e.target.closest(".nav-item-dropdown")) {
      shopDDItem.classList.remove("open");
      shopDDBtn?.setAttribute("aria-expanded", "false");
    }
    if (primaryNav.classList.contains("primary-nav--open") && !e.target.closest(".primary-nav") && !e.target.closest(".mobile-menu-btn")) {
      primaryNav.classList.remove("primary-nav--open");
      mobMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* Mobile menu */
  mobMenuBtn.addEventListener("click", () => {
    const open = primaryNav.classList.toggle("primary-nav--open");
    mobMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* Close modal X buttons */
  document.querySelectorAll("[data-close-modal]").forEach(btn => {
    btn.addEventListener("click", () => closeModal(document.getElementById(btn.dataset.closeModal)));
  });

  /* Escape key */
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });

  renderGrid();
})();
