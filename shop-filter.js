/* ==========================================================
   shop-filter.js - Shop page product filter and search
   Feature 2 of 3. Filters by name search, category, size and
   price. Each product card needs these attributes in shop.html:
     data-category="men"  data-sizes="S M L"  data-price="3500"
   ========================================================== */
(function () {
  "use strict";

  var cards = document.querySelectorAll(".product-card");
  var search = document.getElementById("f-search");
  var category = document.getElementById("f-category");
  var size = document.getElementById("f-size");
  var price = document.getElementById("f-price");
  var resetButton = document.getElementById("f-reset");
  var count = document.getElementById("result-count");
  var emptyMessage = document.getElementById("no-results");

  if (!cards.length || !category) return; // not the shop page

  var requestedCategory = new URLSearchParams(window.location.search).get("category");
  if (["men", "women", "accessories"].indexOf(requestedCategory) !== -1) {
    category.value = requestedCategory;
  }

  // Does the price fall in the chosen range?
  function priceMatches(amount, range) {
    if (range === "all") return true;
    if (!Number.isFinite(amount)) return false;
    if (range === "under3000") return amount < 3000;
    if (range === "3000-5000") return amount >= 3000 && amount <= 5000;
    return amount > 5000; // "over5000"
  }

  // Show or hide every card according to the current choices
  function applyFilters() {
    var term = search.value.trim().toLowerCase();
    var shown = 0;

    cards.forEach(function (card) {
      var title = card.querySelector("h2, h3");
      var name = title ? title.textContent.toLowerCase() : "";
      var sizes = (card.getAttribute("data-sizes") || "").split(/\s+/);
      var priceValue = card.getAttribute("data-price");
      var amount = priceValue === null || priceValue === "" ? NaN : Number(priceValue);
      var cardCategory = card.getAttribute("data-category");

      var match =
        (term === "" || name.indexOf(term) !== -1) &&
        (category.value === "all" || cardCategory === category.value) &&
        (size.value === "all" || sizes.indexOf(size.value) !== -1) &&
        priceMatches(amount, price.value);

      card.hidden = !match; // hidden attribute hides the card
      if (match) shown++;
    });

    count.textContent = "Showing " + shown + " of " + cards.length + " products";
    emptyMessage.hidden = shown !== 0;
  }

  [category, size, price].forEach(function (el) { el.addEventListener("change", applyFilters); });
  search.addEventListener("input", applyFilters);

  resetButton.addEventListener("click", function () {
    search.value = "";
    category.value = "all";
    size.value = "all";
    price.value = "all";
    var url = new URL(window.location.href);
    url.searchParams.delete("category");
    window.history.replaceState({}, "", url);
    applyFilters();
  });

  applyFilters();
})();
