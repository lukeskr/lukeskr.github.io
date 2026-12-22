/*
 * Small progressive enhancements for the site. Everything here is optional:
 * without JavaScript the pages still show all content.
 *  - scroll reveal animations
 *  - rotating research focus on the home page
 *  - animated counters on the home page
 *  - "show all news" toggle
 *  - publication search and type filters
 *  - copy-citation buttons
 */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var extra = document.querySelectorAll(".list__item, .cv-item, .cv-skill-group, .cv-service article");
    Array.prototype.forEach.call(extra, function (el) { el.classList.add("reveal"); });

    var items = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add("is-visible"); });
      return;
    }
    // Anything already on screen stays visible, so nothing flickers on load.
    var vh = window.innerHeight || document.documentElement.clientHeight;
    Array.prototype.forEach.call(items, function (el) {
      if (el.getBoundingClientRect().top < vh) el.classList.add("is-visible");
    });
    document.documentElement.classList.add("js-reveal");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    Array.prototype.forEach.call(items, function (el, i) {
      el.style.setProperty("--reveal-delay", (i % 6) * 60 + "ms");
      observer.observe(el);
    });
  }

  /* ---------- Rotating words ---------- */
  function initRotator() {
    var el = document.querySelector(".rotator[data-words]");
    if (!el) return;
    var words = el.getAttribute("data-words").split("|");
    if (reduceMotion || words.length < 2) return;
    var i = -1;
    function next() {
      i = (i + 1) % words.length;
      el.classList.add("is-out");
      setTimeout(function () {
        el.textContent = words[i];
        el.classList.remove("is-out");
      }, 280);
    }
    setTimeout(function () { next(); setInterval(next, 2800); }, 1800);
  }

  /* ---------- Counters ---------- */
  function initCounters() {
    var nums = document.querySelectorAll("[data-count]");
    if (!nums.length || reduceMotion || !("IntersectionObserver" in window)) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        var el = entry.target, target = parseInt(el.getAttribute("data-count"), 10) || 0;
        var start = null, duration = 900;
        function step(ts) {
          if (start === null) start = ts;
          var p = Math.min((ts - start) / duration, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        }
        el.textContent = "0";
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    Array.prototype.forEach.call(nums, function (el) { observer.observe(el); });
  }

  /* ---------- News toggle ---------- */
  function initNews() {
    var btn = document.querySelector("[data-news-toggle]");
    if (!btn) return;
    var list = document.querySelector(".news-list");
    list.classList.add("is-collapsed");
    btn.hidden = false;
    btn.addEventListener("click", function () {
      var open = list.classList.toggle("is-collapsed") === false;
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Show less" : "Show all news";
      if (open) {
        Array.prototype.forEach.call(list.querySelectorAll(".news-item--extra"), function (el) {
          el.classList.add("is-visible");
        });
      }
    });
  }

  /* ---------- Publication and talk filters ---------- */
  // The toolbar can set data-items (CSS selector of the cards) and data-noun
  // (plural word for the count); the defaults suit the publications page.
  function initPubFilters() {
    var toolbar = document.querySelector("[data-pub-toolbar]");
    if (!toolbar) return;
    toolbar.hidden = false;

    var itemSel = toolbar.getAttribute("data-items") || ".publication-card";
    var noun = toolbar.getAttribute("data-noun") || "publications";
    var cards = document.querySelectorAll(itemSel);
    var groups = document.querySelectorAll(".publication-group");
    var search = toolbar.querySelector(".pub-search");
    var buttons = toolbar.querySelectorAll(".pub-filter");
    var count = toolbar.querySelector(".pub-count");
    var empty = document.querySelector(".pub-empty");
    var activeType = "all";

    // Hide filter buttons for types that have no items.
    Array.prototype.forEach.call(buttons, function (b) {
      var f = b.getAttribute("data-filter");
      if (f !== "all" && !document.querySelector(itemSel + '[data-type="' + f + '"]')) b.hidden = true;
    });

    function apply() {
      var terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      var shown = 0;
      Array.prototype.forEach.call(cards, function (card) {
        var hay = card.getAttribute("data-search") || "";
        var okType = activeType === "all" || card.getAttribute("data-type") === activeType;
        var okText = terms.every(function (t) { return hay.indexOf(t) !== -1; });
        var show = okType && okText;
        card.hidden = !show;
        if (show) { shown++; card.classList.add("is-visible"); }
      });
      Array.prototype.forEach.call(groups, function (g) {
        g.hidden = !g.querySelector(".publication-card:not([hidden])");
      });
      count.textContent = shown === cards.length
        ? cards.length + " " + noun
        : "Showing " + shown + " of " + cards.length;
      if (empty) empty.hidden = shown !== 0;
    }

    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener("click", function () {
        activeType = b.getAttribute("data-filter");
        Array.prototype.forEach.call(buttons, function (o) {
          var on = o === b;
          o.classList.toggle("is-active", on);
          o.setAttribute("aria-pressed", String(on));
        });
        apply();
      });
    });
    search.addEventListener("input", apply);
    apply();
  }

  /* ---------- Copy citation ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  function initCite() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest(".pub-cite");
      if (!btn) return;
      var original = btn.innerHTML;
      copyText(btn.getAttribute("data-citation")).then(function () {
        btn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Copied';
        btn.classList.add("is-copied");
      }, function () {
        window.prompt("Copy citation:", btn.getAttribute("data-citation"));
      }).then(function () {
        setTimeout(function () { btn.innerHTML = original; btn.classList.remove("is-copied"); }, 1800);
      });
    });
  }

  /* ---------- Modal: video player and photo lightbox ---------- */
  var modal = null, lastFocus = null, gallery = [], galleryIndex = 0;

  function buildModal() {
    if (modal) return modal;
    modal = document.createElement("div");
    modal.className = "site-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.hidden = true;
    modal.innerHTML =
      '<div class="site-modal__backdrop" data-modal-close></div>' +
      '<div class="site-modal__dialog">' +
      '  <button type="button" class="site-modal__close" data-modal-close aria-label="Close"><i class="fas fa-xmark" aria-hidden="true"></i></button>' +
      '  <button type="button" class="site-modal__nav site-modal__nav--prev" aria-label="Previous photo"><i class="fas fa-chevron-left" aria-hidden="true"></i></button>' +
      '  <div class="site-modal__body"></div>' +
      '  <button type="button" class="site-modal__nav site-modal__nav--next" aria-label="Next photo"><i class="fas fa-chevron-right" aria-hidden="true"></i></button>' +
      '  <p class="site-modal__caption"></p>' +
      '</div>';
    document.body.appendChild(modal);

    modal.addEventListener("click", function (e) {
      if (e.target.closest("[data-modal-close]")) closeModal();
    });
    modal.querySelector(".site-modal__nav--prev").addEventListener("click", function () { stepGallery(-1); });
    modal.querySelector(".site-modal__nav--next").addEventListener("click", function () { stepGallery(1); });

    document.addEventListener("keydown", function (e) {
      if (modal.hidden) return;
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") stepGallery(-1);
      else if (e.key === "ArrowRight") stepGallery(1);
    });

    // Swipe left/right on touch screens to browse photos.
    var touchX = null;
    modal.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    modal.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) stepGallery(dx < 0 ? 1 : -1);
      touchX = null;
    });
    return modal;
  }

  function openModal(kind, label) {
    buildModal();
    lastFocus = document.activeElement;
    modal.className = "site-modal site-modal--" + kind;
    modal.setAttribute("aria-label", label || "");
    modal.hidden = false;
    document.documentElement.classList.add("has-modal");
    modal.querySelector(".site-modal__close").focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.querySelector(".site-modal__body").innerHTML = ""; // stops video playback
    document.documentElement.classList.remove("has-modal");
    if (lastFocus) lastFocus.focus();
  }

  function showPhoto() {
    var item = gallery[galleryIndex];
    var body = modal.querySelector(".site-modal__body");
    var img = item.querySelector("img");
    body.innerHTML = "";
    var big = document.createElement("img");
    big.src = item.getAttribute("href");
    big.alt = img ? img.alt : "";
    body.appendChild(big);
    modal.querySelector(".site-modal__caption").textContent =
      (item.getAttribute("data-caption") || "") +
      (gallery.length > 1 ? "  (" + (galleryIndex + 1) + " / " + gallery.length + ")" : "");
    var multi = gallery.length > 1;
    modal.querySelector(".site-modal__nav--prev").hidden = !multi;
    modal.querySelector(".site-modal__nav--next").hidden = !multi;
  }

  function stepGallery(dir) {
    if (!modal || modal.hidden || gallery.length < 2) return;
    galleryIndex = (galleryIndex + dir + gallery.length) % gallery.length;
    showPhoto();
  }

  function initModal() {
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;

      var videoLink = e.target.closest && e.target.closest("[data-video-id]");
      if (videoLink) {
        e.preventDefault();
        var id = encodeURIComponent(videoLink.getAttribute("data-video-id"));
        var title = videoLink.getAttribute("data-video-title") || "Video";
        openModal("video", title);
        gallery = [];
        modal.querySelector(".site-modal__nav--prev").hidden = true;
        modal.querySelector(".site-modal__nav--next").hidden = true;
        modal.querySelector(".site-modal__caption").textContent = title;
        var frame = document.createElement("iframe");
        frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
        frame.title = title;
        frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        frame.allowFullscreen = true;
        var body = modal.querySelector(".site-modal__body");
        body.innerHTML = "";
        body.appendChild(frame);
        return;
      }

      var photoLink = e.target.closest && e.target.closest("[data-lightbox]");
      if (photoLink) {
        e.preventDefault();
        var group = photoLink.getAttribute("data-lightbox");
        gallery = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox="' + group + '"]'));
        galleryIndex = Math.max(0, gallery.indexOf(photoLink));
        openModal("photo", "Photo viewer");
        showPhoto();
      }
    });
  }

  ready(function () {
    initReveal();
    initRotator();
    initCounters();
    initNews();
    initPubFilters();
    initCite();
    initModal();
  });
})();
