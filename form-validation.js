/* ==========================================================
   form-validation.js - Contact page enquiry form
   Checks: empty fields, valid email format, length limits.
   Nothing is sent or stored (static site, no server).
   Feature 1 of 3. Used only by contact.html.
   ========================================================== */
(function () {
  "use strict";

  var form = document.getElementById("contact-form");
  if (!form) return; // not the contact page

  /* ---- Limits: change the numbers here ---- */
  var NAME_MIN = 2,     NAME_MAX = 50;
  var EMAIL_MAX = 100;
  var INQUIRY_MIN = 10, INQUIRY_MAX = 500;

  /* ---- Patterns ---- */
  // Name: starts with a letter, then letters, spaces, . ' or -
  var NAME_PATTERN = /^[A-Za-z\u00C0-\u024F][A-Za-z\u00C0-\u024F .'\-]*$/;
  // Email: something@something.xx (no spaces)
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* ---- Page elements ---- */
  var fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    inquiry: document.getElementById("inquiry")
  };
  var order = ["name", "email", "inquiry"];
  var successBox = document.getElementById("form-success");
  var counter = document.getElementById("inquiry-count");

  /* ---- Rules: each returns "" if OK, or an error message ---- */
  var rules = {
    name: function (v) {
      if (v === "") return "Please enter your name.";
      if (v.length < NAME_MIN) return "Name must be at least " + NAME_MIN + " characters.";
      if (v.length > NAME_MAX) return "Name must be " + NAME_MAX + " characters or fewer.";
      if (!NAME_PATTERN.test(v)) return "Name can only contain letters, spaces, . ' and -.";
      return "";
    },
    email: function (v) {
      if (v === "") return "Please enter your email address.";
      if (v.length > EMAIL_MAX) return "Email must be " + EMAIL_MAX + " characters or fewer.";
      if (!EMAIL_PATTERN.test(v)) return "Enter a valid email, for example name@example.com.";
      return "";
    },
    inquiry: function (v) {
      if (v === "") return "Please write your inquiry.";
      if (v.length < INQUIRY_MIN) return "Inquiry must be at least " + INQUIRY_MIN + " characters.";
      if (v.length > INQUIRY_MAX) return "Inquiry must be " + INQUIRY_MAX + " characters or fewer.";
      return "";
    }
  };

  /* ---- Show / clear an error under a field ---- */
  function setError(key, message) {
    var input = fields[key];
    var box = document.getElementById(key + "-error");
    box.textContent = message;
    if (message) {
      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
    } else {
      input.classList.remove("invalid");
      input.removeAttribute("aria-invalid");
    }
  }

  // Validate one field; returns true if it is OK
  function checkField(key) {
    var message = rules[key](fields[key].value.trim());
    setError(key, message);
    return message === "";
  }

  /* ---- Feature: live character counter for the inquiry ---- */
  function updateCounter() {
    var length = fields.inquiry.value.length;
    counter.textContent = length + " / " + INQUIRY_MAX;
    counter.classList.toggle("over", length > INQUIRY_MAX);
  }

  /* ---- Events ---- */
  order.forEach(function (key) {
    // Check a field when the user leaves it
    fields[key].addEventListener("blur", function () { checkField(key); });
    // While typing, re-check only if an error is already showing
    fields[key].addEventListener("input", function () {
      successBox.hidden = true;
      if (fields[key].classList.contains("invalid")) checkField(key);
    });
  });
  fields.inquiry.addEventListener("input", updateCounter);

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading
    successBox.hidden = true;

    var firstBad = null;
    order.forEach(function (key) {
      if (!checkField(key) && !firstBad) firstBad = fields[key];
    });

    if (firstBad) { firstBad.focus(); return; } // stop at errors

    // All valid: show confirmation (textContent keeps the name safe)
    successBox.textContent = "Thank you, " + fields.name.value.trim() +
      "! Your message is ready. The contact form is not connected to a mail service yet.";
    successBox.hidden = false;
    form.reset();
    updateCounter();
  });

  updateCounter();
})();
