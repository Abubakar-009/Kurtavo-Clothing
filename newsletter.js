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
      message.textContent = "Thanks for your interest! Newsletter signup is not connected to a mailing service yet.";
      form.reset();
    }
  });
})();
