/* ==========================================================
   newsletter.js - Footer newsletter sign-up (on every page)
   Feature 3 of 3. Checks the email and shows a message.
   The address is not stored anywhere.
   ========================================================== */
(function () {
  "use strict";

  var form = document.getElementById("newsletter-form");
  if (!form) return;

  var input = document.getElementById("news-email");
  var message = document.getElementById("newsletter-msg");
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var EMAIL_MAX = 100;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var value = input.value.trim();

    message.className = "newsletter-msg bad";
    if (value === "") {
      message.textContent = "Please enter your email address.";
    } else if (value.length > EMAIL_MAX || !EMAIL_PATTERN.test(value)) {
      message.textContent = "Enter a valid email, for example name@example.com.";
    } else {
      message.className = "newsletter-msg good";
      message.textContent = "Thanks for subscribing!";
      form.reset();
    }
  });
})();
