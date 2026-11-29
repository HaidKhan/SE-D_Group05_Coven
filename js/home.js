/* ==========================================================================
   Coven Streetwear — Home Page Logic
   Most Selling section: category sorting (Men / Women / Sneakers),
   localStorage view tracking, and dynamic top-3 product card rendering.

   Synced with teammate collection branches:
   • Branch i263187 → pages/men.html, pages/women.html, pages/productpage.html
   • Branch i263201 → pages/sneakers.html
   ========================================================================== */

const PRODUCTS = {
  men: [
    {
      id:       "men-shadow-hoodie",
      name:     "Shadow Hoodie",
      price:    "PKR 7,500",
      image:    "Coven Selected Images/Men/hoodie1.webp",
      fallback: "images/hero-men.svg",
      href:     "pages/productpage.html?id=men-shadow-hoodie",
      badge:    "Best Seller",
    },
    {
      id:       "men-heavy-overshirt",
      name:     "Heavy Overshirt",
      price:    "PKR 8,500",
      image:    "Coven Selected Images/Men/jackte1.webp",
      fallback: "images/hero-men.svg",
      href:     "pages/productpage.html?id=men-heavy-overshirt",
      badge:    "Top Pick",
    },
    {
      id:       "men-dusk-tee",
      name:     "Dusk Graphic Tee",
      price:    "PKR 3,200",
      image:    "Coven Selected Images/Men/tshirt1.webp",
      fallback: "images/hero-men.svg",
      href:     "pages/productpage.html?id=men-dusk-tee",
      badge:    "",
    },
    {
      id:       "men-cargo-trousers",
      name:     "Cargo Trousers",
      price:    "PKR 6,800",
      image:    "Coven Selected Images/Men/pant1.webp",
      fallback: "images/hero-men.svg",
      href:     "pages/productpage.html?id=men-cargo-trousers",
      badge:    "",
    },
  ],

  women: [
    {
      id:       "women-boxy-hoodie",
      name:     "Boxy Hoodie",
      price:    "PKR 7,200",
      image:    "Coven Selected Images/Women/hoodie1.webp",
      fallback: "images/hero-women.svg",
      href:     "pages/productpage.html?id=women-boxy-hoodie",
      badge:    "Best Seller",
    },
    {
      id:       "women-utility-jacket",
      name:     "Utility Jacket",
      price:    "PKR 11,500",
      image:    "Coven Selected Images/Women/jacket1.jpg",
      fallback: "images/hero-women.svg",
      href:     "pages/productpage.html?id=women-utility-jacket",
      badge:    "Top Pick",
    },
    {
      id:       "women-coven-tee",
      name:     "Coven Logo Tee",
      price:    "PKR 2,900",
      image:    "Coven Selected Images/Women/wshirt1.webp",
      fallback: "images/hero-women.svg",
      href:     "pages/productpage.html?id=women-coven-tee",
      badge:    "",
    },
    {
      id:       "women-wide-leg-trousers",
      name:     "Wide-Leg Trousers",
      price:    "PKR 6,500",
      image:    "Coven Selected Images/Women/pant1.webp",
      fallback: "images/hero-women.svg",
      href:     "pages/productpage.html?id=women-wide-leg-trousers",
      badge:    "",
    },
  ],

  sneakers: [
    {
      id:       "coven-apex-low",
      name:     "Nike Mercurial Superfly CR7",
      price:    "PKR 38,500",
      image:    "images/sneakers/sneaker-apex-low.png",
      fallback: "images/hero-sneakers.svg",
      href:     "pages/sneakers.html",
      badge:    "CR7 Signature",
    },
    {
      id:       "coven-nocturne-high",
      name:     "Adidas F50 Messi",
      price:    "PKR 39,500",
      image:    "images/sneakers/sneaker-nocturne-high.png",
      fallback: "images/hero-sneakers.svg",
      href:     "pages/sneakers.html",
      badge:    "Messi Signature",
    },
    {
      id:       "coven-velvet-runner",
      name:     "Puma Future Neymar Jr.",
      price:    "PKR 36,500",
      image:    "images/sneakers/sneaker-velvet-runner.png",
      fallback: "images/hero-sneakers.svg",
      href:     "pages/sneakers.html",
      badge:    "Neymar Signature",
    },
    {
      id:       "coven-monolith-chunky",
      name:     "Air Jordan 4 Retro Bred",
      price:    "PKR 23,500",
      image:    "images/sneakers/sneaker-monolith-chunky.png",
      fallback: "images/hero-sneakers.svg",
      href:     "pages/sneakers.html",
      badge:    "Classic",
    },
  ],
};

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
  if (!PRODUCTS[category]) return;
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
  const items = [...(PRODUCTS[category] || [])];

  items.sort((a, b) => {
    const va = views[a.id] || 0;
    const vb = views[b.id] || 0;
    return vb - va;
  });

  return items.slice(0, 3);
}
