/* ==========================================================================
   Coven Streetwear — Home Page Logic
   Most Selling section: tab switching, localStorage view tracking,
   and product card rendering.

   ── HOW TEAMMATES POPULATE THIS ─────────────────────────────────────────
   Each branch owner adds their 3 top items to the PRODUCTS object below.

   • Branch i263187  → fill in products.men   (Men's Collection page)
   • Branch 126318   → fill in products.women (Women's Collection page)
   • Branch i263201  → fill in products.sneakers (Sneakers page)

   For each item set:
     id       : unique string key (used for view tracking in localStorage)
     name     : product display name
     price    : price string e.g. "Rs. 3,500"
     image    : path relative to index.html, e.g. "images/men-hoodie-1.jpg"
     href     : link to the product's page, e.g. "pages/men.html#product-id"
     badge    : optional label shown top-left e.g. "Best Seller" (or "" for none)
   ─────────────────────────────────────────────────────────────────────── */

const PRODUCTS = {
  men: [
    // ── BRANCH i263187 — fill these in ───────────────────────────────────
    {
      id:    "men-1",
      name:  "Heavyweight Oversized Hoodie",
      price: "Rs. 4,500",
      image: "images/hero-men.svg",
      href:  "pages/men.html",
      badge: "Best Seller",
    },
    {
      id:    "men-2",
      name:  "Boxy Graphic Tee — Archive",
      price: "Rs. 2,200",
      image: "images/hero-men.svg",
      href:  "pages/men.html",
      badge: "Top Pick",
    },
    {
      id:    "men-3",
      name:  "Cargo Utility Jogger",
      price: "Rs. 3,800",
      image: "images/hero-men.svg",
      href:  "pages/men.html",
      badge: "",
    },
  ],

  women: [
    // ── BRANCH 126318 — fill these in ────────────────────────────────────
    {
      id:    "women-1",
      name:  "Drop-Shoulder Fleece Zip-Up",
      price: "Rs. 4,200",
      image: "images/hero-women.svg",
      href:  "pages/womens.html",
      badge: "Best Seller",
    },
    {
      id:    "women-2",
      name:  "Wide-Leg Sweat Pant",
      price: "Rs. 3,100",
      image: "images/hero-women.svg",
      href:  "pages/womens.html",
      badge: "Top Pick",
    },
    {
      id:    "women-3",
      name:  "Cropped Layering Tee",
      price: "Rs. 1,900",
      image: "images/hero-women.svg",
      href:  "pages/womens.html",
      badge: "",
    },
  ],

  sneakers: [
    // ── BRANCH i263201 — fill these in ───────────────────────────────────
    {
      id:    "sneakers-1",
      name:  "Low-Top Canvas Court",
      price: "Rs. 6,500",
      image: "images/hero-sneakers.svg",
      href:  "pages/sneakers.html",
      badge: "Best Seller",
    },
    {
      id:    "sneakers-2",
      name:  "Chunky Sole Runner",
      price: "Rs. 8,900",
      image: "images/hero-sneakers.svg",
      href:  "pages/sneakers.html",
      badge: "Top Pick",
    },
    {
      id:    "sneakers-3",
      name:  "High-Top Suede Boot",
      price: "Rs. 7,200",
      image: "images/hero-sneakers.svg",
      href:  "pages/sneakers.html",
      badge: "",
    },
  ],
};

/* ── View tracking key ─────────────────────────────────────────────────── */
const VIEWS_KEY = "coven_product_views";

/* ── Active category (default: men) ───────────────────────────────────── */
let activeCategory = "men";

/* ══════════════════════════════════════════════════════════════════════════
   BOOT
   ══════════════════════════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  initCollectionLinks();
  initSortTabs();
  renderTrendingCards(activeCategory);
});

/* ── Track collection card clicks ─────────────────────────────────────── */
function initCollectionLinks() {
  const collectionMap = {
    collectionMen:      "men",
    collectionWomen:    "women",
    collectionSneakers: "sneakers",
  };

  Object.entries(collectionMap).forEach(([elId, category]) => {
    const el = document.getElementById(elId);
    el?.addEventListener("click", () => {
      // Switch the trending tab to match the collection the user clicked
      setActiveCategory(category);
    });
  });
}

/* ── Sort tabs ─────────────────────────────────────────────────────────── */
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

  // Update tab UI
  document.querySelectorAll(".sort-tab").forEach((t) => {
    const isActive = t.getAttribute("data-category") === category;
    t.classList.toggle("active", isActive);
    t.setAttribute("aria-selected", String(isActive));
  });

  // Show skeleton → then render
  renderSkeletons();
  setTimeout(() => renderTrendingCards(category), 220);
}

/* ══════════════════════════════════════════════════════════════════════════
   RENDER TRENDING CARDS
   ══════════════════════════════════════════════════════════════════════════ */
function renderTrendingCards(category) {
  const grid = document.getElementById("trendingGrid");
  if (!grid) return;

  const items = getSortedByViews(category);
  grid.innerHTML = "";

  items.forEach((item, index) => {
    const card = buildCard(item, index + 1);
    // Track views when card is clicked
    card.addEventListener("click", () => recordView(item.id));
    grid.appendChild(card);
  });
}

function buildCard(item, rank) {
  const a = document.createElement("a");
  a.href = item.href;
  a.className = "trending-card";
  a.setAttribute("aria-label", `${item.name} — ${item.price}`);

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
      <span class="trending-card-rank">#${rank} Most Selling</span>
      <p class="trending-card-name">${item.name}</p>
      <p class="trending-card-price">${item.price}</p>
    </div>
  `;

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

/* ══════════════════════════════════════════════════════════════════════════
   VIEW TRACKING — localStorage records how many times each product is opened.
   Items are sorted by view count descending so the most-opened rises to #1.
   ══════════════════════════════════════════════════════════════════════════ */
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
  const views    = getViewStore();
  const items    = [...(PRODUCTS[category] || [])];

  // Sort by view count descending; ties keep original order (index-stable)
  items.sort((a, b) => {
    const va = views[a.id] || 0;
    const vb = views[b.id] || 0;
    return vb - va;
  });

  return items.slice(0, 3);
}
