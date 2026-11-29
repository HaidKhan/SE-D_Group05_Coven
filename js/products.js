/* ==========================================================================
   Coven Streetwear — Shared Product Catalogue  (js/products.js)
   Owner: Haid (26-3163) — single source of truth for all 54 products.

   Functions exported as plain globals (no ES modules):
   -------------------------------------------------------
   getProductById(id)          → product object or undefined
   getProductsByCategory(cat)  → array of products in that category
   getFeaturedProducts()       → array of products where featured === true
   formatPrice(amount)         → string e.g. "PKR 6,500"
   getImageSrc(product)        → correct image path for the current page
   getProductUrl(id)           → correct link to productpage.html?id=<id>

   Category names (exact, used as filter keys):
     men | women | accessoriesmen | accessorieswomen | sneakers
   ========================================================================== */

/* ------------------------------------------------------------------
   Helper: detect whether the current page is inside pages/
   (pages/ need "../" in front of root-relative paths; index.html doesn't)
   ------------------------------------------------------------------ */
function _covenInPagesDir() {
  return window.location.pathname.indexOf("/pages/") !== -1;
}

/* ------------------------------------------------------------------
   PRODUCTS — global catalogue (54 items: 12 men, 12 women,
   10 accessoriesmen, 10 accessorieswomen, 10 sneakers)
   All image paths are root-relative; use getImageSrc(product) to
   resolve the correct path from any page.
   ------------------------------------------------------------------ */
