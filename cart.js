(function () {
  "use strict";

  var openButton = document.querySelector("[data-cart-open]");
  var drawer = document.getElementById("cart-drawer");
  var backdrop = document.querySelector("[data-cart-backdrop]");
  var cartItems = document.getElementById("cart-items");
  var emptyState = document.getElementById("cart-empty");
  var summary = document.getElementById("cart-summary");
  var subtotal = document.getElementById("cart-subtotal");
  var checkoutButton = document.getElementById("cart-checkout");
  var checkoutModal = document.getElementById("checkout-modal");

  if (!openButton || !drawer || !backdrop || !cartItems || !emptyState || !summary || !subtotal || !checkoutButton || !checkoutModal) return;

  var closeButtons = drawer.querySelectorAll("[data-cart-close]");
  var checkoutCloseButtons = checkoutModal.querySelectorAll("[data-checkout-close]");
  var countBadge = openButton.querySelector(".cart-count");
  var focusableSelector = "a[href], button:not([disabled])";
  var storageKey = "kurtavo-cart";
  var savedCart = localStorage.getItem(storageKey);
  var cart = savedCart ? JSON.parse(savedCart) : [];

  if (!Array.isArray(cart)) {
    throw new TypeError("Saved cart data must be an array.");
  }

  function formatPrice(amount) {
    return "PKR " + amount.toLocaleString("en-PK");
  }

  function saveCart() {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  }

  function renderCart() {
    var itemCount = cart.reduce(function (total, item) {
      return total + item.quantity;
    }, 0);
    var total = cart.reduce(function (amount, item) {
      return amount + item.price * item.quantity;
    }, 0);

    countBadge.textContent = String(itemCount);
    openButton.setAttribute("aria-label", "Shopping cart, " + itemCount + (itemCount === 1 ? " item" : " items"));
    cartItems.replaceChildren();

    cart.forEach(function (item) {
      var row = document.createElement("article");
      var image = document.createElement("img");
      var details = document.createElement("div");
      var name = document.createElement("h3");
      var price = document.createElement("p");
      var quantity = document.createElement("p");
      var removeButton = document.createElement("button");

      row.className = "cart-item";
      image.src = item.image;
      image.alt = item.name;
      name.textContent = item.name;
      price.textContent = formatPrice(item.price);
      quantity.textContent = "Quantity: " + item.quantity;
      removeButton.className = "cart-item-remove";
      removeButton.type = "button";
      removeButton.dataset.cartRemove = item.id;
      removeButton.setAttribute("aria-label", "Remove " + item.name + " from cart");
      var removeIcon = document.createElement("i");
      removeIcon.className = "fa-solid fa-trash-can";
      removeIcon.setAttribute("aria-hidden", "true");
      removeButton.appendChild(removeIcon);

      details.className = "cart-item-details";
      details.append(name, price, quantity);
      row.append(image, details, removeButton);
      cartItems.append(row);
    });

    cartItems.hidden = cart.length === 0;
    emptyState.hidden = cart.length !== 0;
    summary.hidden = cart.length === 0;
    checkoutButton.disabled = cart.length === 0;
    subtotal.textContent = formatPrice(total);
  }

  function openCart() {
    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.classList.add("cart-open");
    openButton.setAttribute("aria-expanded", "true");
    drawer.querySelector(".cart-close").focus();
  }

  function closeCart() {
    if (drawer.hidden) return;

    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.classList.remove("cart-open");
    openButton.setAttribute("aria-expanded", "false");
    openButton.focus();
  }

  function closeCheckout() {
    checkoutModal.hidden = true;
    checkoutButton.focus();
  }

  openButton.addEventListener("click", function () {
    if (drawer.hidden) {
      openCart();
    } else {
      closeCart();
    }
  });

  backdrop.addEventListener("click", closeCart);
  closeButtons.forEach(function (button) {
    button.addEventListener("click", closeCart);
  });

  checkoutButton.addEventListener("click", function () {
    if (cart.length > 0) {
      checkoutModal.hidden = false;
      checkoutModal.querySelector(".checkout-close").focus();
    }
  });

  checkoutCloseButtons.forEach(function (button) {
    button.addEventListener("click", closeCheckout);
  });

  cartItems.addEventListener("click", function (event) {
    var removeButton = event.target.closest("[data-cart-remove]");
    if (!removeButton) return;

    var productId = removeButton.dataset.cartRemove;
    cart = cart.filter(function (item) {
      return item.id !== productId;
    });
    saveCart();
    renderCart();
  });

  document.querySelectorAll("[data-add-to-cart]").forEach(function (button) {
    button.addEventListener("click", function () {
      var card = button.closest(".product-card");
      var image = card && card.querySelector(".thumb img");
      var priceElement = card && card.querySelector(".price");
      var name = image && image.alt.trim();
      var price = priceElement && Number(priceElement.textContent.replace(/[^\d]/g, ""));

      if (!image || !name || !price || !Number.isFinite(price)) {
        console.error("Unable to add this product to the cart.");
        return;
      }

      var productId = image.getAttribute("src");
      var existingItem = cart.find(function (item) {
        return item.id === productId;
      });

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({
          id: productId,
          name: name,
          image: productId,
          price: price,
          quantity: 1
        });
      }

      saveCart();
      renderCart();
      openCart();
    });
  });

  document.addEventListener("keydown", function (event) {
    if (!checkoutModal.hidden) {
      if (event.key === "Escape") {
        closeCheckout();
        return;
      }

      if (event.key !== "Tab") return;

      var checkoutFocusable = checkoutModal.querySelectorAll(focusableSelector);
      var firstCheckoutControl = checkoutFocusable[0];
      var lastCheckoutControl = checkoutFocusable[checkoutFocusable.length - 1];

      if (event.shiftKey && document.activeElement === firstCheckoutControl) {
        event.preventDefault();
        lastCheckoutControl.focus();
      } else if (!event.shiftKey && document.activeElement === lastCheckoutControl) {
        event.preventDefault();
        firstCheckoutControl.focus();
      }
      return;
    }

    if (drawer.hidden) return;

    if (event.key === "Escape") {
      closeCart();
      return;
    }

    if (event.key !== "Tab") return;

    var focusable = drawer.querySelectorAll(focusableSelector);
    var first = focusable[0];
    var last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  renderCart();
})();
