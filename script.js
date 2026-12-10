(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var yearEl = document.getElementById("year");

  function setMenu(open) {
    if (!header || !toggle) return;
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (toggle && header) {
    toggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("is-open"));
    });
  }

  document.addEventListener("click", function (event) {
    if (!header || !header.classList.contains("is-open")) return;
    if (header.contains(event.target)) return;
    setMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header && header.classList.contains("is-open")) {
      setMenu(false);
      if (toggle) toggle.focus();
    }
  });

  if (header) {
    header.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    window.addEventListener("scroll", function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }, { passive: true });
  }

  var desktop = window.matchMedia("(min-width: 980px)");
  function closeIfDesktop() {
    if (desktop.matches) setMenu(false);
  }
  if (desktop.addEventListener) desktop.addEventListener("change", closeIfDesktop);
  else if (desktop.addListener) desktop.addListener(closeIfDesktop);

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var form = document.getElementById("inquiry-form");
  if (!form) return;

  var success = document.getElementById("form-success");
  var successHeading = document.getElementById("success-heading");
  var successText = document.getElementById("success-text");
  var resetBtn = document.getElementById("form-reset");

  // Later, swap this mailto submit for a form service with spam protection.
  var inquiryAddress = "devforge.cloudportal@gmail.com";
  var inquirySubject = "Speaking inquiry \u2013 Voice of a Mengele Twin";

  var rules = [
    { id: "name", test: function (value) { return value.trim().length >= 2; }, message: "Please add your name." },
    { id: "organization", test: function (value) { return value.trim().length >= 2; }, message: "Please add the congregation or organization." },
    { id: "city", test: function (value) { return value.trim().length >= 2; }, message: "Please add the city and state." },
    { id: "dates", test: function (value) { return value.trim().length >= 2; }, message: "Please add the dates you have in mind." },
    { id: "audience", test: function (value) { return value.trim().length >= 1; }, message: "Please add the approximate audience size." },
    { id: "message", test: function (value) { return value.trim().length >= 10; }, message: "Please write a short message." }
  ];

  function clearError(id) {
    var field = document.getElementById(id);
    var error = document.getElementById(id + "-error");
    if (field) field.setAttribute("aria-invalid", "false");
    if (error) error.textContent = "";
  }

  rules.forEach(function (rule) {
    var field = document.getElementById(rule.id);
    if (!field) return;
    field.addEventListener("input", function () { clearError(rule.id); });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var firstInvalid = null;
    var values = {};

    rules.forEach(function (rule) {
      var field = document.getElementById(rule.id);
      var error = document.getElementById(rule.id + "-error");
      var value = field ? field.value : "";
      values[rule.id] = value.trim();
      var valid = rule.test(value);
      if (field) field.setAttribute("aria-invalid", valid ? "false" : "true");
      if (error) error.textContent = valid ? "" : rule.message;
      if (!valid && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    var body = [
      "Name: " + values.name,
      "Congregation or organization: " + values.organization,
      "City / state: " + values.city,
      "Preferred dates: " + values.dates,
      "Audience size: " + values.audience,
      "",
      values.message
    ].join("\n");

    var href = "mailto:" + inquiryAddress + "?subject=" + encodeURIComponent(inquirySubject) + "&body=" + encodeURIComponent(body);

    if (href.length > 1900) {
      successHeading.textContent = "Please shorten the message";
      successText.textContent = "That note is a little too long to open in an email link. Please take out a few lines and choose Send inquiry again.";
    } else {
      successHeading.textContent = "Your inquiry is ready to send";
      successText.textContent = "Your email program should have opened with this inquiry. Please send the message from that window so it goes out. If nothing opened, ask the person who shared this draft with you to pass the note along.";
      window.location.href = href;
    }

    form.hidden = true;
    success.hidden = false;
    successHeading.focus();
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      success.hidden = true;
      form.hidden = false;
      var name = document.getElementById("name");
      if (name) name.focus();
    });
  }
})();
