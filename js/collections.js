/* Coven collection pages: 12 unique products per collection. */
(function () {
  var EDIT_LABELS = {
    hoodies: "Hoodie Haven",
    tees: "Graphic Society",
    outerwear: "Outerwear Edit",
    utility: "The Utility Edit"
  };

  var PRODUCT_ORDER = {
    men: [
      "men-shadow-hoodie", "men-dusk-tee", "men-heavy-overshirt", "men-cargo-trousers",
      "men-cherry-hoodie", "men-archive-tee", "men-varsity-bomber", "men-utility-vest",
      "men-studio-zip-hoodie", "men-rose-tee", "men-workwear-jacket", "men-carpenter-pants"
    ],
    women: [
      "women-boxy-hoodie", "women-coven-tee", "women-utility-jacket", "women-wide-leg-trousers",
      "women-wine-pullover", "women-studio-baby-tee", "women-cropped-trench", "women-cargo-skirt",
      "women-rose-zip-hoodie", "women-blush-oversized-tee", "women-cherry-bomber", "women-parachute-pants"
    ]
  };

  var PRODUCT_IMAGES = {
    "men-shadow-hoodie": "hoodie1.webp",
    "men-cherry-hoodie": "hoodie2.webp",
    "men-studio-zip-hoodie": "hoodie3.webp",
    "men-dusk-tee": "tshirt1.webp",
    "men-archive-tee": "tshirt2.webp",
    "men-rose-tee": "tshirt3.webp",
    "men-heavy-overshirt": "jackte1.webp",
    "men-varsity-bomber": "jacket2.webp",
    "men-workwear-jacket": "jacket3.webp",
    "men-cargo-trousers": "pant1.webp",
    "men-utility-vest": "pant2.webp",
    "men-carpenter-pants": "pant3.webp",
    "women-boxy-hoodie": "hoodie1.webp",
    "women-wine-pullover": "hoodie2.webp",
    "women-rose-zip-hoodie": "hoodie3.webp",
    "women-coven-tee": "wshirt1.webp",
    "women-studio-baby-tee": "shirt2.webp",
    "women-blush-oversized-tee": "shirt3.webp",
    "women-utility-jacket": "jacket1.jpg",
    "women-cropped-trench": "jacket2.webp",
    "women-cherry-bomber": "jacket3.webp",
    "women-wide-leg-trousers": "pant1.webp",
    "women-cargo-skirt": "pant2.webp",
    "women-parachute-pants": "pant3.webp"
  };

  var EDIT_BY_ID = {
    "men-shadow-hoodie": "hoodies", "men-cherry-hoodie": "hoodies", "men-studio-zip-hoodie": "hoodies",
    "men-dusk-tee": "tees", "men-archive-tee": "tees", "men-rose-tee": "tees",
    "men-heavy-overshirt": "outerwear", "men-varsity-bomber": "outerwear", "men-workwear-jacket": "outerwear",
    "men-cargo-trousers": "utility", "men-utility-vest": "utility", "men-carpenter-pants": "utility",
    "women-boxy-hoodie": "hoodies", "women-wine-pullover": "hoodies", "women-rose-zip-hoodie": "hoodies",
    "women-coven-tee": "tees", "women-studio-baby-tee": "tees", "women-blush-oversized-tee": "tees",
    "women-utility-jacket": "outerwear", "women-cropped-trench": "outerwear", "women-cherry-bomber": "outerwear",
    "women-wide-leg-trousers": "utility", "women-cargo-skirt": "utility", "women-parachute-pants": "utility"
  };

  document.addEventListener("DOMContentLoaded", function () {
    var mainEl = document.querySelector("[data-collection-category]");
    if (!mainEl || typeof getProductById !== "function") return;

    var gender = mainEl.getAttribute("data-collection-category");
    var ids = PRODUCT_ORDER[gender] || [];
    var imageFolder = gender === "men" ? "Men" : "Women";
    var products = ids.map(function (id) {
      return getProductById(id);
    }).filter(Boolean);

    var grid = document.getElementById("collectionGrid");
    var count = document.getElementById("collectionCount");
    var pills = document.querySelectorAll(".category-pill");
    var viewEditBtn = document.getElementById("viewEditBtn");
    var activeEdit = "all";

    function renderGrid() {
      if (!grid) return;
      grid.innerHTML = products.map(function (product) {
        var key = EDIT_BY_ID[product.id] || "all";
        var image = getImageSrc(product);
        var featured = product.featured ? '<span class="product-featured-badge">Featured</span>' : "";
        return '<article class="product-card" data-edit="' + key + '">' +
          '<a href="' + getProductUrl(product.id) + '" class="product-card-link" aria-label="' + product.name + ' — ' + formatPrice(product.price) + '">' +
            '<div class="product-image-wrap">' +
              '<img src="' + image + '" alt="' + product.imageAlt + '" class="product-card-img" loading="lazy">' +
              '<span class="product-edit-badge">' + EDIT_LABELS[key] + '</span>' + featured +
            '</div>' +
            '<div class="product-card-body">' +
              '<h2 class="product-card-name">' + product.name + '</h2>' +
              '<p class="product-card-desc">' + product.description + '</p>' +
              '<div class="product-card-footer"><span class="product-card-price">' + formatPrice(product.price) + '</span>' +
              '<span class="product-card-cta">View Piece &rarr;</span></div>' +
            '</div>' +
          '</a></article>';
      }).join("");
    }

    function applyFilter() {
      pills.forEach(function (pill) {
        var selected = pill.getAttribute("data-edit") || "all";
        var isActive = selected === activeEdit;
        pill.classList.toggle("is-active", isActive);
        pill.setAttribute("aria-pressed", String(isActive));
      });

      var visibleCount = 0;
      grid.querySelectorAll(".product-card").forEach(function (card) {
        var isAll = activeEdit === "all";
        var matches = card.getAttribute("data-edit") === activeEdit;
        card.hidden = false;
        card.classList.toggle("is-filter-dimmed", !isAll && !matches);
        card.classList.toggle("is-filter-active", !isAll && matches);
        if (isAll || matches) visibleCount++;
      });

      if (count) {
        count.textContent = activeEdit === "all"
          ? products.length + " pieces"
          : visibleCount + " pieces — " + EDIT_LABELS[activeEdit];
      }
    }

    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        activeEdit = pill.getAttribute("data-edit") || "all";
        applyFilter();
      });
    });

    if (viewEditBtn) {
      viewEditBtn.addEventListener("click", function () {
        activeEdit = "all";
        applyFilter();
        var target = document.getElementById("collectionEdit");
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    }

    renderGrid();
    applyFilter();
  });
})();
