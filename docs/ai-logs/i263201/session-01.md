# COVEN E-Commerce Website — Project Work Report

> **Workspace:** `D:\IICT PROJECT\SE-D_Group05_Coven`  
> **Report Generated:** 2026-11-29  
> **Scope:** Completed and verified work across Sneakers, Men's Accessories, and Women's Accessories pages.

---

## 1. Women Accessories Page (Creation & Fixes)

### Features & Pages Created
- **Page & Assets:** Created [pages/women-accessories.html](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/pages/women-accessories.html), [css/women-accessories.css](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/css/women-accessories.css), and [js/women-accessories.js](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/js/women-accessories.js).
- **Catalog & Categories:** Implemented 10 products across 5 categories (2 per category):
  - **Handbags:** Structured Cherry Tote, Quilted Chain Crossbody
  - **Jewelry:** Sculpted Gold Hoops, Layered Pearl Necklace
  - **Sunglasses:** Noir Cat-Eye Sunglasses, Tortoiseshell Oval Frames
  - **Hair Accessories:** Mulberry Silk Scrunchie Trio, Pearl Acetate Claw Clip
  - **Cosmetic Bags:** Blush Quilted Cosmetic Pouch, Cherry Suede Cosmetic Roll
- **Interactive Functionality:** Category filter pills, live search, sorting, Quick View modal, contact/account modals, toast notifications, and a persistent shopping cart (`coven_women_accessories_cart` in `localStorage`).

### Design Decisions Applied
- Layered `css/women-accessories.css` on top of the shared `css/sneakers.css` base styles to maintain consistent typography, spacing, header, footer, modals, and the COVEN colour palette (`#241419`, `#6E263B`, `#B64D61`, `#E9D5CC`, `#FAF3EA`).
- Used `wa-` prefixed CSS classes to keep page-specific styles isolated from `sneakers.css` and `men-accessories.css`.

### Bugs Fixed
- Corrected broken image references in `js/women-accessories.js` and `pages/women-accessories.html` to point to the actual `.jpg` files in `images/women-accessories/`:
  - `pearl-acetate-claw-clip.jpg`
  - `layered-pearl-necklace.jpg`
  - `hero-women-accessories.jpg`
  - `blush-quilted-cosmetic-pouch.jpg`
  - `cherry-suede-cosmetic-roll.jpg`

---

## 2. Brand-Information Cards Across Category Pages

### Features & Pages Modified
- Updated the three brand-information cards on each category page with distinct, category-specific copy while preserving the existing layout, spacing, and visual styling:
  - **[pages/sneakers.html](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/pages/sneakers.html):** *Street-Ready Style*, *Everyday Comfort*, *Nationwide Delivery*
  - **[pages/men-accessories.html](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/pages/men-accessories.html):** *Refined Essentials*, *Made for Versatility*, *Nationwide Delivery*
  - **[pages/women-accessories.html](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/pages/women-accessories.html):** *Elevated Details*, *Style Your Way*, *Nationwide Delivery*

---

## 3. Shop Dropdown Navigation Correction

### Features & Pages Modified
- Updated the Shop dropdown menu in [pages/sneakers.html](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/pages/sneakers.html), [pages/men-accessories.html](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/pages/men-accessories.html), and [pages/women-accessories.html](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/pages/women-accessories.html).

### Bugs Fixed & Design Decisions
- Removed unbuilt categories (*Jackets & Outerwear*, *Lower Wear*) and their *Soon* badges from the dropdown across all three pages.
- Standardized the dropdown to contain only the three existing store pages: **Sneakers**, **Men Accessories**, and **Women Accessories**.
- Preserved `dropdown-link--current` and `aria-current="page"` active-page styling on each respective page.

---

## 4. Sneakers Page Refinement

### Price Adjustments
- Updated all 8 existing sneaker prices in [js/sneakers.js](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/js/sneakers.js) (reflected across product cards, Quick View modal, and cart):
  - Nike Mercurial Superfly CR7: **Rs. 19,500**
  - Adidas F50 Messi: **Rs. 20,000**
  - Puma Future Neymar Jr.: **Rs. 18,500**
  - Air Jordan 4 Retro Bred: **Rs. 18,000**
  - Adidas Green Stripe Runner: **Rs. 10,500**
  - Nike Air Zoom Runner: **Rs. 12,000**
  - Puma Court Low: **Rs. 11,000**
  - ASICS FF Blast+ Runner: **Rs. 14,500**
- Added automatic `localStorage` cart synchronization in `js/sneakers.js` so any previously cached cart items update to the new catalog prices.

### New Balance Additions
- Added two New Balance models to `SNEAKERS` in [js/sneakers.js](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/js/sneakers.js) with fixed colourways, UK sizes (`6`–`11`), Quick View, and Add to Cart support:
  - **New Balance 1906R** — *Silver Metallic / Sea Salt / New Spruce* — **Rs. 16,500** ([new-balance-1906r.jpg](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/images/sneakers/new-balance-1906r.jpg))
  - **New Balance 530** — *White / Silver* — **Rs. 13,500** ([new-balance-530.jpg](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/images/sneakers/new-balance-530.jpg))

### Hero Section Layout & Styling
- Refined the hero section in [pages/sneakers.html](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/pages/sneakers.html) and [css/sneakers.css](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/css/sneakers.css):
  - Preserved the existing hero image ([hero-sneaker.png](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/images/sneakers/hero-sneaker.png)).
  - Rebalanced the `.hero-grid` (`1.12fr 0.88fr`), refined `.hero-title` typography, styled `.hero-eyebrow` as a subtle pill badge, and added the `.hero-floating-tag` editorial label.
  - Updated the highlight strip to reflect *10 Curated Silhouettes*, *UK 6 – UK 11 Sizing*, and *Free Delivery Over Rs. 25,000*.
  - Preserved breadcrumb navigation, *Explore Collection* anchor link, and *UK Size Guide* modal trigger.

---

## 5. Summary of Files Created or Modified

### Created
- [pages/women-accessories.html](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/pages/women-accessories.html)
- [css/women-accessories.css](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/css/women-accessories.css)
- [js/women-accessories.js](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/js/women-accessories.js)
- [images/sneakers/new-balance-1906r.jpg](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/images/sneakers/new-balance-1906r.jpg)
- [images/sneakers/new-balance-530.jpg](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/images/sneakers/new-balance-530.jpg)
- [antigravity-chat-export.md](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/antigravity-chat-export.md)

### Modified
- [pages/sneakers.html](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/pages/sneakers.html)
- [css/sneakers.css](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/css/sneakers.css)
- [js/sneakers.js](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/js/sneakers.js)
- [pages/men-accessories.html](file:///D:/IICT%20PROJECT/SE-D_Group05_Coven/pages/men-accessories.html)
