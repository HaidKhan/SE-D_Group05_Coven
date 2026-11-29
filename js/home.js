/* ==========================================================================
   Coven Streetwear — Home Page Logic
   Most Selling section: category sorting (Men / Women / Sneakers),
   localStorage view tracking, and dynamic top-3 product card rendering.
   Reads product data from js/products.js (PRODUCTS).
   ========================================================================== */

function getHomeCategoryItems(category) {
  if (typeof getProductsByCategory !== "function") return [];
  const fallbackMap = {
    men: "images/hero-men.svg",
    women: "images/hero-women.svg",
    sneakers: "images/hero-sneakers.svg"
  };
  return getProductsByCategory(category).map((p) => ({
    id: p.id,
    name: p.name,
    price: formatPrice(p.price),
    image: getImageSrc(p),
    fallback: fallbackMap[category] || "images/placeholder.svg",
    href: getProductUrl(p.id),
    badge: p.badge || (p.featured ? "Best Seller" : "")
  }));
}

const VIEWS_KEY = "coven_product_views";
let activeCategory = "men";

document.addEventListener("DOMContentLoaded", () => {
  initCollectionLinks();
  initSortTabs();
  renderTrendingCards(activeCategory);
});

function initCollectionLinks() {
  const collectionMap = {
    collectionMen:      "men",
    collectionWomen:    "women",
    collectionSneakers: "sneakers",
  };

  Object.entries(collectionMap).forEach(([elId, category]) => {
    const el = document.getElementById(elId);
    el?.addEventListener("click", () => {
      setActiveCategory(category);
    });
  });
}

function initSortTabs() {
  const tabs = document.querySelectorAll(".sort-tab");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const category = tab.getAttribute("data-category");
      setActiveCategory(category);
    });
  });
}

function setActiveCategory(category) {
  if (!getHomeCategoryItems(category).length) return;
  activeCategory = category;

  document.querySelectorAll(".sort-tab").forEach((t) => {
    const isActive = t.getAttribute("data-category") === category;
    t.classList.toggle("active", isActive);
    t.setAttribute("aria-selected", String(isActive));
  });

  renderSkeletons();
  setTimeout(() => renderTrendingCards(category), 220);
}

function renderTrendingCards(category) {
  const grid = document.getElementById("trendingGrid");
  if (!grid) return;

  const items = getSortedByViews(category);
  const views = getViewStore();
  grid.innerHTML = "";

  items.forEach((item, index) => {
    const openCount = views[item.id] || 0;
    const card = buildCard(item, index + 1, openCount);
    card.addEventListener("click", () => recordView(item.id));
    grid.appendChild(card);
  });
}

function buildCard(item, rank, openCount) {
  const a = document.createElement("a");
  a.href = item.href;
  a.className = "trending-card";
  a.setAttribute("aria-label", `${item.name} — ${item.price}`);

  const rankLabel = openCount > 0
    ? `#${rank} Most Opened (${openCount})`
    : `#${rank} Most Selling`;

  a.innerHTML = `
    ${item.badge ? `<span class="trending-card-badge">${item.badge}</span>` : ""}
    <div class="trending-card-img-wrap">
      <img
        src="${item.image}"
        alt="${item.name}"
        class="trending-card-img"
        loading="lazy"
      >
    </div>
    <div class="trending-card-info">
      <span class="trending-card-rank">${rankLabel}</span>
      <p class="trending-card-name">${item.name}</p>
      <p class="trending-card-price">${item.price}</p>
    </div>
  `;

  const imgEl = a.querySelector(".trending-card-img");
  if (imgEl && item.fallback) {
    imgEl.addEventListener("error", () => {
      if (imgEl.dataset.fallbackApplied) return;
      imgEl.dataset.fallbackApplied = "true";
      imgEl.src = item.fallback;
    });
  }

  return a;
}

function renderSkeletons() {
  const grid = document.getElementById("trendingGrid");
  if (!grid) return;

  grid.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const skel = document.createElement("div");
    skel.className = "trending-skeleton";
    skel.setAttribute("aria-hidden", "true");
    skel.innerHTML = `
      <div class="skeleton-block skeleton-block--tall"></div>
      <div class="skeleton-block skeleton-block--line"></div>
      <div class="skeleton-block skeleton-block--short"></div>
    `;
    grid.appendChild(skel);
  }
}

function recordView(productId) {
  try {
    const views = getViewStore();
    views[productId] = (views[productId] || 0) + 1;
    localStorage.setItem(VIEWS_KEY, JSON.stringify(views));
  } catch {}
}

function getViewStore() {
  try {
    const raw = localStorage.getItem(VIEWS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function getSortedByViews(category) {
  const views = getViewStore();
  const items = getHomeCategoryItems(category);

  items.sort((a, b) => {
    const va = views[a.id] || 0;
    const vb = views[b.id] || 0;
    return vb - va;
  });

  return items.slice(0, 3);
}
