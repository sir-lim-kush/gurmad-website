/* =========================================================
   GURMAD — Interactions: menu, number picker, request form
   ========================================================= */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var G = window.GURMAD;
  var T = {
    so: {
      call: "Noo soo wac", wa: "Nagala hadal WhatsApp",
      pickWa: "Dooro lambar — labadaba WhatsApp ayaa laga helaa.", pickCall: "Dooro lambarka aad wacayso.",
      req: "Fadlan buuxi qaybtan.", phone: "Fadlan geli lambar telefoon oo sax ah.",
      thanks: "Mahadsanid, {name}!",
      waIntro: "Asc GURMAD, waxaan codsanayaa adeeg.",
      waHello: "Asc GURMAD, waxaan u baahanahay adeeg.",
      fName: "Magaca", fPhone: "Telefoonka", fService: "Adeegga", fType: "Nooca goobta", fLoc: "Goobta", fDetails: "Faahfaahin",
      residential: "Guri", commercial: "Ganacsi"
    },
    en: {
      call: "Call us", wa: "Chat on WhatsApp",
      pickWa: "Choose a number — both are on WhatsApp.", pickCall: "Choose the number to call.",
      req: "Please fill in this field.", phone: "Please enter a valid phone number.",
      thanks: "Thank you, {name}!",
      waIntro: "Hello GURMAD, I would like to request a service.",
      waHello: "Hello GURMAD, I need a service.",
      fName: "Name", fPhone: "Phone", fService: "Service", fType: "Property type", fLoc: "Location", fDetails: "Details",
      residential: "Residential", commercial: "Commercial"
    }
  };
  function t(k) { return (T[G.lang] || T.so)[k]; }

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); burger.focus(); }
    });
  }

  /* ---------- Services dropdown ---------- */
  document.querySelectorAll(".nav__dd").forEach(function (dd) {
    var btn = dd.querySelector(".nav__ddbtn");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = dd.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!dd.contains(e.target)) { dd.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
    });
  });
  if (nav) nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("is-open"); if (burger) burger.setAttribute("aria-expanded", "false"); });
  });

  /* ---------- Hero photo row: size each panel to its photo's real shape (no cropping) ---------- */
  document.querySelectorAll(".hero--own .tri__item").forEach(function (item) {
    var img = item.querySelector("img");
    var w = +img.getAttribute("width"), h = +img.getAttribute("height");
    if (w && h) { item.style.flexGrow = (w / h).toFixed(3); item.style.setProperty("--ar", w + " / " + h); }
    img.style.removeProperty("object-position");
  });

  /* ---------- Hero slider ---------- */
  var slider = document.querySelector(".slider");
  if (slider) {
    var slides = slider.querySelectorAll(".slide");
    var dots = slider.querySelectorAll("[data-go]");
    var idx = 0, timer = null;
    var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var show = function (n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.classList.toggle("is-active", i === idx);
        s.setAttribute("aria-hidden", i === idx ? "false" : "true");
        var img = s.querySelector("img");
        if (i === idx && img.loading === "lazy") img.loading = "eager";
      });
      dots.forEach(function (d, i) { d.setAttribute("aria-selected", i === idx ? "true" : "false"); });
    };
    var play = function () { if (!still) { clearInterval(timer); timer = setInterval(function () { show(idx + 1); }, 6500); } };
    var stop = function () { clearInterval(timer); };
    dots.forEach(function (d) { d.addEventListener("click", function () { show(+d.getAttribute("data-go")); play(); }); });
    slider.querySelectorAll("[data-step]").forEach(function (b) { b.addEventListener("click", function () { show(idx + +b.getAttribute("data-step")); play(); }); });
    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", play);
    slider.addEventListener("focusin", stop);
    var sx = null;
    slider.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) { show(idx + (dx < 0 ? 1 : -1)); play(); } sx = null; });
    show(0); play();
  }

  /* ---------- Reveal on scroll (subtle) ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- Number picker (call / WhatsApp, both lines) ---------- */
  var picker = document.getElementById("picker");
  var pickerTitle = document.getElementById("pickerTitle");
  var opts = picker ? picker.querySelectorAll(".picker__opt") : [];
  var lastFocus = null;
  function openPicker(mode) {
    var wa = mode === "wa";
    // Calls: only lines that accept calls. With one such line, dial it directly.
    var callable = (G.phones || []).filter(function (p) { return p.call; });
    if (!wa && callable.length === 1) { window.location.href = "tel:+" + callable[0].intl; return; }
    document.getElementById("pickerSub").textContent = wa ? t("pickWa") : t("pickCall");
    opts.forEach(function (o) { o.hidden = !wa && o.getAttribute("data-call") === "no"; });
    picker.classList.toggle("picker--wa", wa);
    pickerTitle.textContent = wa ? t("wa") : t("call");
    opts.forEach(function (o) {
      var n = o.getAttribute("data-num");
      o.href = wa ? "https://wa.me/" + n + "?text=" + encodeURIComponent(t("waHello")) : "tel:+" + n;
      if (wa) { o.target = "_blank"; o.rel = "noopener"; } else { o.removeAttribute("target"); }
      o.querySelector("use").setAttribute("href", wa ? "#i-wa" : "#i-phone");
    });
    lastFocus = document.activeElement;
    picker.hidden = false;
    opts[0].focus();
  }
  function closePicker() { picker.hidden = true; if (lastFocus) lastFocus.focus(); }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-pick]");
    if (b) { e.preventDefault(); openPicker(b.getAttribute("data-pick")); return; }
    if (picker && !picker.hidden && e.target.closest("[data-close]")) closePicker();
    if (picker && !picker.hidden && e.target.closest(".picker__opt")) setTimeout(closePicker, 150);
  });
  document.addEventListener("keydown", function (e) {
    if (!picker || picker.hidden) return;
    if (e.key === "Escape") closePicker();
    if (e.key === "Tab") { // keep focus inside dialog
      var f = picker.querySelectorAll("a, button");
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Prefill form from buttons: data-prefill="residential|commercial" data-service="..." ---------- */
  var form = document.getElementById("requestForm");
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-prefill], [data-service]");
    if (!a || !form) return;
    var type = a.getAttribute("data-prefill");
    var svc = a.getAttribute("data-service");
    if (type) { var r = form.querySelector('input[name="ptype"][value="' + type + '"]'); if (r) r.checked = true; }
    if (svc) form.elements.service.value = svc;
  });

  /* ---------- Request form ---------- */
  if (!form) return;
  var wrap = document.getElementById("formWrap");
  var confirmBox = document.getElementById("confirm");

  function setErr(name, msg) {
    var field = form.elements[name];
    var err = form.querySelector('[data-err="' + name + '"]');
    if (field) field.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err) err.textContent = msg || "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    var ok = true, firstBad = null;
    ["name", "phone", "service", "location"].forEach(function (k) {
      var v = f[k].value.trim();
      var msg = v ? "" : t("req");
      if (k === "phone" && v && v.replace(/[^\d]/g, "").length < 7) msg = t("phone");
      setErr(k, msg);
      if (msg) { ok = false; firstBad = firstBad || f[k]; }
    });
    if (!ok) { firstBad.focus(); return; }

    var sel = f.service.options[f.service.selectedIndex];
    var ptype = form.querySelector('input[name="ptype"]:checked').value;
    var rows = [
      [t("fName"), f.name.value.trim()],
      [t("fPhone"), f.phone.value.trim()],
      [t("fService"), sel.textContent.trim()],
      [t("fType"), t(ptype)],
      [t("fLoc"), f.location.value.trim()]
    ];
    if (f.details.value.trim()) rows.push([t("fDetails"), f.details.value.trim()]);
    var summary = rows.map(function (r) { return r[0] + ": " + r[1]; }).join("\n");
    var msg = t("waIntro") + "\n\n" + summary;

    document.getElementById("confirmTitle").textContent = t("thanks").replace("{name}", f.name.value.trim().split(" ")[0]);
    document.getElementById("confirmSummary").textContent = summary;
    confirmBox.querySelectorAll("[data-confirm-wa]").forEach(function (a) {
      a.href = "https://wa.me/" + a.getAttribute("data-confirm-wa") + "?text=" + encodeURIComponent(msg);
    });
    wrap.hidden = true;
    confirmBox.hidden = false;
    confirmBox.focus();
  });

  form.addEventListener("input", function (e) { if (e.target.name) setErr(e.target.name, ""); });

  document.getElementById("confirmReset").addEventListener("click", function () {
    form.reset();
    confirmBox.hidden = true;
    wrap.hidden = false;
    form.elements.name.focus();
  });
})();
