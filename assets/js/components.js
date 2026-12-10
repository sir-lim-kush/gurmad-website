/* =========================================================
   GURMAD — Reusable components
   Header, footer, contact section, floating contact & number picker.
   Somali text is the default; English lives in data-en attributes
   (see i18n.js). Edit company details in CONFIG below.
   ========================================================= */
window.GURMAD = {
  phones: [
    { display: "+252 61 557 1244", intl: "252615571244", call: true },   // calls + WhatsApp
    { display: "+252 77 211 0942", intl: "252772110942", call: false }   // WhatsApp only (no calls)
  ],
  location: { so: "Adan Ade Airport | Parking, Muqdisho", en: "Adan Ade Airport | Parking, Mogadishu" },
  // Leave a URL empty ("") to show it as "coming soon".
  social: {
    facebook: "https://www.facebook.com/gurmad.so",
    tiktok: "https://www.tiktok.com/@gurmad252",
    tiktokHandle: "@gurmad252",
    email: "gurmad.so@gmail.com"
  }
};

(function () {
  "use strict";
  var P = window.GURMAD.phones;
  var S = window.GURMAD.social || {};
  var L = window.GURMAD.location;
  var locSpan = L ? '<span data-en="' + L.en + '">' + L.so + '</span>' : '';
  // Social link for topbar: real link if set, otherwise a dimmed "coming soon" icon.
  function topSocial(key, name) {
    return S[key] ? '<a href="' + S[key] + '" target="_blank" rel="noopener" title="' + name + '" aria-label="GURMAD ' + name + '">' + ic(key) + '</a>'
                  : '<span class="is-soon" title="' + name + ' — dhawaan">' + ic(key) + '</span>';
  }
  // Social card for contact section.
  function card(key, icon, label, value, href) {
    if (!href) return '<div class="social">' + ic(icon) + label + '<span class="badge badge--soon" data-en="Coming soon">Dhawaan</span></div>';
    return '<a class="social social--link" href="' + href + '"' + (/^http/.test(href) ? ' target="_blank" rel="noopener"' : '') + '>' + ic(icon) + label + '<span class="social__val">' + value + '</span></a>';
  }
  var page = document.body.getAttribute("data-page") || "";

  /* ---------- Icon sprite ---------- */
  var sprite =
  '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
  '<symbol id="i-phone" viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></symbol>' +
  '<symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.5-.5-1-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.8.8-1 1.8-.8 2.8.3 1.2 1 2.3 1.8 3.2 1.5 1.7 3.4 2.9 5.6 3.4.7.1 1.3 0 1.9-.3.5-.3.8-.8.9-1.3.1-.3.1-.6 0-.9l-.7-.2z"/></symbol>' +
  '<symbol id="i-check" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></symbol>' +
  '<symbol id="i-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></symbol>' +
  '<symbol id="i-pin" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></symbol>' +
  '<symbol id="i-mail" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></g></symbol>' +
  '<symbol id="i-tiktok" viewBox="0 0 24 24"><path fill="currentColor" d="M16.6 2h-3.3v13.2a2.9 2.9 0 1 1-2.1-2.8V9a6.3 6.3 0 1 0 5.4 6.2V8.6a7.9 7.9 0 0 0 4.6 1.5V6.8a4.6 4.6 0 0 1-4.6-4.8z"/></symbol>' +
  '<symbol id="i-facebook" viewBox="0 0 24 24"><path fill="currentColor" d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z"/></symbol>' +
  '<symbol id="i-shield" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></g></symbol>' +
  '<symbol id="i-bug" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="13" rx="5"/><path d="M9 7.5a3 3 0 0 1 6 0M12 11v9M4 9l3 2M20 9l-3 2M3 14h4M21 14h-4M4 19l3-2M20 19l-3-2"/></g></symbol>' +
  '<symbol id="i-sparkle" viewBox="0 0 24 24"><path fill="currentColor" d="M11 2l2 6.2L19.2 10 13 12l-2 6.2L9 12 2.8 10 9 8.2zM18.5 14.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"/></symbol>' +
  '<symbol id="i-home" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M3 11l9-7 9 7v10H3z"/><path d="M10 21v-6h4v6"/></g></symbol>' +
  '<symbol id="i-building" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/></g></symbol>' +
  '<symbol id="i-truck" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M2 6h12v10H2zM14 9h4l3 3.5V16h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></g></symbol>' +
  '<symbol id="i-leaf" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21c0-9 5-15 16-17-1 11-7 16-15 16"/><path d="M5 21c3-5 6-8 10-10"/></g></symbol>' +
  '<symbol id="i-target" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></g></symbol>' +
  '<symbol id="i-search" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></g></symbol>' +
  '<symbol id="i-star" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></symbol>' +
  '<symbol id="i-clock" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></g></symbol>' +
  '<symbol id="i-users" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a5.5 5.5 0 0 1 3.5 6"/></g></symbol>' +
  '<symbol id="i-spray" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="8" height="12" rx="2"/><path d="M7 10V7h4v3M11 7h3l2-2M18 3v.01M21 5v.01M21 9v.01M18 8v.01"/></g></symbol>' +
  '<symbol id="i-kitchen" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M8 6h.01M11 6h.01M8 13v4"/></g></symbol>' +
  '<symbol id="i-bath" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M7 20l-1 2M17 20l1 2"/></g></symbol>' +
  '<symbol id="i-office" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></g></symbol>' +
  '<symbol id="i-mall" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></g></symbol>' +
  '<symbol id="i-hotel" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M3 20V6M3 16h18v4M21 16v-4a3 3 0 0 0-3-3h-7v7"/><circle cx="7" cy="12" r="2"/></g></symbol>' +
  '<symbol id="i-key" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/></g></symbol>' +
  '<symbol id="i-crane" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V3h2M3 6h18M8 3l13 3M17 6v5"/><rect x="15" y="11" width="4" height="3"/><path d="M3 22h8"/></g></symbol>' +
  '<symbol id="i-clipboard" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/></g></symbol>' +
  '<symbol id="i-chat" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 5h16v11H9l-5 4z"/></symbol>' +
  '<symbol id="i-calendar" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></g></symbol>' +
  '<symbol id="i-close" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></symbol>' +
  '<symbol id="i-info" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></g></symbol>' +
  '<symbol id="i-recycle" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M7 19H4.5a1.8 1.8 0 0 1-1.6-2.7L5 13M11 19h8.5a1.8 1.8 0 0 0 1.6-2.7L19 13M9 6.5l1.4-2.4a1.8 1.8 0 0 1 3.2 0L16 8.5"/><path d="M8 16l-3 3 3 3M15 8.5l1 .1L17.5 5M2.5 11l2.5 2 2.6-1.5"/></g></symbol>' +
  /* pests (filled, 64 grid) */
  '<symbol id="p-roach" viewBox="0 0 64 64"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M29 13C24 6 17 3 9 3M35 13C40 6 47 3 55 3M22 28L10 21M21 37L7 39M24 46L12 56M42 28L54 21M43 37L57 39M40 46L52 56"/></g><ellipse cx="32" cy="17" rx="6.5" ry="5" fill="currentColor"/><ellipse cx="32" cy="39" rx="12.5" ry="20" fill="currentColor"/></symbol>' +
  '<symbol id="p-bedbug" viewBox="0 0 64 64"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M29 13L24 5M35 13L40 5M19 28L8 24M17 38L6 40M20 47L10 55M45 28L56 24M47 38L58 40M44 47L54 55"/></g><ellipse cx="32" cy="16" rx="5.5" ry="4.5" fill="currentColor"/><ellipse cx="32" cy="38" rx="16" ry="18" fill="currentColor"/></symbol>' +
  '<symbol id="p-mosquito" viewBox="0 0 64 64"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 18L8 7M28 31L16 46L10 60M31 33L24 50L22 61M34 32L44 48L54 58"/></g><ellipse cx="38" cy="17" rx="13" ry="5" transform="rotate(-28 38 17)" fill="currentColor" fill-opacity=".35"/><circle cx="24" cy="21" r="4.5" fill="currentColor"/><ellipse cx="30" cy="27" rx="6" ry="5" fill="currentColor"/><ellipse cx="45" cy="39" rx="14" ry="4.2" transform="rotate(35 45 39)" fill="currentColor"/></symbol>' +
  '<symbol id="p-ant" viewBox="0 0 64 64"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M29 11L22 3M35 11L42 3M29 26L14 18M28 30L12 32M29 34L16 44M35 26L50 18M36 30L52 32M35 34L48 44"/></g><circle cx="32" cy="15" r="6" fill="currentColor"/><ellipse cx="32" cy="30" rx="5" ry="7" fill="currentColor"/><ellipse cx="32" cy="48" rx="9" ry="12" fill="currentColor"/></symbol>' +
  '<symbol id="p-termite" viewBox="0 0 64 64"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M28 10L20 4M36 10L44 4M25 24L13 18M24 31L10 32M25 38L14 46M39 24L51 18M40 31L54 32M39 38L50 46"/></g><ellipse cx="32" cy="14" rx="7" ry="6" fill="currentColor"/><rect x="24" y="20" width="16" height="38" rx="8" fill="currentColor"/></symbol>' +
  '<symbol id="p-rat" viewBox="0 0 64 64"><path d="M12 42C3 45 3 57 13 57c7 0 9-5 13-7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="30" cy="40" rx="18" ry="12" fill="currentColor"/><path d="M40 30c6-4 14-2 20 7-6 4-13 7-19 7z" fill="currentColor"/><circle cx="44" cy="26" r="6" fill="currentColor"/><circle cx="51" cy="34" r="1.8" fill="#fff"/></symbol>' +
  '</defs></svg>';
  document.body.insertAdjacentHTML("afterbegin", sprite);

  function ic(id) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function cur(p) { return page === p ? ' aria-current="page"' : ""; }

  /* ---------- Header ---------- */
  var header =
  '<a class="skip" href="#main" data-en="Skip to content">U bood qoraalka</a>' +
  '<div class="topbar"><div class="container">' +
    '<span class="topbar__left">' +
      '<span class="topbar__tag">' + ic("pin") + '<span data-en="Mogadishu, Somalia">Muqdisho, Soomaaliya</span></span>' +
      '<span class="topbar__phones">' + ic("phone") +
        '<a href="tel:+' + P[0].intl + '">' + P[0].display + '</a><span class="sep">|</span>' +
        '<a href="https://wa.me/' + P[1].intl + '" target="_blank" rel="noopener" title="WhatsApp">' + P[1].display + ' <span class="topbar__walabel">(WhatsApp)</span></a>' +
      '</span>' +
      '<button type="button" class="topbar__wa" data-pick="wa">' + ic("wa") + '<span data-en="Chat on WhatsApp">WhatsApp nagala soo xiriir</span></button>' +
    '</span>' +
    '<span class="topbar__social">' +
      (S.email ? '<a href="mailto:' + S.email + '" class="topbar__mail" title="' + S.email + '">' + ic("mail") + '<span>' + S.email + '</span></a>' : '') +
      topSocial("facebook", "Facebook") +
      topSocial("tiktok", "TikTok") +
    '</span>' +
  '</div></div>' +
  '<header class="header"><div class="container">' +
    '<a href="index.html" class="brand" aria-label="GURMAD">' +
      '<img src="assets/img/logo-mark.svg" alt="" width="46" height="46">' +
      '<span class="brand__name"><strong>GURMAD</strong><small data-en="Pest Control &amp; Cleaning">Cayayaan · Nadaafad · Qashin</small></span>' +
    '</a>' +
    '<nav class="nav" id="nav" aria-label="Main" data-en-aria="Main menu">' +
      '<a class="nav__link" href="index.html"' + cur("home") + ' data-en="Home">Bogga Hore</a>' +
      '<div class="nav__dd">' +
        '<button type="button" class="nav__link nav__ddbtn" aria-expanded="false"' + (/pest|cleaning|garbage/.test(page) ? ' aria-current="page"' : '') + '><span data-en="Our Services">Adeegyada</span><svg class="ic nav__caret" aria-hidden="true" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg></button>' +
        '<div class="nav__menu">' +
          '<a href="pest-control.html">' + ic("bug") + '<span data-en="Pest Control">Xakameynta Cayayaanka</span></a>' +
          '<a href="cleaning.html">' + ic("sparkle") + '<span data-en="Cleaning Services">Adeegyada Nadaafadda</span></a>' +
          '<a href="garbage-collection.html">' + ic("truck") + '<span data-en="Garbage Collection">Qaadista Qashinka</span></a>' +
        '</div>' +
      '</div>' +
      '<a class="nav__link" href="index.html#why" data-en="About">Annaga</a>' +
      '<a class="nav__link" href="index.html#how" data-en="Process">Habka</a>' +
      '<a class="nav__link" href="contact.html"' + cur("contact") + ' data-en="Contact Us">Nala Soo Xiriir</a>' +
    '</nav>' +
    '<div class="header__actions">' +
      '<button type="button" class="btn btn--sun header__cta" data-pick="call">' + ic("phone") + '<span class="header__cta-txt"><small data-en="Call now">Hadda wac</small><b>061 557 1244</b></span></button>' +
      '<div class="lang" role="group" aria-label="Luqadda / Language">' +
        '<button type="button" data-lang="so" aria-pressed="true" title="Soomaali">SO</button>' +
        '<button type="button" data-lang="en" aria-pressed="false" title="English">EN</button>' +
      '</div>' +
      '<button class="burger" id="burger" type="button" aria-label="Liiska" data-en-aria="Menu" aria-expanded="false" aria-controls="nav"><span></span></button>' +
    '</div>' +
  '</div></header>';

  /* ---------- Footer ---------- */
  var year = new Date().getFullYear();
  var footer =
  '<footer class="footer"><div class="container">' +
    '<div class="footer__grid">' +
      '<div>' +
        '<a href="index.html" class="brand brand--light"><img src="assets/img/logo-mark.svg" alt="" width="46" height="46"><span class="brand__name"><strong>GURMAD</strong><small data-en="Pest Control &amp; Cleaning Services">Cayayaan · Nadaafad · Qashin</small></span></a>' +
        '<p class="footer__tagline" data-en="Clean Spaces. Pest-Free Living. Better Environments.">Goobo Nadiif ah. Nolol Cayayaan La&#39;aan ah. Deegaan Ka Wanaagsan.</p>' +
        '<p data-en="Professional pest control, cleaning and environmental services for homes and businesses in Somalia.">Adeegyo xirfadeed oo xakameynta cayayaanka, nadaafadda iyo deegaanka ah oo loogu talagalay guryaha iyo ganacsiga Soomaaliya.</p>' +
      '</div>' +
      '<div><h4 data-en="Services">Adeegyada</h4><ul class="footer__links">' +
        '<li><a href="pest-control.html" data-en="Pest Control">Xakameynta Cayayaanka</a></li>' +
        '<li><a href="cleaning.html#residential" data-en="Residential Cleaning">Nadaafadda Guryaha</a></li>' +
        '<li><a href="cleaning.html#commercial" data-en="Commercial Cleaning">Nadaafadda Ganacsiga</a></li>' +
        '<li><a href="cleaning.html#post-construction" data-en="Post-Construction Cleaning">Nadiifinta Kadib Dhismaha</a></li>' +
        '<li><a href="garbage-collection.html"><span data-en="Garbage Collection">Qaadista Qashinka</span></a></li>' +
      '</ul></div>' +
      '<div><h4 data-en="Company">Shirkadda</h4><ul class="footer__links">' +
        '<li><a href="index.html#why" data-en="Why GURMAD">Maxaa GURMAD loo doortaa</a></li>' +
        '<li><a href="index.html#how" data-en="How it works">Sida aan u shaqeyno</a></li>' +
        '<li><a href="contact.html" data-en="Request a quote">Codso qiimeyn</a></li>' +
      '</ul></div>' +
      '<div><h4 data-en="Call or WhatsApp">Wac ama WhatsApp</h4><ul class="footer__links">' +
        P.map(function (p) {
          return '<li class="footer__num">' + (p.call ? '<a href="tel:+' + p.intl + '">' + p.display + '</a>' : '<span>' + p.display + ' <small data-en="(WhatsApp only)">(WhatsApp keliya)</small></span>') + '<a class="wa" href="https://wa.me/' + p.intl + '" target="_blank" rel="noopener" aria-label="WhatsApp ' + p.display + '">' + ic("wa") + '</a></li>';
        }).join("") +
        (S.email ? '<li class="footer__num"><a href="mailto:' + S.email + '">' + S.email + '</a></li>' : '') +
        (L ? '<li class="footer__loc">' + ic("pin") + locSpan + '</li>' : '') +
        '<li class="footer__social">' +
          (S.facebook ? '<a href="' + S.facebook + '" target="_blank" rel="noopener" aria-label="Facebook">' + ic("facebook") + '</a>' : '') +
          (S.tiktok ? '<a href="' + S.tiktok + '" target="_blank" rel="noopener" aria-label="TikTok">' + ic("tiktok") + '</a>' : '') +
        '</li>' +
      '</ul></div>' +
    '</div>' +
    '<div class="footer__bottom"><span>&copy; ' + year + ' GURMAD — <span data-en="Pest Control &amp; Cleaning Services">Xakameynta Cayayaanka &amp; Adeegyada Nadaafadda</span>.</span><span data-en="All rights reserved.">Xuquuqda oo dhan way xifdisan tahay.</span></div>' +
  '</div></footer>';

  /* ---------- Contact section (form + numbers) ---------- */
  var contact =
  '<section class="section" id="request" aria-labelledby="request-title"><div class="container contact">' +
    '<div class="contact__info reveal">' +
      '<p class="eyebrow" data-en="Contact GURMAD">La xiriir GURMAD</p>' +
      '<h2 id="request-title" data-en="Talk to us today">Nala hadal maanta</h2>' +
      '<p data-en="Call us, message us on WhatsApp — or fill in the form and we will get back to you with a quotation.">Noo soo wac, WhatsApp noogu soo qor — ama buuxi foomka, waxaana kuugu soo jawaabaynaa qiimeyn.</p>' +
      '<div class="numbers">' +
        P.map(function (p, i) {
          var wa = '<a class="btn btn--wa" href="https://wa.me/' + p.intl + '" target="_blank" rel="noopener">' + ic("wa") + '<span>WhatsApp</span></a>';
          return '<div class="number"><span class="number__label">' +
              (p.call ? '<span data-en="Calls &amp; WhatsApp">Wicitaan &amp; WhatsApp</span>' : '<span data-en="WhatsApp only">WhatsApp keliya</span>') + '</span>' +
            (p.call ? '<a class="number__value" href="tel:+' + p.intl + '">' + p.display + '</a>'
                    : '<a class="number__value" href="https://wa.me/' + p.intl + '" target="_blank" rel="noopener">' + p.display + '</a>') +
            '<div class="number__btns' + (p.call ? '' : ' number__btns--one') + '">' +
              (p.call ? '<a class="btn btn--navy" href="tel:+' + p.intl + '">' + ic("phone") + '<span data-en="Call">Wac</span></a>' : '') +
              wa +
            '</div></div>';
        }).join("") +
      '</div>' +
      '<div class="socials">' +
        (L ? '<div class="social social--loc">' + ic("pin") + '<span data-en="Location">Goobta</span><span class="social__val">' + locSpan + '</span></div>' : '') +
        card("email", "mail", '<span data-en="Email">Iimayl</span>', S.email, S.email ? "mailto:" + S.email : "") +
        card("tiktok", "tiktok", '<span>TikTok</span>', S.tiktokHandle || "TikTok", S.tiktok) +
        card("facebook", "facebook", '<span>Facebook</span>', "GURMAD", S.facebook) +
      '</div>' +
    '</div>' +
    '<div class="form-card reveal">' +
      '<div id="formWrap">' +
        '<h3 data-en="Request a service">Codso adeeg</h3>' +
        '<p data-en="Fill in the details below — it takes less than a minute.">Buuxi faahfaahinta hoose — waxay qaadanaysaa wax ka yar hal daqiiqo.</p>' +
        '<form class="form" id="requestForm" novalidate>' +
          '<div class="form__row">' +
            '<label class="field"><span><span data-en="Your name">Magacaaga</span> <b class="req">*</b></span><input type="text" name="name" autocomplete="name" required placeholder="Tusaale: Cabdi Axmed" data-en-ph="e.g. Abdi Ahmed"><small class="field__err" data-err="name"></small></label>' +
            '<label class="field"><span><span data-en="Phone number">Lambarka telefoonka</span> <b class="req">*</b></span><input type="tel" name="phone" autocomplete="tel" inputmode="tel" required placeholder="+252 6X XXX XXXX"><small class="field__err" data-err="phone"></small></label>' +
          '</div>' +
          '<label class="field"><span><span data-en="Service required">Adeegga aad u baahan tahay</span> <b class="req">*</b></span>' +
            '<select name="service" required>' +
              '<option value="" data-en="— Choose a service —">— Dooro adeeg —</option>' +
              '<optgroup label="Xakameynta Cayayaanka" data-en-label="Pest Control">' +
                '<option value="pest-cockroach" data-en="Cockroaches">Baranbaro</option>' +
                '<option value="pest-bedbug" data-en="Bedbugs">Dhilqo</option>' +
                '<option value="pest-mosquito" data-en="Mosquitoes">Kaneeco</option>' +
                '<option value="pest-ant" data-en="Ants">Qudhaanjo</option>' +
                '<option value="pest-termite" data-en="Termites">Aboor</option>' +
                '<option value="pest-rodent" data-en="Rats &amp; mice">Jiir</option>' +
                '<option value="pest-other" data-en="Other household pests">Cayayaan kale</option>' +
              '</optgroup>' +
              '<optgroup label="Nadaafadda" data-en-label="Cleaning">' +
                '<option value="clean-deep" data-en="Deep cleaning (home)">Nadiifin qoto dheer (guri)</option>' +
                '<option value="clean-kitchen" data-en="Kitchen cleaning">Nadiifinta jikada</option>' +
                '<option value="clean-bathroom" data-en="Bathroom cleaning">Nadiifinta musqusha</option>' +
                '<option value="clean-apartment" data-en="Apartment cleaning">Nadiifinta guryaha dabaqyada</option>' +
                '<option value="clean-commercial" data-en="Commercial cleaning (office, mall, hotel)">Nadaafadda ganacsiga (xafiis, mool, hoteel)</option>' +
                '<option value="clean-construction" data-en="Post-construction cleaning">Nadiifinta kadib dhismaha</option>' +
              '</optgroup>' +
              '<optgroup label="Qaadista Qashinka" data-en-label="Garbage Collection">' +
                '<option value="garbage-home" data-en="Garbage collection — home / apartment">Qaadista qashinka — guri / dabaq</option>' +
                '<option value="garbage-business" data-en="Garbage collection — hotel / business">Qaadista qashinka — hoteel / ganacsi</option>' +
                '<option value="garbage-hospital" data-en="Garbage collection — hospital">Qaadista qashinka — isbitaal</option>' +
              '</optgroup>' +
            '</select><small class="field__err" data-err="service"></small></label>' +
          '<fieldset class="field"><legend><span data-en="Property type">Nooca goobta</span> <b class="req">*</b></legend>' +
            '<div class="seg">' +
              '<label><input type="radio" name="ptype" value="residential" checked><span>' + ic("home") + '<span data-en="Residential">Guri</span></span></label>' +
              '<label><input type="radio" name="ptype" value="commercial"><span>' + ic("building") + '<span data-en="Commercial">Ganacsi</span></span></label>' +
            '</div></fieldset>' +
          '<label class="field"><span><span data-en="Location">Goobta</span> <b class="req">*</b></span><input type="text" name="location" autocomplete="address-level2" required placeholder="Tusaale: Hodan, Muqdisho" data-en-ph="e.g. Hodan, Mogadishu"><small class="field__err" data-err="location"></small></label>' +
          '<label class="field"><span data-en="Describe the problem">Sharax dhibaatada</span><textarea name="details" rows="4" placeholder="Tusaale: Baranbaro ayaa jikada ku badan, guri 3 qol ah." data-en-ph="e.g. Cockroaches in the kitchen, 3-bedroom house."></textarea></label>' +
          '<button type="submit" class="btn btn--primary btn--block">' + ic("check") + '<span data-en="Submit request">Dir codsiga</span></button>' +
          '<p class="form__fine" data-en="We only use your details to respond to your request.">Xogtaada waxaan u isticmaalnaa oo keliya inaan kaaga jawaabno codsigaaga.</p>' +
        '</form>' +
      '</div>' +
      '<div class="confirm" id="confirm" hidden tabindex="-1" aria-live="polite">' +
        '<div class="confirm__icon">' + ic("check") + '</div>' +
        '<h3 id="confirmTitle"></h3>' +
        '<p data-en="Your request is ready. Send it to us on WhatsApp with one tap — or call us directly.">Codsigaagu waa diyaar. Hal taabasho ku soo dir WhatsApp — ama si toos ah noo wac.</p>' +
        '<div class="confirm__summary" id="confirmSummary"></div>' +
        '<div class="confirm__btns">' +
          P.map(function (p) {
            return '<a class="btn btn--wa btn--block" data-confirm-wa="' + p.intl + '" target="_blank" rel="noopener">' + ic("wa") + '<span data-en="Send via WhatsApp">Ku dir WhatsApp</span>&nbsp;' + p.display + '</a>';
          }).join("") +
          '<a class="btn btn--outline btn--block" href="tel:+' + P[0].intl + '">' + ic("phone") + '<span data-en="Or call">Ama wac</span>&nbsp;' + P[0].display + '</a>' +
        '</div>' +
        '<button type="button" class="confirm__reset" id="confirmReset" data-en="Send another request">Dir codsi kale</button>' +
      '</div>' +
    '</div>' +
  '</div></section>';

  /* ---------- Floating contact + picker ---------- */
  var floating =
  '<button type="button" class="fab" data-pick="wa">' + ic("wa") + '<span data-en="Chat on WhatsApp">WhatsApp</span></button>' +
  '<div class="mbar">' +
    '<button type="button" class="btn btn--navy" data-pick="call">' + ic("phone") + '<span data-en="Call">Wac</span></button>' +
    '<button type="button" class="btn btn--wa" data-pick="wa">' + ic("wa") + '<span>WhatsApp</span></button>' +
  '</div>' +
  '<div class="picker" id="picker" hidden>' +
    '<div class="picker__backdrop" data-close></div>' +
    '<div class="picker__card" role="dialog" aria-modal="true" aria-labelledby="pickerTitle">' +
      '<button type="button" class="picker__x" data-close aria-label="Xir" data-en-aria="Close">' + ic("close") + '</button>' +
      '<h3 id="pickerTitle"></h3>' +
      '<p id="pickerSub"></p>' +
      P.map(function (p) {
        return '<a class="picker__opt" data-num="' + p.intl + '" data-call="' + (p.call ? "yes" : "no") + '"><span class="picker__ic">' + ic("phone") + '</span>' + p.display + '</a>';
      }).join("") +
    '</div>' +
  '</div>';

  function mount(name, html) {
    document.querySelectorAll('[data-component="' + name + '"]').forEach(function (el) { el.outerHTML = html; });
  }
  mount("header", header);
  mount("footer", footer);
  mount("contact", contact);
  document.body.insertAdjacentHTML("beforeend", floating);
})();