var PRODUCTS = [
  /* ================================================================
     MEN (12)
     ================================================================ */
  {
    id:          "men-shadow-hoodie",
    name:        "Shadow Hoodie",
    price:       7500,
    category:    "men",
    image:       "Coven Selected Images/Men/hoodie1.webp",
    imageAlt:    "Heavyweight dark-wine boxy hoodie for men",
    sizes:       ["S", "M", "L", "XL"],
    description: "A structured boxy-fit hoodie in heavyweight cotton with a dropped shoulder and wine-toned finish.",
    featured:    true
  },
  {
    id:          "men-dusk-tee",
    name:        "Dusk Graphic Tee",
    price:       3200,
    category:    "men",
    image:       "Coven Selected Images/Men/tshirt1.webp",
    imageAlt:    "Oversized graphic tee in sun-washed cream for men",
    sizes:       ["S", "M", "L", "XL"],
    description: "An oversized sun-washed crew-neck tee screen-printed with Coven's signature dusk motif.",
    featured:    false
  },
  {
    id:          "men-cargo-trousers",
    name:        "Cargo Trousers",
    price:       6800,
    category:    "men",
    image:       "Coven Selected Images/Men/pant1.webp",
    imageAlt:    "Wide-fit utility cargo trousers for men",
    sizes:       ["S", "M", "L", "XL"],
    description: "Wide-fit utility trousers with two side cargo pockets and an elasticated back waist.",
    featured:    false
  },
  {
    id:          "men-heavy-overshirt",
    name:        "Heavy Overshirt",
    price:       8500,
    category:    "men",
    image:       "Coven Selected Images/Men/jackte1.webp",
    imageAlt:    "Heavyweight flannel overshirt for men in dark wine",
    sizes:       ["S", "M", "L", "XL"],
    description: "A boxy-cut heavyweight flannel overshirt designed to be worn open or buttoned as a light jacket.",
    featured:    true
  },
  {
    id:          "men-cherry-hoodie",
    name:        "Cherry Hoodie",
    price:       7800,
    category:    "men",
    image:       "Coven Selected Images/Men/hoodie2.webp",
    imageAlt:    "Heavyweight cherry fleece pullover hoodie for men",
    sizes:       ["S", "M", "L", "XL"],
    description: "Heavyweight cherry fleece pullover hoodie with a boxy silhouette.",
    featured:    false
  },
  {
    id:          "men-archive-tee",
    name:        "Archive Graphic Tee",
    price:       3500,
    category:    "men",
    image:       "Coven Selected Images/Men/tshirt2.webp",
    imageAlt:    "Dark wine Archive No. 04 graphic tee for men",
    sizes:       ["S", "M", "L", "XL"],
    description: "Dark wine Archive No. 04 heavyweight graphic tee with a relaxed fit.",
    featured:    false
  },
  {
    id:          "men-varsity-bomber",
    name:        "Varsity Bomber",
    price:       13500,
    category:    "men",
    image:       "Coven Selected Images/Men/jacket2.webp",
    imageAlt:    "Cherry and ivory varsity bomber jacket for men",
    sizes:       ["S", "M", "L", "XL"],
    description: "Cherry and ivory varsity bomber jacket with structured ribbed trim.",
    featured:    true
  },
  {
    id:          "men-utility-vest",
    name:        "Wide-Leg Utility Pants",
    price:       7200,
    category:    "men",
    image:       "Coven Selected Images/Men/pant2.webp",
    imageAlt:    "Black wide-leg utility trousers for men",
    sizes:       ["S", "M", "L", "XL"],
    description: "Relaxed wide-leg utility trousers with a clean everyday fit.",
    featured:    false
  },
  {
    id:          "men-studio-zip-hoodie",
    name:        "Studio Zip Hoodie",
    price:       8200,
    category:    "men",
    image:       "Coven Selected Images/Men/hoodie3.webp",
    imageAlt:    "Ivory full-zip boxy hoodie for men",
    sizes:       ["S", "M", "L", "XL"],
    description: "Ivory full-zip boxy hoodie crafted from heavyweight studio fleece.",
    featured:    false
  },
  {
    id:          "men-rose-tee",
    name:        "Rose Emblem Tee",
    price:       3400,
    category:    "men",
    image:       "Coven Selected Images/Men/tshirt3.webp",
    imageAlt:    "Rose red Graphic Society emblem tee for men",
    sizes:       ["S", "M", "L", "XL"],
    description: "Rose red Graphic Society emblem tee in soft combed cotton.",
    featured:    false
  },
  {
    id:          "men-workwear-jacket",
    name:        "Workwear Jacket",
    price:       11800,
    category:    "men",
    image:       "Coven Selected Images/Men/jacket3.webp",
    imageAlt:    "Dark wine cropped canvas workwear jacket for men",
    sizes:       ["S", "M", "L", "XL"],
    description: "Dark wine cropped canvas workwear jacket with durable contrast stitching.",
    featured:    false
  },
  {
    id:          "men-carpenter-pants",
    name:        "Carpenter Twill Pants",
    price:       7000,
    category:    "men",
    image:       "Coven Selected Images/Men/pant3.webp",
    imageAlt:    "Cherry double-knee carpenter twill trousers for men",
    sizes:       ["S", "M", "L", "XL"],
    description: "Cherry double-knee carpenter twill trousers with utility loop detailing.",
    featured:    false
  },

  /* ================================================================
     WOMEN (12)
     ================================================================ */
  {
    id:          "women-boxy-hoodie",
    name:        "Boxy Hoodie",
    price:       7200,
    category:    "women",
    image:       "Coven Selected Images/Women/hoodie1.webp",
    imageAlt:    "Structured boxy-fit hoodie for women in blush",
    sizes:       ["S", "M", "L", "XL"],
    description: "A cropped boxy hoodie in a blush-cream colourway with a kangaroo pocket and ribbed cuffs.",
    featured:    true
  },
  {
    id:          "women-coven-tee",
    name:        "Coven Logo Tee",
    price:       2900,
    category:    "women",
    image:       "Coven Selected Images/Women/wshirt1.webp",
    imageAlt:    "Women's relaxed-fit Coven logo tee in ivory",
    sizes:       ["S", "M", "L", "XL"],
    description: "A relaxed-fit ivory tee with a tonal Coven wordmark printed across the chest.",
    featured:    false
  },
  {
    id:          "women-wide-leg-trousers",
    name:        "Wide-Leg Trousers",
    price:       6500,
    category:    "women",
    image:       "Coven Selected Images/Women/pant1.webp",
    imageAlt:    "High-rise wide-leg trousers for women",
    sizes:       ["S", "M", "L", "XL"],
    description: "High-rise wide-leg trousers in a soft blush twill with side seam pockets.",
    featured:    false
  },
  {
    id:          "women-utility-jacket",
    name:        "Utility Jacket",
    price:       11500,
    category:    "women",
    image:       "Coven Selected Images/Women/jacket1.jpg",
    imageAlt:    "Oversized women's utility jacket in dark wine",
    sizes:       ["S", "M", "L", "XL"],
    description: "An oversized utility jacket with four front pockets and a structured collar in dark wine.",
    featured:    false
  },
  {
    id:          "women-wine-pullover",
    name:        "Wine Cropped Hoodie",
    price:       7400,
    category:    "women",
    image:       "Coven Selected Images/Women/hoodie2.webp",
    imageAlt:    "Cropped cherry fleece pullover hoodie for women",
    sizes:       ["S", "M", "L", "XL"],
    description: "Cropped cherry fleece pullover hoodie with dropped shoulders.",
    featured:    false
  },
  {
    id:          "women-studio-baby-tee",
    name:        "Studio Crest Tee",
    price:       3100,
    category:    "women",
    image:       "Coven Selected Images/Women/shirt2.webp",
    imageAlt:    "Dark wine Studio No. 01 crest tee for women",
    sizes:       ["S", "M", "L", "XL"],
    description: "Dark wine Studio No. 01 crest tee with a tailored everyday fit.",
    featured:    false
  },
  {
    id:          "women-cropped-trench",
    name:        "Cropped Studio Trench",
    price:       12800,
    category:    "women",
    image:       "Coven Selected Images/Women/jacket2.webp",
    imageAlt:    "Ivory double-breasted cropped trench jacket for women",
    sizes:       ["S", "M", "L", "XL"],
    description: "Ivory double-breasted cropped trench jacket with structured lapels.",
    featured:    true
  },
  {
    id:          "women-cargo-skirt",
    name:        "Straight-Leg Utility Pants",
    price:       6200,
    category:    "women",
    image:       "Coven Selected Images/Women/pant2.webp",
    imageAlt:    "Black straight-leg utility trousers for women",
    sizes:       ["S", "M", "L", "XL"],
    description: "Relaxed straight-leg utility trousers with a clean everyday fit.",
    featured:    false
  },
  {
    id:          "women-rose-zip-hoodie",
    name:        "Rose Zip Hoodie",
    price:       7800,
    category:    "women",
    image:       "Coven Selected Images/Women/hoodie3.webp",
    imageAlt:    "Rose red cropped zip hoodie for women",
    sizes:       ["S", "M", "L", "XL"],
    description: "Rose red cropped zip hoodie in heavyweight brushed fleece.",
    featured:    false
  },
  {
    id:          "women-blush-oversized-tee",
    name:        "Blush Atelier Tee",
    price:       3300,
    category:    "women",
    image:       "Coven Selected Images/Women/shirt3.webp",
    imageAlt:    "Rose blush Atelier graphic tee for women",
    sizes:       ["S", "M", "L", "XL"],
    description: "Rose blush Atelier graphic tee cut with an oversized drape.",
    featured:    false
  },
  {
    id:          "women-cherry-bomber",
    name:        "Cherry Cropped Bomber",
    price:       11900,
    category:    "women",
    image:       "Coven Selected Images/Women/jacket3.webp",
    imageAlt:    "Cherry and rose cropped bomber jacket for women",
    sizes:       ["S", "M", "L", "XL"],
    description: "Cherry and rose cropped bomber jacket with ribbed cuffs and hem.",
    featured:    false
  },
  {
    id:          "women-parachute-pants",
    name:        "Parachute Utility Pants",
    price:       6900,
    category:    "women",
    image:       "Coven Selected Images/Women/pant3.webp",
    imageAlt:    "Cherry relaxed drawstring parachute trousers for women",
    sizes:       ["S", "M", "L", "XL"],
    description: "Cherry relaxed drawstring parachute trousers with articulated knees.",
    featured:    false
  },

  /* ================================================================
     MEN'S ACCESSORIES (10)
     ================================================================ */
  {
    id:          "watch-01",
    name:        "Classic Silver Watch",
    price:       8500,
    category:    "accessoriesmen",
    subCategory: "Watches",
    material:    "Stainless Steel / Mineral Crystal",
    isNew:       false,
    image:       "images/men-accessories/classic-silver-watch.jpg",
    imageAlt:    "Classic silver stainless-steel dress watch with white dial on a dark surface",
    sizes:       ["One size"],
    description: "Timeless silver-tone dress watch with 40 mm brushed steel case, white dial, and a hand-stitched leather strap.",
    featured:    false
  },
  {
    id:          "watch-02",
    name:        "Black Chronograph",
    price:       12500,
    category:    "accessoriesmen",
    subCategory: "Watches",
    material:    "PVD Black Steel / Sapphire Crystal",
    isNew:       true,
    image:       "images/men-accessories/black-chronograph.jpg",
    imageAlt:    "Black PVD chronograph watch with sub-dials on dark background",
    sizes:       ["One size"],
    description: "Bold 44 mm black PVD chronograph with sapphire crystal, luminous hands, and a durable vulcanized rubber strap.",
    featured:    true
  },
  {
    id:          "wallet-01",
    name:        "Executive Bifold Wallet",
    price:       3500,
    category:    "accessoriesmen",
    subCategory: "Wallets",
    material:    "Full-Grain Italian Leather",
    isNew:       false,
    image:       "images/men-accessories/executive-bifold-wallet.jpg",
    imageAlt:    "Executive dark-brown full-grain leather bifold wallet open showing card slots",
    sizes:       ["One size"],
    description: "Hand-stitched Italian calfskin bifold with 8 card slots, 2 currency sections and built-in RFID blocking.",
    featured:    false
  },
  {
    id:          "wallet-02",
    name:        "Slim Leather Cardholder",
    price:       2200,
    category:    "accessoriesmen",
    subCategory: "Wallets",
    material:    "Pebbled Genuine Leather",
    isNew:       true,
    image:       "images/men-accessories/slim-leather-cardholder.jpg",
    imageAlt:    "Slim minimalist pebbled-leather cardholder wallet in charcoal",
    sizes:       ["One size"],
    description: "Ultra-slim pebbled leather cardholder holds up to 6 cards with a centre cash slot — fits any front pocket.",
    featured:    false
  },
  {
    id:          "sunglass-01",
    name:        "Classic Aviator",
    price:       3000,
    category:    "accessoriesmen",
    subCategory: "Sunglasses",
    material:    "Metal Frame / Polarized UV400",
    isNew:       false,
    image:       "images/men-accessories/classic-aviator.jpg",
    imageAlt:    "Classic gold-frame aviator sunglasses with green polarized lenses",
    sizes:       ["One size"],
    description: "Iconic double-bridge aviator in polished gold with CR-39 polarized gradient lenses and silicone nose pads.",
    featured:    false
  },
  {
    id:          "sunglass-02",
    name:        "Black Wayfarer",
    price:       2500,
    category:    "accessoriesmen",
    subCategory: "Sunglasses",
    material:    "Matte Acetate / UV400 Lenses",
    isNew:       true,
    image:       "images/men-accessories/black-wayfarer.jpg",
    imageAlt:    "Matte black acetate wayfarer sunglasses with dark lenses",
    sizes:       ["One size"],
    description: "Hand-finished matte black acetate wayfarer frame with UV400-rated lenses and spring-loaded steel hinges.",
    featured:    false
  },
  {
    id:          "perfume-01",
    name:        "Oud Noir",
    price:       4500,
    category:    "accessoriesmen",
    subCategory: "Perfumes",
    material:    "100 ml EDP — Oud, Leather, Amber",
    isNew:       false,
    image:       "images/men-accessories/oud-noir.jpg",
    imageAlt:    "Oud Noir eau de parfum bottle with dark glass and gold cap",
    sizes:       ["One size"],
    description: "Deep and magnetic fragrance built on rare oud, smoky leather and warm amber — a commanding evening signature.",
    featured:    false
  },
  {
    id:          "perfume-02",
    name:        "Fresh Blue Eau de Parfum",
    price:       3500,
    category:    "accessoriesmen",
    subCategory: "Perfumes",
    material:    "75 ml EDT — Bergamot, Vetiver, Cedar",
    isNew:       true,
    image:       "images/men-accessories/fresh-blue-perfume.jpg",
    imageAlt:    "Fresh Blue cologne bottle with clean geometric design",
    sizes:       ["One size"],
    description: "Bright aquatic EDT with Calabrian bergamot, Haitian vetiver and Atlas cedarwood — the perfect daytime companion.",
    featured:    false
  },
  {
    id:          "belt-01",
    name:        "Classic Black Leather Belt",
    price:       2500,
    category:    "accessoriesmen",
    subCategory: "Belts",
    material:    "Full-Grain Calfskin / Brass Buckle",
    isNew:       false,
    image:       "images/men-accessories/black-leather-belt.jpg",
    imageAlt:    "Classic black full-grain calfskin dress belt with polished brass pin buckle",
    sizes:       ["One size"],
    description: "32 mm black calfskin belt with hand-polished brass pin buckle and clean edge-stitching — a wardrobe essential.",
    featured:    false
  },
  {
    id:          "belt-02",
    name:        "Brown Leather Belt",
    price:       2800,
    category:    "accessoriesmen",
    subCategory: "Belts",
    material:    "Vegetable-Tanned Leather / Silver Buckle",
    isNew:       true,
    image:       "images/men-accessories/brown-leather-belt.jpg",
    imageAlt:    "Rich brown vegetable-tanned leather belt with brushed silver buckle",
    sizes:       ["One size"],
    description: "Reversible cognac leather belt in vegetable-tanned hide with a rotating brushed-silver buckle for two looks in one.",
    featured:    false
  },

  /* ================================================================
     WOMEN'S ACCESSORIES (10)
     ================================================================ */
  {
    id:          "handbag-01",
    name:        "Structured Cherry Tote",
    price:       9500,
    category:    "accessorieswomen",
    subCategory: "Handbags",
    material:    "Full-Grain Pebble Leather / Gold Hardware",
    isNew:       false,
    image:       "images/women-accessories/structured-tote-bag.jpg",
    imageAlt:    "Structured cherry-burgundy leather tote handbag with subtle gold hardware",
    sizes:       ["One size"],
    description: "Architectural cherry leather tote with reinforced top handles, magnetic closure and interior zip pocket.",
    featured:    true
  },
  {
    id:          "handbag-02",
    name:        "Quilted Chain Crossbody",
    price:       7800,
    category:    "accessorieswomen",
    subCategory: "Handbags",
    material:    "Quilted Calfskin / Gold Chain Strap",
    isNew:       true,
    image:       "images/women-accessories/quilted-crossbody-bag.jpg",
    imageAlt:    "Black quilted calfskin crossbody bag with delicate gold chain strap",
    sizes:       ["One size"],
    description: "Diamond-quilted calfskin crossbody finished with a convertible gold chain strap and satin-lined interior.",
    featured:    false
  },
  {
    id:          "jewelry-01",
    name:        "Sculpted Gold Hoops",
    price:       3200,
    category:    "accessorieswomen",
    subCategory: "Jewelry",
    material:    "18k Gold-Plated Recycled Brass",
    isNew:       false,
    image:       "images/women-accessories/sculpted-gold-hoops.jpg",
    imageAlt:    "Sculpted 18k gold-plated chunky hoop earrings on travertine stone",
    sizes:       ["One size"],
    description: "Lightweight hollow-form sculpted hoops with tarnish-resistant 18k gold plating and secure hinge clasps.",
    featured:    false
  },
  {
    id:          "jewelry-02",
    name:        "Layered Pearl Necklace",
    price:       4500,
    category:    "accessorieswomen",
    subCategory: "Jewelry",
    material:    "18k Gold Vermeil / Freshwater Pearl",
    isNew:       true,
    image:       "images/women-accessories/layered-pearl-necklace.jpg",
    imageAlt:    "Delicate layered gold chain necklace with natural freshwater pearl pendant",
    sizes:       ["One size"],
    description: "Two-tier fine box chain set with a natural baroque freshwater pearl pendant and adjustable lobster clasp.",
    featured:    false
  },
  {
    id:          "sunglass-w01",
    name:        "Noir Cat-Eye Sunglasses",
    price:       3400,
    category:    "accessorieswomen",
    subCategory: "Sunglasses",
    material:    "Italian Acetate / UV400 Polarized",
    isNew:       true,
    image:       "images/women-accessories/cat-eye-sunglasses.jpg",
    imageAlt:    "Sleek black acetate cat-eye sunglasses with dark polarized lenses",
    sizes:       ["One size"],
    description: "Sharp sculptural cat-eye silhouette in hand-polished black acetate with 100% UV400 polarized lenses.",
    featured:    false
  },
  {
    id:          "sunglass-w02",
    name:        "Tortoiseshell Oval Frames",
    price:       2900,
    category:    "accessorieswomen",
    subCategory: "Sunglasses",
    material:    "Hand-Polished Acetate / UV400 Lenses",
    isNew:       false,
    image:       "images/women-accessories/tortoiseshell-oval-sunglasses.jpg",
    imageAlt:    "Vintage tortoiseshell oval sunglasses with warm amber-brown lenses",
    sizes:       ["One size"],
    description: "Slim 90s-inspired oval frames in warm tortoiseshell acetate paired with amber-tinted UV400 lenses.",
    featured:    false
  },
  {
    id:          "hair-01",
    name:        "Mulberry Silk Scrunchie Trio",
    price:       1800,
    category:    "accessorieswomen",
    subCategory: "Hair Accessories",
    material:    "100% 22-Momme Mulberry Silk",
    isNew:       false,
    image:       "images/women-accessories/silk-satin-scrunchie-set.jpg",
    imageAlt:    "Trio of mulberry silk scrunchies in cherry burgundy, dusty rose and ivory",
    sizes:       ["One size"],
    description: "Set of three crease-free 22-momme mulberry silk scrunchies in COVEN's signature cherry, rose and ivory tones.",
    featured:    false
  },
  {
    id:          "hair-02",
    name:        "Pearl Acetate Claw Clip",
    price:       1500,
    category:    "accessorieswomen",
    subCategory: "Hair Accessories",
    material:    "Cellulose Acetate / Faux Pearl Inlay",
    isNew:       true,
    image:       "images/women-accessories/pearl-acetate-claw-clip.jpg",
    imageAlt:    "Ivory cellulose acetate hair claw clip inlaid with subtle pearls",
    sizes:       ["One size"],
    description: "Extra-grip French-style claw clip carved from plant-based ivory acetate and accented with luminous pearl inlays.",
    featured:    false
  },
  {
    id:          "cosmetic-01",
    name:        "Blush Quilted Cosmetic Pouch",
    price:       2800,
    category:    "accessorieswomen",
    subCategory: "Cosmetic Bags",
    material:    "Vegan Leather / Gold Hardware",
    isNew:       true,
    colors:      ["Blush", "Ivory", "Dusty Rose"],
    image:       "images/women-accessories/blush-quilted-cosmetic-pouch.jpg",
    imageAlt:    "Chic quilted blush-pink vegan leather cosmetic pouch with gold zip",
    sizes:       ["One size"],
    description: "Structured quilted pouch in blush vegan leather with a gold-tone zip, charm detail and plush satin lining — fits full-size makeup essentials.",
    featured:    false
  },
  {
    id:          "cosmetic-02",
    name:        "Cherry Suede Cosmetic Roll",
    price:       3500,
    category:    "accessorieswomen",
    subCategory: "Cosmetic Bags",
    material:    "Vegan Suede / Blush Satin Ribbon",
    isNew:       false,
    colors:      ["Cherry", "Dark Wine"],
    image:       "images/women-accessories/cherry-suede-cosmetic-roll.jpg",
    imageAlt:    "Sleek deep cherry-burgundy vegan suede cosmetic roll tied with blush satin ribbon",
    sizes:       ["One size"],
    description: "Luxe travel roll in cherry vegan suede with four brush loops, two zip pockets and a removable blush satin ribbon tie.",
    featured:    false
  },

  /* ================================================================
     SNEAKERS (10)
     ================================================================ */
  {
    id:          "coven-apex-low",
    name:        "Nike Mercurial Superfly CR7",
    price:       19500,
    category:    "sneakers",
    subCategory: "Low-Top",
    colorway:    "Metallic Gold / White",
    badge:       "CR7 Signature",
    badgeStyle:  "cherry",
    image:       "images/sneakers/sneaker-apex-low.png",
    imageAlt:    "Nike Mercurial Superfly CR7 Cristiano Ronaldo signature shoe in metallic gold and white",
    sizes:       ["6", "7", "8", "9", "10", "11"],
    description: "Cristiano Ronaldo signature edition featuring a textured metallic gold upper, white laces, and sculpted gold stud plate.",
    featured:    true
  },
  {
    id:          "coven-nocturne-high",
    name:        "Adidas F50 Messi",
    price:       20000,
    category:    "sneakers",
    subCategory: "Low-Top",
    colorway:    "White / Sky Blue / Gold",
    badge:       "Messi Signature",
    badgeStyle:  "cherry",
    image:       "images/sneakers/sneaker-nocturne-high.png",
    imageAlt:    "Adidas F50 Messi Lionel Messi signature shoe in white, sky blue, and metallic gold",
    sizes:       ["7", "8", "9", "10", "11"],
    description: "Lionel Messi signature edition crafted in crisp white with sky blue accents, metallic gold stripes, and an iridescent soleplate.",
    featured:    false
  },
  {
    id:          "coven-velvet-runner",
    name:        "Puma Future Neymar Jr.",
    price:       18500,
    category:    "sneakers",
    subCategory: "Runners",
    colorway:    "Yellow / Orange / Teal Green",
    badge:       "Neymar Signature",
    badgeStyle:  "rose",
    image:       "images/sneakers/sneaker-velvet-runner.png",
    imageAlt:    "Puma Future Neymar Jr. signature shoe in yellow, orange, and teal green",
    sizes:       ["6", "7", "8", "9", "10"],
    description: "Neymar Jr. signature edition showcasing vibrant yellow and orange graphics with bold teal green Puma branding.",
    featured:    false
  },
  {
    id:          "coven-monolith-chunky",
    name:        "Air Jordan 4 Retro Bred",
    price:       18000,
    category:    "sneakers",
    subCategory: "High-Top",
    colorway:    "Black / Cement Grey / Fire Red",
    badge:       "Classic",
    badgeStyle:  "cherry",
    image:       "images/sneakers/sneaker-monolith-chunky.png",
    imageAlt:    "Air Jordan 4 Retro Bred sneaker in black suede with cement grey midsole and fire red outsole",
    sizes:       ["7", "8", "9", "10"],
    description: "Iconic mid-top basketball silhouette featuring black nubuck panels, breathable side netting, cement grey wings, and fire red accents.",
    featured:    true
  },
  {
    id:          "coven-solace-court",
    name:        "Adidas Green Stripe Runner",
    price:       10500,
    category:    "sneakers",
    subCategory: "Lifestyle / Retro Runner",
    colorway:    "White / Forest Green / Black",
    badge:       "",
    badgeStyle:  "",
    image:       "images/sneakers/sneaker-solace-court.png",
    imageAlt:    "Adidas retro mesh running sneaker in white with forest green overlays and black stripes",
    sizes:       ["6", "7", "8", "9", "10", "11"],
    description: "Retro-tech athletic runner combining breathable white mesh, forest green structural overlays, and black 3-stripes.",
    featured:    false
  },
  {
    id:          "coven-stride-knit",
    name:        "Nike Air Zoom Runner",
    price:       12000,
    category:    "sneakers",
    subCategory: "Runners",
    colorway:    "Black / Crimson Red",
    badge:       "",
    badgeStyle:  "",
    image:       "images/sneakers/sneaker-stride-knit.png",
    imageAlt:    "Nike Air Zoom running sneaker in black mesh with crimson red cushioning unit",
    sizes:       ["6", "7", "8", "9", "10", "11"],
    description: "Sleek black performance runner equipped with a responsive crimson red Zoom Air sole for high-impact daily comfort.",
    featured:    false
  },
  {
    id:          "coven-vanguard-low",
    name:        "Puma Court Low",
    price:       11000,
    category:    "sneakers",
    subCategory: "Court",
    colorway:    "White / Volt Yellow / Orange",
    badge:       "",
    badgeStyle:  "",
    image:       "images/sneakers/sneaker-vanguard-low.png",
    imageAlt:    "Puma Court Low sneaker in white and pale volt yellow with bright orange formstrip",
    sizes:       ["6", "7", "8", "9", "10"],
    description: "Low-profile court sneaker pairing white engineered mesh and pale volt yellow collar trim with an orange Puma formstrip.",
    featured:    false
  },
  {
    id:          "coven-eclipse-high",
    name:        "ASICS FF Blast+ Runner",
    price:       14500,
    category:    "sneakers",
    subCategory: "Runners",
    colorway:    "Royal Blue / Coral / Lime",
    badge:       "",
    badgeStyle:  "",
    image:       "images/sneakers/sneaker-eclipse-high.png",
    imageAlt:    "ASICS FF Blast+ running sneaker in royal blue mesh with coral orange midsole and lime accents",
    sizes:       ["7", "8", "9", "10", "11"],
    description: "Cushioned road runner featuring royal blue breathable mesh, coral FF Blast+ foam midsole, and lime green outsole details.",
    featured:    false
  },
  {
    id:          "coven-nb-1906r",
    name:        "New Balance 1906R",
    price:       16500,
    category:    "sneakers",
    subCategory: "Lifestyle / Retro Runner",
    colorway:    "Silver Metallic / Sea Salt / New Spruce",
    badge:       "New",
    badgeStyle:  "rose",
    image:       "images/sneakers/new-balance-1906r.jpg",
    imageAlt:    "New Balance 1906R retro runner sneaker in Silver Metallic, Sea Salt, and New Spruce",
    sizes:       ["6", "7", "8", "9", "10", "11"],
    description: "Heritage tech runner crafted with open-weave Sea Salt mesh, metallic silver cage overlays, New Spruce accents, and N-ergy cushioning.",
    featured:    false
  },
  {
    id:          "coven-nb-530",
    name:        "New Balance 530",
    price:       13500,
    category:    "sneakers",
    subCategory: "Lifestyle / Retro Runner",
    colorway:    "White / Silver",
    badge:       "New",
    badgeStyle:  "rose",
    image:       "images/sneakers/new-balance-530.jpg",
    imageAlt:    "New Balance 530 classic runner sneaker in White with Metallic Silver accents",
    sizes:       ["6", "7", "8", "9", "10", "11"],
    description: "Classic 90s running silhouette constructed with lightweight white mesh, metallic silver overlays, and responsive ABZORB cushioning.",
    featured:    false
  }
];

