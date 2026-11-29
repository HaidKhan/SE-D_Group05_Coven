# Coven — Streetwear Clothing Store

**CL1000 Introduction to Information & Communication Technologies, Fall 2026 · FAST-NUCES Islamabad · Section SE-D · Group 05**

Coven is a 15-page streetwear shop built with plain HTML, CSS and vanilla JavaScript. It has no framework, no backend and no database, and it is hosted on GitHub Pages. Products live in one shared JavaScript file, and the cart, discount code, accounts and orders are saved in the browser with `localStorage`.

## Links

| Resource | Link |
|---|---|
| Live website | https://haidkhan.github.io/SE-D_Group05_Coven/  |
| GitHub repository | https://github.com/HaidKhan/SE-D_Group05_Coven |
| User feedback form | https://forms.gle/GXjvTUcJogqy1wJbA |
| Prototype & Feedback Report | [docs/Prototype_and_Feedback_Report.pdf](docs/Prototype_and_Feedback_Report.pdf) |

## Team and pages

| Member | Roll number | Pages |
|---|---|---|
| Haid Khan | 26i-3163 | Cart (`pages/cart.html`), Checkout (`pages/checkout.html`), Order Confirmation (`pages/order.html`) |
| Abdul Rafay | 26i-3201 | Accessory-Men (`pages/men-accessories.html`), Accessory-Women (`pages/women-accessories.html`), Sneakers (`pages/sneakers.html`) |
| Aman Khan | 26i-3187 | Men Collection (`pages/men.html`), Women Collection (`pages/women.html`), Product Page (`pages/productpage.html`) |
| Muhammad Hassan | 26i-3193 | Login (`pages/login.html`), Sign Up (`pages/signup.html`), Account Info (`pages/account.html`) |
| Muhammad Bin Qasim | 26i-3059 | Home (`index.html`), About Us (`pages/about.html`), Contact Us (`pages/contact.html`) |

Every page shares the header and footer copied from `pages/about.html`, links `css/style.css` first and then its own stylesheet, and loads `js/main.js` for the menu and the header cart count.

## Features


