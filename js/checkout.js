/* ==========================================================================
   Coven Streetwear — Checkout Page Script  (js/checkout.js)
   Owner: Haid (26-3163)

   Depends on (loaded before this file, in order):
     ../js/products.js    → formatPrice
     ../js/cart-store.js  → getCartDetails, getCartTotals, getCartCount, placeOrder
     ../js/main.js        → syncCartBadge (runs on cartchange)

   This file never touches localStorage directly.
   It never redefines anything from the shared scripts.
   ========================================================================== */

/* ------------------------------------------------------------------
   DOM references
   ------------------------------------------------------------------ */
var checkoutForm           = document.getElementById("checkoutForm");
var checkoutFullName       = document.getElementById("checkoutFullName");
var checkoutEmail          = document.getElementById("checkoutEmail");
var checkoutPhone          = document.getElementById("checkoutPhone");
var checkoutAddress        = document.getElementById("checkoutAddress");
var checkoutCity           = document.getElementById("checkoutCity");
var checkoutPayment        = document.getElementById("checkoutPayment");

var checkoutFullNameError  = document.getElementById("checkoutFullNameError");
var checkoutEmailError     = document.getElementById("checkoutEmailError");
var checkoutPhoneError     = document.getElementById("checkoutPhoneError");
var checkoutAddressError   = document.getElementById("checkoutAddressError");
var checkoutCityError      = document.getElementById("checkoutCityError");
var checkoutPaymentError   = document.getElementById("checkoutPaymentError");
var checkoutFormError      = document.getElementById("checkoutFormError");

var checkoutHeaderSubtotal = document.getElementById("checkoutHeaderSubtotal");
var checkoutItemsCountText = document.getElementById("checkoutItemsCountText");
var checkoutItemsList      = document.getElementById("checkoutItemsList");
var checkoutDiscountRow    = document.getElementById("checkoutDiscountRow");
var checkoutDiscountAmount = document.getElementById("checkoutDiscountAmount");
var checkoutDelivery       = document.getElementById("checkoutDelivery");

var checkoutConfirmModal   = document.getElementById("checkoutConfirmModal");
var checkoutModalTotal     = document.getElementById("checkoutModalTotal");
var checkoutModalPayment   = document.getElementById("checkoutModalPayment");
var checkoutModalCancel    = document.getElementById("checkoutModalCancel");
var checkoutModalConfirm   = document.getElementById("checkoutModalConfirm");

var checkoutHasSubmitted   = false;

/* ------------------------------------------------------------------
   renderOrderSummary()
   Reads cart items and totals from cart-store.js and renders the
   Order Total panel on the right side of the page.
   ------------------------------------------------------------------ */
function renderOrderSummary() {
  var details = getCartDetails();
  var count   = getCartCount();
  var totals  = getCartTotals();

  checkoutHeaderSubtotal.textContent = formatPrice(totals.total);
  checkoutItemsCountText.textContent = count + (count === 1 ? " item" : " items");

  if (details.length === 0) {
    checkoutItemsList.innerHTML = '<p class="checkout-empty-note">Your cart is empty.</p>';
  } else {
    checkoutItemsList.innerHTML = details.map(function (item) {
      return (
        '<div class="checkout-item-row">' +
          '<div>' +
            '<div>' + item.name + ' &times; ' + item.quantity + '</div>' +
            '<div class="checkout-item-meta">Size: ' + item.size + '</div>' +
          '</div>' +
          '<span class="checkout-item-cost">' + formatPrice(item.lineTotal) + '</span>' +
        '</div>'
      );
    }).join("");
  }

  checkoutDelivery.textContent = totals.delivery > 0 ? formatPrice(totals.delivery) : "Free";

  if (totals.discount > 0) {
    checkoutDiscountRow.removeAttribute("hidden");
    checkoutDiscountAmount.textContent = "− " + formatPrice(totals.discount);
  } else {
    checkoutDiscountRow.setAttribute("hidden", "");
  }
}

/* ------------------------------------------------------------------
   Field validators
   Returns true when valid, false when invalid.
   ------------------------------------------------------------------ */
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function isValidPhone(value) {
  return /^\d{11}$/.test(value.trim());
}

/* ------------------------------------------------------------------
   validateField(inputEl, errorEl, isValidFn, errorText)
   Updates the inline error message for a single field.
   ------------------------------------------------------------------ */
function validateField(inputEl, errorEl, isValidFn, errorText) {
  var valid = isValidFn(inputEl.value);
  if (valid) {
    errorEl.textContent = "";
    inputEl.classList.remove("checkout-input--invalid", "checkout-select--invalid");
  } else {
    errorEl.textContent = errorText;
    inputEl.classList.add(
      inputEl.tagName === "SELECT" ? "checkout-select--invalid" : "checkout-input--invalid"
    );
  }
  return valid;
}

/* ------------------------------------------------------------------
   validateAllFields()
   Checks every required field and updates all inline errors plus the
   form-level error message below the Place Order button.
   ------------------------------------------------------------------ */
