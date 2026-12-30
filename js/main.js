/* ==========================================================================
   main.js — small enhancements shared by every page
   ==========================================================================

   What this file does:
   1. Draws the site header and footer from the settings in site-config.js,
      so they only have to be written once for the whole site.
   2. (Removed: there is no menu button; all page links always show.)
   3. Fills in business details (phone, email, etc.) anywhere a page has a
      data-site="..." attribute, so they always match site-config.js.
   4. Highlights the menu link for the page you're on.

   Normally you won't need to edit this file. Business details live in
   js/site-config.js and all styling lives in css/styles.css.
   ========================================================================== */

(function () {
  "use strict";

  var SITE = window.SITE;
  if (!SITE) {
    console.error("site-config.js did not load: check the <script> tags at the bottom of the page.");
    return;
  }

  /* ---------- Small helpers ---------- */

  // Makes text safe to insert into HTML (so a stray "<" in a setting can't break the page)
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Google Maps link for the office address in site-config.js. On phones
  // this usually opens the Maps app; on computers, Google Maps in a tab.
  // Used by the footer and by data-site-href="map" (section 3).
  function mapUrl() {
    var b = SITE.business;
    var address = b.street + ", " + b.city + ", " + b.state + " " + b.zip;
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address);
  }

  // Reads a nested setting by name, e.g. get("business.city") -> "Bel Air"
  function get(path) {
    return path.split(".").reduce(function (obj, key) {
      return obj == null ? undefined : obj[key];
    }, SITE);
  }

  // Turns "/services", "/services.html" or "services.html#x" into "services".
  // Works both when opening files directly and on hosts with clean URLs.
  function pageName(href) {
    var path = href.split("#")[0].split("?")[0];
    var last = path.replace(/\/+$/, "").split("/").pop() || "index";
    return last.replace(/\.html$/, "") || "index";
  }

  // Logo image if one is set in site-config.js, otherwise the text version.
  // Used by both the header and the footer.
  // Pass a logo path to use a different logo file (the footer passes the
  // white version, SITE.footerLogo); otherwise the header logo is used.
  function brandHTML(logo) {
    var b = SITE.business;
    logo = logo || SITE.headerLogo;
    return logo
      ? '<img class="wordmark__logo" src="' + esc(logo) + '" alt="' + esc(b.name + " " + b.tagline) + '">'
      : '<span class="wordmark__name">' + esc(b.name) + "</span>" +
        '<span class="wordmark__tagline">' + esc(b.tagline) + "</span>";
  }


  /* ---------- 1a. Header ---------- */

  function renderHeader(el) {
    var b = SITE.business;
    var brand = brandHTML();

    // Page links. If a link has a shortLabel (e.g. "Pay"), both labels are
    // written and CSS shows the short one only on the narrowest phones.
    var links = SITE.nav.map(function (item) {
      var text = item.shortLabel
        ? '<span class="site-nav__short">' + esc(item.shortLabel) + "</span>" +
          '<span class="site-nav__full">' + esc(item.label) + "</span>"
        : esc(item.label);
      return '<li><a class="site-nav__link" href="' + esc(item.href) + '">' + text + "</a></li>";
    }).join("");

    el.innerHTML =
      '<div class="container site-header__inner">' +
        '<a class="wordmark" href="index.html" aria-label="' + esc(b.name) + ' home">' + brand + "</a>" +

        // The black Contact button at the top right. On phones/tablets the
        // nav below wraps onto its own second row; on desktop CSS moves it
        // next to the logo.
        '<div class="site-header__actions">' +
          '<a class="btn btn--gold header-cta" href="' + esc(SITE.cta.href) + '">' + esc(SITE.cta.label) + "</a>" +
        "</div>" +

        // Every page link is always visible (no hidden menu)
        '<nav class="site-nav" id="site-nav" aria-label="Main">' +
          '<ul class="site-nav__list">' + links + "</ul>" +
        "</nav>" +
      "</div>";
  }


  /* ---------- 1b. Footer ---------- */

  function renderFooter(el) {
    var b = SITE.business;
    var year = new Date().getFullYear();

    var links = SITE.nav.map(function (item) {
      return '<li><a href="' + esc(item.href) + '">' + esc(item.label) + "</a></li>";
    }).join("");

    // The Contact page is the header button, not a menu item, so add it here
    links += '<li><a href="' + esc(SITE.cta.href) + '">' + esc(SITE.cta.label) + "</a></li>";

    el.innerHTML =
      '<div class="container">' +
        '<div class="site-footer__grid">' +

          '<div class="site-footer__about">' +
            '<a class="wordmark" href="index.html" aria-label="' + esc(b.name) + ' home">' + brandHTML(SITE.footerLogo) + "</a>" +
            // One short line under the logo (business.description in
            // site-config.js). The full company name is deliberately NOT
            // shown here: it appears only once, on the About page.
            "<p>" + esc(b.description) + "</p>" +
          "</div>" +

          "<div>" +
            '<h2 class="site-footer__heading">Contact</h2>' +
            '<ul class="site-footer__list">' +
              '<li><a href="tel:' + esc(SITE.phone.tel) + '">' + esc(SITE.phone.display) + "</a></li>" +
              '<li><a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + "</a></li>" +
              // Address opens Google Maps in a new tab
              '<li><a href="' + esc(mapUrl()) + '" target="_blank" rel="noopener">' +
                esc(b.street) + "<br>" + esc(b.city) + ", " + esc(b.state) + " " + esc(b.zip) +
                '<span class="visually-hidden"> (opens Google Maps in a new tab)</span></a></li>' +
              "<li>Serving " + esc(b.serviceArea) + "</li>" +
            "</ul>" +
          "</div>" +

          '<nav aria-label="Footer">' +
            '<h2 class="site-footer__heading">Company</h2>' +
            '<ul class="site-footer__list">' + links + "</ul>" +
          "</nav>" +

        "</div>" +

        '<div class="site-footer__legal">' +
          "<span>&copy; " + year + " " + esc(b.name) + "</span>" +
          // Some photos (Creative Commons BY / BY-SA) must credit their
          // photographer. The list is on its own page, opened in a new tab.
          '<a href="credits.html" target="_blank" rel="noopener">Image credits<span class="visually-hidden"> (opens in a new tab)</span></a>' +
        "</div>" +
      "</div>";
  }


  /* ---------- 2. (Phone menu button removed: page links are always
     visible in the header now, as a second row on phones.) ---------- */


  /* ---------- 3. Fill in data-site="..." fields ----------
     Examples you can use in any page:
       <a data-site="phone"></a>          -> clickable phone number
       <a data-site="email"></a>          -> clickable email address
       <span data-site="business.city"></span> -> "Bel Air"
     Put sensible fallback text inside the tag; it's replaced on load.

     data-site-href sets only the link, leaving the text you wrote alone:
       <a data-site-href="phone">Call us</a>   -> links to tel:...
       <a data-site-href="email">Email us</a>  -> links to mailto:...
       <a data-site-href="map">Our office</a>  -> links to Google Maps
     Any other name links to that setting, e.g. data-site-href="cta.href" */

  function fillSiteFields() {
    document.querySelectorAll("[data-site-href]").forEach(function (el) {
      var key = el.getAttribute("data-site-href");
      var url = key === "phone" ? "tel:" + SITE.phone.tel
              : key === "email" ? "mailto:" + SITE.email
              : key === "map"   ? mapUrl()
              : get(key);
      if (url) el.setAttribute("href", url);
    });

    document.querySelectorAll("[data-site]").forEach(function (el) {
      var key = el.getAttribute("data-site");

      if (key === "phone") {
        el.textContent = SITE.phone.display;
        if (el.tagName === "A") el.href = "tel:" + SITE.phone.tel;
      } else if (key === "email") {
        el.textContent = SITE.email;
        if (el.tagName === "A") el.href = "mailto:" + SITE.email;
      } else {
        var value = get(key);
        if (value != null) el.textContent = value;
      }
    });
  }


  /* ---------- 4. Highlight the current page in the menus ---------- */

  function markCurrentPage() {
    var current = pageName(window.location.pathname);
    document.querySelectorAll(".site-nav__link, .site-footer__list a").forEach(function (a) {
      var href = a.getAttribute("href");
      if (href && href.indexOf(":") === -1 && pageName(href) === current) {
        a.setAttribute("aria-current", "page");
      }
    });
  }


  /* ---------- 5. Hero slideshow (cross-fading background photos) ----------
     Looks for <section data-slideshow data-interval="6000"> containing
     several <img class="hero__slide">. Every few seconds it moves the
     .is-active class to the next photo; the CSS does the fading.
     • Pauses while the browser tab is hidden (saves battery).
     • For people who turned on "reduce motion" (e.g. Windows "Animation
       effects" off), photos still cross-fade but the slow zoom is turned
       off in the CSS. Gentle fades are the accepted reduced-motion option.
     • The pause/play button lets anyone stop the movement.
     • The left/right arrow buttons (.hero__arrow) step back or forward
       by one photo. After a click the timer restarts, so the photo you
       picked gets its full time on screen. */

  function setupSlideshow() {
    var root = document.querySelector("[data-slideshow]");
    if (!root) return;

    var slides = root.querySelectorAll(".hero__slide");
    if (slides.length < 2) return;                 // nothing to rotate

    var interval = parseInt(root.getAttribute("data-interval"), 10) || 6000;
    var button = root.querySelector(".hero__pause");
    var label = button && button.querySelector(".visually-hidden");
    var arrows = root.querySelectorAll(".hero__arrow");
    var current = 0;
    var timer = null;
    var pausedByUser = false;

    // Shows the photo `step` places away (1 = next, -1 = previous)
    function go(step) {
      var previous = slides[current];
      current = (current + step + slides.length) % slides.length;

      // Clear the photo from two steps ago, keep the outgoing one underneath
      slides.forEach(function (s) { s.classList.remove("was-active"); });
      previous.classList.remove("is-active");
      previous.classList.add("was-active");
      slides[current].classList.add("is-active");
    }

    function next() { go(1); }

    // Arrow buttons: only shown when JavaScript is running
    arrows.forEach(function (arrow) {
      arrow.hidden = false;
      arrow.addEventListener("click", function () {
        go(arrow.hasAttribute("data-prev") ? -1 : 1);
        stop();                                    // restart the timer...
        start();                                   // ...unless the user paused it
      });
    });

    function start() {
      if (timer || pausedByUser || document.hidden) return;
      timer = setInterval(next, interval);
    }

    function stop() {
      clearInterval(timer);
      timer = null;
    }

    function updateButton() {
      if (!button) return;
      button.setAttribute("aria-pressed", String(pausedByUser));
      label.textContent = pausedByUser ? "Play background slideshow" : "Pause background slideshow";
    }

    if (button) {
      button.hidden = false;                       // only shown when JS is running
      button.addEventListener("click", function () {
        pausedByUser = !pausedByUser;
        if (pausedByUser) { stop(); } else { next(); start(); }
        updateButton();
      });
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });

    updateButton();
    start();
  }


  /* ---------- 6. Contact form (contact.html) ----------
     Sends the form to the service set in site-config.js → forms.quoteEndpoint
     (Web3Forms) without leaving the page. When it's sent, the form is
     replaced by the green checkmark box; if it fails, an error shows.
     If no endpoint is set yet, pressing Send explains that the form isn't
     connected and points people to the phone number and email instead. */

  function setupQuoteForm() {
    var form = document.querySelector("[data-quote-form]");
    if (!form) return;

    // Put the cursor in the field marked data-autofocus (the project
    // description), but only on computers: a mouse/trackpad that can
    // hover. On phones and tablets it would pop the keyboard up and
    // cover the page the moment it opens. preventScroll keeps the page
    // at the top so the banner still shows.
    var first = form.querySelector("[data-autofocus]");
    if (first && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      first.focus({ preventScroll: true });
    }

    var status = form.querySelector("[data-form-status]");
    var button = form.querySelector("[type=submit]");
    var success = document.querySelector("[data-form-success]");   // "successfully sent" box
    var endpoint = SITE.forms && SITE.forms.quoteEndpoint;

    function show(message, type) {
      status.hidden = false;
      status.className = "notice" + (type ? " notice--" + type : "");
      status.textContent = message;
    }

    var notConnected = "Sorry, the online form isn't connected yet. Please call " +
      SITE.phone.display + " or email " + SITE.email + " and we'll get back to you.";

    form.addEventListener("submit", function (e) {
      e.preventDefault();                          // we send it ourselves below

      if (!endpoint) { show(notConnected, "error"); return; }

      // Spam trap: bots fill in every field, people never see this one
      var trap = form.querySelector("[name=botcheck]");
      if (trap && trap.value) return;

      // Everything typed into the form, plus the Web3Forms settings from
      // site-config.js: the key (which inbox to use), subject and sender name
      var data = new FormData(form);
      data.append("access_key", SITE.forms.accessKey);
      data.append("subject", SITE.forms.subject);
      data.append("from_name", SITE.forms.fromName);

      button.disabled = true;
      button.textContent = "Sending…";

      fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Status " + response.status);
          form.reset();
          status.hidden = true;                    // clear any earlier error

          // Swap the form for the green checkmark box, and bring it into
          // view (the Send button is far down the page on phones)
          form.hidden = true;
          success.hidden = false;
          success.focus({ preventScroll: true });
          success.scrollIntoView({ block: "center" });
        })
        .catch(function () {
          show("Sorry, something went wrong sending your request. Please call " +
            SITE.phone.display + " or email " + SITE.email + ".", "error");
        })
        .then(function () {                        // runs either way
          button.disabled = false;
          button.textContent = "Send request";
        });
    });
  }


  /* ---------- 7. Show / hide buttons (e.g. "More info" on services.html) ----------
     A button with  data-toggle  and  aria-controls="some-id"  opens and
     closes the element with that id. The element starts hidden (only when
     JavaScript runs, so without it the content is still readable).
     aria-expanded tells screen readers and the CSS whether it's open. */

  function setupToggles() {
    document.querySelectorAll("[data-toggle]").forEach(function (button) {
      var panel = document.getElementById(button.getAttribute("aria-controls"));
      if (!panel) return;

      var open = button.getAttribute("aria-expanded") === "true";
      panel.hidden = !open;

      button.addEventListener("click", function () {
        open = !open;
        button.setAttribute("aria-expanded", String(open));
        panel.hidden = !open;
      });
    });
  }


  /* ---------- Run everything ---------- */

  var header = document.querySelector("[data-site-header]");
  var footer = document.querySelector("[data-site-footer]");
  if (header) renderHeader(header);
  if (footer) renderFooter(footer);

  fillSiteFields();
  markCurrentPage();
  setupSlideshow();
  setupQuoteForm();
  setupToggles();
})();
