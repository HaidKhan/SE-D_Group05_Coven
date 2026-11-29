/* ==========================================================================
   Coven Streetwear — Order Confirmation Script  (js/order.js)
   Owner: Haid (26-3163)

   Depends on (loaded before this file, in order):
     ../js/products.js    → formatPrice
     ../js/cart-store.js  → getLastOrder
     ../js/main.js        → syncCartBadge

   This file never touches localStorage directly.
   It never redefines anything from the shared scripts.
   ========================================================================== */

var orderConfirmedSection = document.getElementById("orderConfirmedSection");
var orderEmptySection     = document.getElementById("orderEmptySection");
var orderNumberEl         = document.getElementById("orderNumber");
var orderItemsListEl      = document.getElementById("orderItemsList");
var orderDiscountRowEl    = document.getElementById("orderDiscountRow");
var orderDiscountAmountEl = document.getElementById("orderDiscountAmount");
var orderDeliveryAmountEl = document.getElementById("orderDeliveryAmount");
var orderTotalAmountEl    = document.getElementById("orderTotalAmount");

/* ------------------------------------------------------------------
   renderOrderConfirmation()
   Reads the last placed order via getLastOrder() and renders the
   confirmation message, unique order number, and 1x/2x item list.
   ------------------------------------------------------------------ */
function renderOrderConfirmation() {
  var order = getLastOrder();

  if (!order || !Array.isArray(order.items) || order.items.length === 0) {
    orderConfirmedSection.setAttribute("hidden", "");
    orderEmptySection.removeAttribute("hidden");
    return;
  }

  orderConfirmedSection.removeAttribute("hidden");
  orderEmptySection.setAttribute("hidden", "");

  orderNumberEl.textContent = order.orderNumber || "CVN-0000";

  // List each item with "1x", "2x", etc. in front of its name
  orderItemsListEl.innerHTML = order.items.map(function (item) {
    return (
      '<li class="order-item-row">' +
        '<span>' +
          '<span class="order-item-qty">' + item.quantity + 'x</span>' +
          item.name +
          '<span class="order-item-size">(Size: ' + item.size + ')</span>' +
        '</span>' +
        '<span class="order-item-price">' + formatPrice(item.lineTotal) + '</span>' +
      '</li>'
    );
  }).join("");

  var totals = order.totals || { discount: 0, delivery: 0, total: 0 };

  if (totals.discount > 0) {
    orderDiscountRowEl.removeAttribute("hidden");
    orderDiscountAmountEl.textContent = "− " + formatPrice(totals.discount);
  } else {
    orderDiscountRowEl.setAttribute("hidden", "");
  }

  orderDeliveryAmountEl.textContent = totals.delivery > 0
    ? formatPrice(totals.delivery)
    : "Free";

  orderTotalAmountEl.textContent = formatPrice(totals.total);
}

renderOrderConfirmation();