function validateAllFields() {
  var nonEmpty = function (val) { return val.trim().length > 0; };

  var okName    = validateField(checkoutFullName, checkoutFullNameError, nonEmpty, "required");
  var okEmail   = validateField(checkoutEmail,    checkoutEmailError,    isValidEmail, "required");
  var okPhone   = validateField(checkoutPhone,    checkoutPhoneError,    isValidPhone, "enter 11 digits");
  var okAddress = validateField(checkoutAddress,  checkoutAddressError,  nonEmpty, "required");
  var okCity    = validateField(checkoutCity,     checkoutCityError,     nonEmpty, "required");
  var okPayment = validateField(checkoutPayment,  checkoutPaymentError,  nonEmpty, "required");

  var allValid = okName && okEmail && okPhone && okAddress && okCity && okPayment;

  checkoutFormError.textContent = allValid
    ? ""
    : "-Please fill all required info to place order";

  return allValid;
}

/* ------------------------------------------------------------------
   Live validation on input/change so each error disappears as soon
   as its field is correctly filled.
   ------------------------------------------------------------------ */
var fieldConfigs = [
  { el: checkoutFullName, err: checkoutFullNameError, fn: function (v) { return v.trim().length > 0; }, msg: "required" },
  { el: checkoutEmail,    err: checkoutEmailError,    fn: isValidEmail, msg: "required" },
  { el: checkoutPhone,    err: checkoutPhoneError,    fn: isValidPhone, msg: "enter 11 digits" },
  { el: checkoutAddress,  err: checkoutAddressError,  fn: function (v) { return v.trim().length > 0; }, msg: "required" },
  { el: checkoutCity,     err: checkoutCityError,     fn: function (v) { return v.trim().length > 0; }, msg: "required" },
  { el: checkoutPayment,  err: checkoutPaymentError,  fn: function (v) { return v.trim().length > 0; }, msg: "required" }
];

fieldConfigs.forEach(function (cfg) {
  var eventName = cfg.el.tagName === "SELECT" ? "change" : "input";
  cfg.el.addEventListener(eventName, function () {
    if (!checkoutHasSubmitted) return;
    validateField(cfg.el, cfg.err, cfg.fn, cfg.msg);

    // Clear the bottom form error as soon as every field is valid
    var allNowValid = fieldConfigs.every(function (item) {
      return item.fn(item.el.value);
    });
    if (allNowValid) {
      checkoutFormError.textContent = "";
    }
  });
});

/* ------------------------------------------------------------------
   Confirmation modal helpers
   ------------------------------------------------------------------ */
function openConfirmModal() {
  var totals = getCartTotals();
  checkoutModalTotal.textContent   = formatPrice(totals.total);
  checkoutModalPayment.textContent = checkoutPayment.value;
  checkoutConfirmModal.removeAttribute("hidden");
  checkoutModalConfirm.focus();
}

function closeConfirmModal() {
  checkoutConfirmModal.setAttribute("hidden", "");
}

/* ------------------------------------------------------------------
   Form submission → validate, then open confirmation modal
   ------------------------------------------------------------------ */
checkoutForm.addEventListener("submit", function (event) {
  event.preventDefault();
  checkoutHasSubmitted = true;

  if (!validateAllFields()) {
    return;
  }

  if (getCartCount() === 0) {
    checkoutFormError.textContent = "Your cart is empty.";
    return;
  }

  openConfirmModal();
});

/* ------------------------------------------------------------------
   Modal Cancel & Confirm handlers
   ------------------------------------------------------------------ */
checkoutModalCancel.addEventListener("click", closeConfirmModal);

checkoutConfirmModal.addEventListener("click", function (event) {
  if (event.target === checkoutConfirmModal) {
    closeConfirmModal();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !checkoutConfirmModal.hasAttribute("hidden")) {
    closeConfirmModal();
  }
});

checkoutModalConfirm.addEventListener("click", function () {
  var customer = {
    name:          checkoutFullName.value.trim(),
    email:         checkoutEmail.value.trim(),
    phone:         checkoutPhone.value.trim(),
    address:       checkoutAddress.value.trim(),
    city:          checkoutCity.value,
    paymentMethod: checkoutPayment.value
  };

  var result = placeOrder(customer);
  if (!result.ok) {
    closeConfirmModal();
    checkoutFormError.textContent = result.message;
    return;
  }

  // Redirect to the order confirmation page
  window.location.href = "order.html";
});

/* ------------------------------------------------------------------
   Auto-fill customer details if logged in
   ------------------------------------------------------------------ */
function prefillLoggedInCustomer() {
  try {
    var raw = localStorage.getItem("coven_user");
    if (!raw) return;
    var user = JSON.parse(raw);
    if (!user) return;
    if (user.name && !checkoutFullName.value)   checkoutFullName.value = user.name;
    if (user.email && !checkoutEmail.value)     checkoutEmail.value    = user.email;
    if (user.phone && !checkoutPhone.value)     checkoutPhone.value    = user.phone;
    if (user.address && !checkoutAddress.value) checkoutAddress.value  = user.address;
    if (user.city && !checkoutCity.value)       checkoutCity.value     = user.city;
  } catch (e) {}
}

/* ------------------------------------------------------------------
   Re-render summary if cart changes, and run initial render
   ------------------------------------------------------------------ */
window.addEventListener("cartchange", renderOrderSummary);
prefillLoggedInCustomer();
renderOrderSummary();