/* ------------------------------------------------------------------
   getProductById(id)
   Returns the product object whose id matches, or undefined.
   ------------------------------------------------------------------ */
function getProductById(id) {
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (PRODUCTS[i].id === id) return PRODUCTS[i];
  }
  return undefined;
}

/* ------------------------------------------------------------------
   getProductsByCategory(category)
   Returns an array of products in the given category.
   Valid categories: men | women | accessoriesmen | accessorieswomen | sneakers
   ------------------------------------------------------------------ */
function getProductsByCategory(category) {
  return PRODUCTS.filter(function (p) { return p.category === category; });
}

/* ------------------------------------------------------------------
   getFeaturedProducts()
   Returns all products where featured === true.
   ------------------------------------------------------------------ */
function getFeaturedProducts() {
  return PRODUCTS.filter(function (p) { return p.featured === true; });
}

/* ------------------------------------------------------------------
   formatPrice(amount)
   Formats a number as a PKR price string, e.g. "PKR 6,500".
   ------------------------------------------------------------------ */
function formatPrice(amount) {
  return "PKR " + Number(amount).toLocaleString("en-PK");
}

/* ------------------------------------------------------------------
   getImageSrc(product)
   Returns the correct image path for the page it is called from.
   Pages inside pages/ need "../" prepended to root-relative paths.
   ------------------------------------------------------------------ */
function getImageSrc(product) {
  return (_covenInPagesDir() ? "../" : "") + product.image;
}

/* ------------------------------------------------------------------
   getProductUrl(id)
   Returns the correct link to pages/productpage.html?id=<id>
   for the page it is called from.
   ------------------------------------------------------------------ */
function getProductUrl(id) {
  return (_covenInPagesDir() ? "" : "pages/") + "productpage.html?id=" + id;
}