| Feature | Category | Page | Member |
|---|---|---|---|
| Cart items and order summary rendered from product data | Data & Display | Cart | Haid Khan |
| Checkout form with required-field error messages | Forms & Input | Checkout | Haid Khan |
| Cart, discount code and last order saved in localStorage; the header count updates through the `cartchange` event | State & Memory | Cart, Checkout, Order Confirmation | Haid Khan |
| "Place this order?" confirmation popup; quantity controls | Interaction | Checkout, Cart | Haid Khan |
| Subtotal, discount (COVEN10), delivery fee, total and generated order number | Logic & Calculation | Cart, Checkout, Order Confirmation | Haid Khan |
| Mobile layout (media queries) and labelled form fields / live regions | Responsive & Accessible | Cart, Checkout, Order Confirmation | Haid Khan |
| Sneaker and accessory grids rendered from JavaScript product data | Data & Display | Sneakers, Accessory-Men, Accessory-Women | Abdul Rafay |
| Search box with validation message | Forms & Input | Sneakers, Accessory-Men, Accessory-Women | Abdul Rafay |
| Preferred size remembered between visits | State & Memory | Sneakers | Abdul Rafay |
| Quick-view popup, size guide popup, category and size filters, Reset Filters button | Interaction | Sneakers, Accessories | Abdul Rafay |
| Combined search + category + size filtering with an empty-state message | Logic & Calculation | Sneakers, Accessories | Abdul Rafay |
| Mobile layout (media queries) and accessible modals | Responsive & Accessible | Sneakers, Accessories | Abdul Rafay |
| Men and women collections rendered from `products.js` with a live piece count | Data & Display | Men Collection, Women Collection | Aman Khan |
| Product details loaded from the `?id=` link | Data & Display | Product Page | Aman Khan |
| Size selection with an inline error if no size is chosen | Forms & Input | Product Page | Aman Khan |
| Add to Cart writes to the shared cart in localStorage | State & Memory | Product Page | Aman Khan |
| Category pills, front/back image view, quantity stepper, "Added to your bag" confirmation | Interaction | Collections, Product Page | Aman Khan |
| Live total = price × quantity, limited to 1–10 | Logic & Calculation | Product Page | Aman Khan |
| Mobile layout (media queries) and aria labels | Responsive & Accessible | Collections, Product Page | Aman Khan |
| Account details and order history shown from saved data | Data & Display | Account Info | Muhammad Hassan |
| Login and Sign Up forms with field validation and password show/hide | Forms & Input | Login, Sign Up | Muhammad Hassan |
| Accounts and the logged-in user saved in localStorage | State & Memory | Login, Sign Up, Account Info | Muhammad Hassan |
| Address book form that saves the shipping address | Interaction | Account Info | Muhammad Hassan |
| Duplicate-account and wrong-password checks | Logic & Calculation | Login, Sign Up | Muhammad Hassan |
| Mobile layout (media queries) and labelled inputs | Responsive & Accessible | Login, Sign Up, Account Info | Muhammad Hassan |
| "Most Selling" grid built from product data with Men / Women / Sneakers tabs | Data & Display | Home | Muhammad Bin Qasim |
| Contact form and return application form with validation | Forms & Input | Contact Us | Muhammad Bin Qasim |
| Contact page data saved in localStorage; Home page view counts saved in localStorage | State & Memory | Contact Us, Home | Muhammad Bin Qasim |
| Return Policy → form → success or direct-email fallback; Size Guide popup with Clothes / Shoes tabs; Copy Email button | Interaction | Contact Us | Muhammad Bin Qasim |
| Return eligibility check (return only within 3 days of delivery) and send result handling (success or failure branch) | Logic & Calculation | Contact Us | Muhammad Bin Qasim |
| Mobile menu, mobile layout and accessible modals | Responsive & Accessible | Home, About Us, Contact Us | Muhammad Bin Qasim |

## Shared code

| File | What it does |
|---|---|
| `js/products.js` | One global `PRODUCTS` list plus helpers (`getProductById`, `getProductsByCategory`, `getFeaturedProducts`, `formatPrice`, `getImageSrc`, `getProductUrl`). |
| `js/cart-store.js` | Cart, discount code and orders in localStorage (`covenCart`, `covenDiscount`, `covenLastOrder`, `covenOrders`). Fires a `cartchange` event after every change. |
| `js/main.js` | Header behaviour: mobile menu, dropdowns, search toggle and the cart count badge. |
| `css/style.css` | Shared colours, fonts, header and footer. |

## Project structure

```
index.html            Home
pages/                The other 14 pages
css/                  style.css plus one stylesheet per page
js/                   products.js, cart-store.js, main.js plus one script per page
images/               Product photos and hero banners
docs/
  Prototype_and_Feedback_Report.pdf
  prototype-photos/   <roll>_horizontal_vertical.jpg
  feedback-photos/    <roll>_session1.jpg, <roll>_session2.jpg
  ai-logs/            One folder per member with exported Antigravity sessions
```

## Run locally

Open `index.html` in a browser, or serve the folder with any static server (for example the VS Code Live Server extension). Nothing needs to be installed.

## User feedback

We collected 11 responses in the Google Form, with consent. One participant was a classmate, seven were FAST students from other departments, and three were from outside FAST. Details, photos and the change table are in the report.

## AI use and image disclosure

Each member used Antigravity for their own pages, and every session is exported unedited in `docs/ai-logs/`.

AI image disclosure: none of the images shown on the website are AI-generated. All product photos and banners were taken from the internet.

## Known limitations

- Orders, accounts and payment are simulated in the browser; there is no real payment or server.
- Passwords are stored in localStorage for demo purposes only and are not secure.
