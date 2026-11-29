/* =========================================================
   COVEN — Sneakers Page Logic (Vanilla JavaScript)
   Reads product data from js/products.js and adds items via
   js/cart-store.js (no local cart drawer or duplicate data).
   ========================================================= */
(function () {
  "use strict";

  const SNEAKERS = typeof getProductsByCategory === "function"
    ? getProductsByCategory("sneakers")
    : [];

  const MEMBER_STORAGE_KEY = "coven_member_profile";

  const state = {
    searchQuery: "",
    category: "All",
    sizeFilter: "All",
    sortBy: "featured",
    selectedSizes: {},
    memberProfile: loadFromStorage(MEMBER_STORAGE_KEY, { name: "", preferredSize: "" })
  };

  // DOM references
  const gridEl = document.getElementById("sneakers-grid");
  const emptyStateEl = document.getElementById("empty-state");
  const emptyStateMessageEl = document.getElementById("empty-state-message");
  const resultsCountEl = document.getElementById("results-count");

  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("catalog-search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const searchFeedbackEl = document.getElementById("search-feedback");
  const categoryButtons = document.querySelectorAll(".pill-btn[data-category]");
  const sizeFilterSelect = document.getElementById("size-filter");
  const sortSelect = document.getElementById("sort-select");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  const quickViewModal = document.getElementById("quickview-modal");
  const quickViewContent = document.getElementById("qv-content");
  const closeQuickViewBtn = document.getElementById("close-quickview-btn");

  const sizeGuideModal = document.getElementById("size-guide-modal");
  const openSizeGuideBtn = document.getElementById("open-size-guide-btn");

  const shopDropdownBtn = document.getElementById("shop-dropdown-btn");
  const shopDropdownItem = shopDropdownBtn ? shopDropdownBtn.closest(".nav-item-dropdown") : null;
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const primaryNav = document.getElementById("primary-nav");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function loadFromStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function saveToStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3000);
  }

  function getFilteredAndSortedSneakers() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = SNEAKERS.filter((item) => {
      const matchesCategory = state.category === "All" || item.subCategory === state.category;
      const matchesSize = state.sizeFilter === "All" || item.sizes.includes(state.sizeFilter);
      const matchesSearch =
        query === "" ||
        item.name.toLowerCase().includes(query) ||
        (item.subCategory || "").toLowerCase().includes(query) ||
        (item.colorway || "").toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      return matchesCategory && matchesSize && matchesSearch;
    });

    const sorted = [...filtered];
    if (state.sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    return sorted;
  }

  function renderSneakers() {
    const items = getFilteredAndSortedSneakers();
    gridEl.innerHTML = "";

    resultsCountEl.textContent =
      items.length === 1 ? "Showing 1 sneaker" : `Showing ${items.length} sneakers`;

    if (items.length === 0) {
      emptyStateEl.hidden = false;
      if (state.searchQuery.trim() !== "") {
        emptyStateMessageEl.textContent = `No sneakers found for "${state.searchQuery.trim()}". Try another keyword or reset filters.`;
      } else {
        emptyStateMessageEl.textContent = "Try selecting a different category or choosing All Sizes.";
      }
      return;
    }

    emptyStateEl.hidden = true;

    items.forEach((product) => {
      const card = document.createElement("article");
      card.className = "sneaker-card";
      card.dataset.productId = product.id;

      const preferred = state.memberProfile.preferredSize;
      if (!state.selectedSizes[product.id] && preferred && product.sizes.includes(preferred)) {
        state.selectedSizes[product.id] = preferred;
      }
      const activeSize = state.selectedSizes[product.id] || "";
      const productUrl = getProductUrl(product.id);

      const media = document.createElement("div");
      media.className = "card-media";

      const imgLink = document.createElement("a");
      imgLink.href = productUrl;
      imgLink.className = "card-image-btn";
      imgLink.setAttribute("aria-label", `View ${product.name}`);

      const img = document.createElement("img");
      img.src = getImageSrc(product);
      img.alt = product.imageAlt;
      img.loading = "lazy";
      imgLink.appendChild(img);
      media.appendChild(imgLink);

      if (product.badge) {
        const badge = document.createElement("span");
        badge.className =
          product.badgeStyle === "rose" ? "product-badge product-badge--rose" : "product-badge";
        badge.textContent = product.badge;
        media.appendChild(badge);
      }

      const qvChip = document.createElement("button");
      qvChip.type = "button";
      qvChip.className = "quickview-chip";
      qvChip.textContent = "Quick View";
      qvChip.setAttribute("aria-label", `Quick view details for ${product.name}`);
      qvChip.addEventListener("click", () => openQuickView(product.id));
      media.appendChild(qvChip);

      const body = document.createElement("div");
      body.className = "card-body";

      const meta = document.createElement("div");
      meta.className = "card-meta";
      const categorySpan = document.createElement("span");
      categorySpan.textContent = product.subCategory || "Sneakers";
      meta.appendChild(categorySpan);

      const titleLink = document.createElement("a");
      titleLink.href = productUrl;
      titleLink.className = "card-title-btn";
      titleLink.textContent = product.name;

      const colorway = document.createElement("p");
      colorway.className = "card-colorway";
      colorway.textContent = product.colorway || "";

      const price = document.createElement("p");
      price.className = "card-price";
      price.textContent = formatPrice(product.price);

      const sizeGroup = document.createElement("div");
      sizeGroup.className = "size-selector-group";

      const sizeLabel = document.createElement("span");
      sizeLabel.className = "size-label";
      sizeLabel.textContent = activeSize ? `Selected: UK ${activeSize}` : "Select Size (UK)";

      const sizeOptions = document.createElement("div");
      sizeOptions.className = "size-options";
      sizeOptions.setAttribute("role", "group");
      sizeOptions.setAttribute("aria-label", `Select UK size for ${product.name}`);

      const cardError = document.createElement("p");
      cardError.className = "card-error";
      cardError.setAttribute("aria-live", "polite");

      product.sizes.forEach((size) => {
        const sizeBtn = document.createElement("button");
        sizeBtn.type = "button";
        sizeBtn.className = size === activeSize ? "size-btn size-btn--selected" : "size-btn";
        sizeBtn.textContent = size;
        sizeBtn.setAttribute("aria-pressed", size === activeSize ? "true" : "false");
        sizeBtn.setAttribute("aria-label", `${product.name} UK size ${size}`);

        sizeBtn.addEventListener("click", () => {
          state.selectedSizes[product.id] = size;
          cardError.textContent = "";
          sizeLabel.textContent = `Selected: UK ${size}`;

          const siblings = sizeOptions.querySelectorAll(".size-btn");
          siblings.forEach((btn) => {
            const isMatch = btn.textContent === size;
            btn.classList.toggle("size-btn--selected", isMatch);
            btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
          });
        });

        sizeOptions.appendChild(sizeBtn);
      });

      sizeGroup.appendChild(sizeLabel);
      sizeGroup.appendChild(sizeOptions);

      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn btn-primary btn-full";
      addBtn.textContent = "Add to Cart";
      addBtn.addEventListener("click", () => {
        const chosenSize = state.selectedSizes[product.id];
        if (!chosenSize) {
          cardError.textContent = "Please select a UK size first.";
          showToast(`Choose a UK size for ${product.name} before adding to bag.`);
          return;
        }
        cardError.textContent = "";
        handleAddToCart(product.id, chosenSize);
      });

      body.appendChild(meta);
      body.appendChild(titleLink);
      body.appendChild(colorway);
      body.appendChild(price);
      body.appendChild(sizeGroup);
      body.appendChild(cardError);
      body.appendChild(addBtn);

      card.appendChild(media);
      card.appendChild(body);
      gridEl.appendChild(card);
    });
  }

  function handleAddToCart(productId, size) {
    const product = getProductById(productId);
    if (!product || typeof addToCart !== "function") return;
    const res = addToCart(product.id, size, 1);
    showToast(res.ok ? `Added ${product.name} (UK ${size}) to your bag.` : res.message);
  }

  function openQuickView(productId) {
    const product = getProductById(productId);
    if (!product) return;

    quickViewContent.innerHTML = "";
    let modalSelectedSize = state.selectedSizes[product.id] || "";

    const imgBox = document.createElement("div");
    imgBox.className = "qv-image-box";
    const img = document.createElement("img");
    img.src = getImageSrc(product);
    img.alt = product.imageAlt;
    imgBox.appendChild(img);

    const details = document.createElement("div");
    details.className = "qv-details";

    const eyebrow = document.createElement("p");
    eyebrow.className = "hero-eyebrow";
    eyebrow.textContent = `${product.subCategory || "Sneakers"} • ${product.colorway || ""}`;

    const title = document.createElement("h2");
    title.id = "qv-title";
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "card-price";
    price.textContent = formatPrice(product.price);

    const desc = document.createElement("p");
    desc.className = "modal-subtitle";
    desc.textContent = product.description;

    const sizeLabel = document.createElement("span");
    sizeLabel.className = "size-label";
    sizeLabel.textContent = modalSelectedSize ? `Selected: UK ${modalSelectedSize}` : "Choose UK Size";

    const sizeOptions = document.createElement("div");
    sizeOptions.className = "size-options";

    const modalError = document.createElement("p");
    modalError.className = "card-error";
    modalError.setAttribute("aria-live", "polite");

    product.sizes.forEach((size) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = size === modalSelectedSize ? "size-btn size-btn--selected" : "size-btn";
      btn.textContent = size;
      btn.setAttribute("aria-pressed", size === modalSelectedSize ? "true" : "false");

      btn.addEventListener("click", () => {
        modalSelectedSize = size;
        state.selectedSizes[product.id] = size;
        modalError.textContent = "";
        sizeLabel.textContent = `Selected: UK ${size}`;

        sizeOptions.querySelectorAll(".size-btn").forEach((sBtn) => {
          const active = sBtn.textContent === size;
          sBtn.classList.toggle("size-btn--selected", active);
          sBtn.setAttribute("aria-pressed", active ? "true" : "false");
        });
        renderSneakers();
      });

      sizeOptions.appendChild(btn);
    });

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary btn-full";
    addBtn.textContent = "Add to Bag";
    addBtn.addEventListener("click", () => {
      if (!modalSelectedSize) {
        modalError.textContent = "Please choose a UK size first.";
        return;
      }
      handleAddToCart(product.id, modalSelectedSize);
      closeModal(quickViewModal);
    });

    const viewLink = document.createElement("a");
    viewLink.href = getProductUrl(product.id);
    viewLink.className = "btn btn-outline btn-full";
    viewLink.style.marginTop = "0.6rem";
    viewLink.textContent = "View Full Details";

    details.appendChild(eyebrow);
    details.appendChild(title);
    details.appendChild(price);
    details.appendChild(desc);
    details.appendChild(sizeLabel);
    details.appendChild(sizeOptions);
    details.appendChild(modalError);
    details.appendChild(addBtn);
    details.appendChild(viewLink);

    quickViewContent.appendChild(imgBox);
    quickViewContent.appendChild(details);
    openModal(quickViewModal);
  }

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = false;
    const closeTrigger = modalEl.querySelector(".close-btn");
    if (closeTrigger) closeTrigger.focus();
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
  }

  function closeAllOverlays() {
    [quickViewModal, sizeGuideModal].forEach((modal) => closeModal(modal));
    if (shopDropdownItem) {
      shopDropdownItem.classList.remove("open");
      shopDropdownBtn?.setAttribute("aria-expanded", "false");
    }
    primaryNav?.classList.remove("primary-nav--open");
    mobileMenuBtn?.setAttribute("aria-expanded", "false");
  }

  // Search listeners
  searchInput.addEventListener("input", () => {
    const rawValue = searchInput.value;
    clearSearchBtn.hidden = rawValue.length === 0;

    const trimmed = rawValue.trim();
    const hasOnlySymbols = trimmed.length > 0 && !/[a-zA-Z0-9\s]/.test(trimmed);

    if (hasOnlySymbols) {
      searchFeedbackEl.textContent = "Please enter letters or numbers to search sneakers.";
      return;
    }

    searchFeedbackEl.textContent = "";
    state.searchQuery = rawValue;
    renderSneakers();
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const trimmed = searchInput.value.trim();
    if (trimmed === "") {
      searchFeedbackEl.textContent = "Type a sneaker name or colorway to filter the list.";
      searchInput.focus();
      return;
    }
    searchFeedbackEl.textContent = "";
    state.searchQuery = trimmed;
    renderSneakers();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.searchQuery = "";
    clearSearchBtn.hidden = true;
    searchFeedbackEl.textContent = "";
    renderSneakers();
    searchInput.focus();
  });

  // Category filter buttons
  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.category;
      categoryButtons.forEach((other) => {
        const isSelected = other === btn;
        other.classList.toggle("pill-btn--active", isSelected);
        other.setAttribute("aria-pressed", isSelected ? "true" : "false");
      });
      renderSneakers();
    });
  });

  // Size & Sort dropdowns
  sizeFilterSelect.addEventListener("change", () => {
    state.sizeFilter = sizeFilterSelect.value;
    renderSneakers();
  });

  sortSelect.addEventListener("change", () => {
    state.sortBy = sortSelect.value;
    renderSneakers();
  });

  // Reset all filters
  resetFiltersBtn.addEventListener("click", () => {
    state.searchQuery = "";
    state.category = "All";
    state.sizeFilter = "All";
    state.sortBy = "featured";

    searchInput.value = "";
    clearSearchBtn.hidden = true;
    searchFeedbackEl.textContent = "";
    sizeFilterSelect.value = "All";
    sortSelect.value = "featured";

    categoryButtons.forEach((btn) => {
      const isAll = btn.dataset.category === "All";
      btn.classList.toggle("pill-btn--active", isAll);
      btn.setAttribute("aria-pressed", isAll ? "true" : "false");
    });

    renderSneakers();
  });

  // Shop dropdown & nested Accessories menu
  if (shopDropdownBtn && shopDropdownItem) {
    shopDropdownBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = shopDropdownItem.classList.toggle("open");
      shopDropdownBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    shopDropdownItem.querySelectorAll(".dropdown-subtoggle").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        const subItem = btn.closest(".dropdown-subitem");
        if (!subItem) return;
        const isOpen = subItem.classList.toggle("open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    });
  }

  document.addEventListener("click", (event) => {
    if (shopDropdownItem && !event.target.closest(".nav-item-dropdown")) {
      shopDropdownItem.classList.remove("open");
      shopDropdownBtn?.setAttribute("aria-expanded", "false");
    }
    if (primaryNav.classList.contains("primary-nav--open") && !event.target.closest(".primary-nav") && !event.target.closest(".mobile-menu-btn")) {
      primaryNav.classList.remove("primary-nav--open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("primary-nav--open");
    mobileMenuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  closeQuickViewBtn.addEventListener("click", () => closeModal(quickViewModal));
  openSizeGuideBtn.addEventListener("click", () => openModal(sizeGuideModal));

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.closeModal;
      closeModal(document.getElementById(targetId));
    });
  });

  [quickViewModal, sizeGuideModal].forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal(modal);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAllOverlays();
  });

  renderSneakers();
})();
