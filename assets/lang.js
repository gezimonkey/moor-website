(function () {
  var STORAGE_KEY = "moor_site_lang";

  function detectLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get("lang");
      if (q === "zh" || q === "en") return q;
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    var nav = (navigator.language || "").toLowerCase();
    return nav.indexOf("zh") === 0 ? "zh" : "en";
  }

  function applyLang(lang) {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      if (btn.getAttribute("data-set-lang") === lang) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    }
  }

  applyLang(detectLang());

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(document.documentElement.getAttribute("data-lang") || "en");
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        applyLang(this.getAttribute("data-set-lang"));
      });
    }
  });
})();
