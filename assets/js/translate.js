/**
 * Custom Google Translate - Dropdown personalizado con cookie
 */
(function () {
  var currentLang = localStorage.getItem("selectedLang") || "es";

  function initTranslate() {
    var btn = document.getElementById("translateBtn");
    var dropdown = document.getElementById("translateDropdown");

    if (!btn || !dropdown) return;

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      dropdown.classList.toggle("show");
    });

    document.addEventListener("click", function () {
      dropdown.classList.remove("show");
    });

    dropdown.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    var links = dropdown.querySelectorAll("a");
    links.forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        var lang = this.getAttribute("data-lang");
        translateTo(lang);

        links.forEach(function (l) { l.classList.remove("active"); });
        this.classList.add("active");
        dropdown.classList.remove("show");
        localStorage.setItem("selectedLang", lang);
      });

      if (link.getAttribute("data-lang") === currentLang) {
        link.classList.add("active");
      }
    });
  }

  function translateTo(lang) {
    if (lang === "es") {
      deleteCookie("googtrans");
      window.location.reload();
      return;
    }

    document.cookie = "googtrans=/es/" + lang + "; path=/";
    window.location.reload();
  }

  function deleteCookie(name) {
    var cookies = document.cookie.split(";");
    for (var i = 0; i < cookies.length; i++) {
      var cookie = cookies[i].trim();
      if (cookie.indexOf(name + "=") === 0) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTranslate);
  } else {
    initTranslate();
  }
})();
