/* ==========================================================================
   Mahboub Anvari, portfolio
   Two behaviours only: the mobile menu, and the lightbox.
   No framework, no library, no licence to worry about.
   ========================================================================== */
(function () {
  "use strict";

  /* ----------------------------------------------------------------------
     Mobile menu
     ---------------------------------------------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");

  function closeNav() {
    document.body.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    // A resize past the breakpoint must not leave the page in a half state.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) closeNav();
    });
  }

  /* ----------------------------------------------------------------------
     Lightbox
     Every element with [data-work] on the page becomes one slide, in
     document order, so the sequence a visitor steps through matches the
     sequence they see on the page.
     ---------------------------------------------------------------------- */
  var box = document.getElementById("lightbox");
  if (!box) return;

  var works = Array.prototype.slice.call(document.querySelectorAll("[data-work]"));
  if (!works.length) return;

  var imgEl = box.querySelector(".lightbox__img");
  var capEl = box.querySelector(".lightbox__caption");
  var countEl = box.querySelector(".lightbox__count");
  var prevBtn = box.querySelector("[data-lb='prev']");
  var nextBtn = box.querySelector("[data-lb='next']");
  var closeBtn = box.querySelector("[data-lb='close']");

  // Serve the WebP copy of the full-size image where the browser can decode
  // it, and the JPEG everywhere else. Tested once, not per image.
  var useWebp = (function () {
    try {
      return document.createElement("canvas")
        .toDataURL("image/webp").indexOf("data:image/webp") === 0;
    } catch (e) { return false; }
  })();

  var index = 0;
  var lastFocused = null;
  var scrollY = 0;

  function meta(el) {
    return {
      src: (useWebp && el.getAttribute("data-full-webp")) || el.getAttribute("data-full"),
      title: el.getAttribute("data-title") || "",
      year: el.getAttribute("data-year") || "",
      medium: el.getAttribute("data-medium") || "",
      size: el.getAttribute("data-size") || ""
    };
  }

  function preload(i) {
    var el = works[i];
    if (!el) return;
    var src = (useWebp && el.getAttribute("data-full-webp")) || el.getAttribute("data-full");
    if (src) { var p = new Image(); p.src = src; }
  }

  function show(i) {
    index = (i + works.length) % works.length;
    var m = meta(works[index]);

    imgEl.src = m.src;
    // The alt text names the work, so a screen reader announces which
    // painting is on screen rather than an empty image.
    imgEl.alt = m.title ? m.title + ", painting by Mahboub Anvari" : "";

    var details = [m.medium, m.size, m.year].filter(Boolean).join("  \u00B7  ");
    capEl.innerHTML =
      '<span class="caption__title"></span><span class="caption__meta"></span>';
    capEl.querySelector(".caption__title").textContent = m.title;
    capEl.querySelector(".caption__meta").textContent = details;

    countEl.textContent = (index + 1) + " / " + works.length;

    preload(index + 1);
    preload(index - 1);
  }

  function lockScroll() {
    scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = -scrollY + "px";
    document.body.style.width = "100%";
  }

  function unlockScroll() {
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    window.scrollTo(0, scrollY);
  }

  function open(i) {
    lastFocused = document.activeElement;
    show(i);
    box.classList.add("is-open");
    box.removeAttribute("aria-hidden");
    lockScroll();
    closeBtn.focus();
  }

  function close() {
    box.classList.remove("is-open");
    box.setAttribute("aria-hidden", "true");
    unlockScroll();
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  works.forEach(function (el, i) {
    el.addEventListener("click", function () { open(i); });
  });

  prevBtn.addEventListener("click", function () { show(index - 1); });
  nextBtn.addEventListener("click", function () { show(index + 1); });
  closeBtn.addEventListener("click", close);

  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("is-open")) {
      if (e.key === "Escape") closeNav();
      return;
    }
    if (e.key === "Escape")     { close(); }
    if (e.key === "ArrowLeft")  { show(index - 1); }
    if (e.key === "ArrowRight") { show(index + 1); }

    // Keep Tab inside the lightbox while it is open.
    if (e.key === "Tab") {
      var stops = [prevBtn, nextBtn, closeBtn];
      var pos = stops.indexOf(document.activeElement);
      e.preventDefault();
      var next = e.shiftKey ? pos - 1 : pos + 1;
      stops[(next + stops.length) % stops.length].focus();
    }
  });

  /* Swipe, so the gallery works the way a phone gallery is expected to. */
  var startX = 0, startY = 0, tracking = false;

  box.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });

  box.addEventListener("touchend", function (e) {
    if (!tracking) return;
    tracking = false;
    var dx = e.changedTouches[0].clientX - startX;
    var dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
      show(dx < 0 ? index + 1 : index - 1);
    }
  }, { passive: true });
})();
