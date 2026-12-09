(function () {
  "use strict";

  var screen = document.getElementById("phoneScreen");
  var stepSelect = document.getElementById("stepSelect");
  var step1 = document.getElementById("step1");
  var step2 = document.getElementById("step2");
  var stepSurvey = document.getElementById("stepSurvey");
  var stepThanks = document.getElementById("stepThanks");
  var overlay = document.getElementById("warningOverlay");
  var toStep2 = document.getElementById("toStep2");
  var prizeForm = document.getElementById("prizeForm");
  var cardInput = document.getElementById("card");
  var surveyForm = document.getElementById("surveyForm");
  var closeWarning = document.getElementById("closeWarning");
  var restartDemo = document.getElementById("restartDemo");
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");
  var shareBtn = document.getElementById("shareBtn");
  var toast = document.getElementById("toast");
  var prizeVisual = document.getElementById("prizeVisual");
  var prizeSlots = document.querySelectorAll("[data-prize-slot]");
  var revealPrize = document.getElementById("revealPrize");

  // Prize shown in the demo.
  // Nothing here is sent anywhere or stored; it only drives the on-screen text.
  var PRIZES = {
    iphone: { name: "iPhone 18 Pro Max", emoji: "📱", visualClass: "prize-visual--iphone" }
  };
  var PRIZE_KEYS = Object.keys(PRIZES);

  function applyPrize(key) {
    var prize = PRIZES[key] || PRIZES.iphone;
    prizeSlots.forEach(function (el) { el.textContent = prize.name; });
    prizeVisual.className = "prize-visual " + prize.visualClass;
    prizeVisual.textContent = prize.emoji;
  }

  function applyRandomPrize() {
    var key = PRIZE_KEYS[Math.floor(Math.random() * PRIZE_KEYS.length)];
    applyPrize(key);
  }

  function showStep(step) {
    [stepSelect, step1, step2, stepSurvey, stepThanks].forEach(function (el) { el.classList.remove("active"); });
    step.classList.add("active");
    document.body.classList.toggle("promo-active", step === stepSelect);
  }

  document.body.classList.toggle("promo-active", stepSelect.classList.contains("active"));

  revealPrize.addEventListener("click", function () {
    applyRandomPrize();
    showStep(step2);
  });

  toStep2.addEventListener("click", function () {
    showStep(step2);
  });

  if (cardInput) {
    cardInput.addEventListener("input", function () {
      var start = cardInput.selectionStart || 0;
      var digitsBefore = cardInput.value.slice(0, start).replace(/\D/g, "").length;
      var digits = cardInput.value.replace(/\D/g, "").slice(0, 16);
      var formatted = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
      cardInput.value = formatted;

      var pos = 0;
      var seen = 0;
      while (pos < formatted.length && seen < digitsBefore) {
        if (/\d/.test(formatted[pos])) seen += 1;
        pos += 1;
      }
      cardInput.setSelectionRange(pos, pos);
    });
  }

  // Demo only: nothing here is sent anywhere or stored. preventDefault keeps
  // the browser from doing a real form submission/navigation.
  prizeForm.addEventListener("submit", function (e) {
    e.preventDefault();
    screen.classList.add("dimmed");
    overlay.classList.add("show");
  });

  closeWarning.addEventListener("click", function () {
    overlay.classList.remove("show");
    screen.classList.remove("dimmed");
    prizeForm.reset();
    showStep(stepSurvey);
  });

  surveyForm.addEventListener("submit", function (e) {
    e.preventDefault();
    surveyForm.reset();
    showStep(stepThanks);
  });

  restartDemo.addEventListener("click", function () {
    showStep(stepSelect);
  });

  navToggle.addEventListener("click", function () {
    mobileMenu.classList.toggle("open");
  });

  mobileMenu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { mobileMenu.classList.remove("open"); });
  });

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }

  shareBtn.addEventListener("click", function () {
    var url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: document.title, url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast("Ссылка скопирована");
      }).catch(function () {
        showToast(url);
      });
    } else {
      showToast(url);
    }
  });
})();
