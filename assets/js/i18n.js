/* =========================================================
   GURMAD — Language support (Somali default, English option)
   Somali text is written in the HTML. English goes in attributes:
     data-en          -> element content
     data-en-ph       -> placeholder
     data-en-aria     -> aria-label
     data-en-alt      -> alt (images)
     data-en-label    -> label attribute (optgroup)
     data-en-content  -> content attribute (meta tags)
   Somali is the primary language: every new visit starts in Somali.
   A switch to English lasts only for that visit (sessionStorage);
   ?lang=en in the URL also opens the English version.
   ========================================================= */
(function () {
  "use strict";
  var KEY = "gurmad-lang";
  var MAP = [
    ["data-en", null],
    ["data-en-ph", "placeholder"],
    ["data-en-aria", "aria-label"],
    ["data-en-alt", "alt"],
    ["data-en-label", "label"],
    ["data-en-content", "content"]
  ];

  // Clear the old "remember forever" choice so returning visitors start in Somali.
  try { localStorage.removeItem(KEY); } catch (e) {}
  function store(v) { try { sessionStorage.setItem(KEY, v); } catch (e) {} }
  function load() { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } }

  function apply(lang) {
    MAP.forEach(function (m) {
      var enAttr = m[0], target = m[1];
      document.querySelectorAll("[" + enAttr + "]").forEach(function (el) {
        var soKey = "so" + (target ? "_" + target : "");
        if (el["__" + soKey] === undefined) {
          el["__" + soKey] = target ? (el.getAttribute(target) || "") : el.innerHTML;
        }
        var val = lang === "en" ? el.getAttribute(enAttr) : el["__" + soKey];
        if (target) el.setAttribute(target, val); else el.innerHTML = val;
      });
    });
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    window.GURMAD = window.GURMAD || {};
    window.GURMAD.lang = lang;
    document.dispatchEvent(new CustomEvent("gurmad:lang", { detail: lang }));
  }

  var param = new URLSearchParams(location.search).get("lang");
  var initial = param === "en" || param === "so" ? param : (load() === "en" ? "en" : "so");
  apply(initial);

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (!b) return;
    var lang = b.getAttribute("data-lang");
    store(lang);
    apply(lang);
  });
})();
