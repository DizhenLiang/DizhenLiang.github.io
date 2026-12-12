(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  root.classList.add("js");

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var supportsObserver = "IntersectionObserver" in window;

  /* ---------- scroll progress + active nav ---------- */
  var progress = doc.getElementById("scroll-progress");
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll(".nav a[href^='#']"));
  var sections = navLinks
    .map(function (link) { return doc.querySelector(link.getAttribute("href")); })
    .filter(Boolean);
  var scheduled = false;

  function formatNumber(value, decimals) {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  }

  function updateChrome() {
    var scrollable = doc.documentElement.scrollHeight - window.innerHeight;
    var ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progress) {
      progress.style.transform = "scaleX(" + Math.max(0, Math.min(1, ratio)) + ")";
    }

    var marker = window.scrollY + Math.min(180, window.innerHeight * 0.25);
    var active = null;
    sections.forEach(function (section) {
      if (section.offsetTop <= marker) active = section.id;
    });
    navLinks.forEach(function (link) {
      if (link.getAttribute("href") === "#" + active) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    scheduled = false;
  }

  function requestChromeUpdate() {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateChrome);
    }
  }

  window.addEventListener("scroll", requestChromeUpdate, { passive: true });
  window.addEventListener("resize", requestChromeUpdate);
  updateChrome();

  /* ---------- reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));

  function revealAll() {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  if (reduceMotion || !supportsObserver) {
    revealAll();
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- animated counters ---------- */
  var counters = Array.prototype.slice.call(doc.querySelectorAll("[data-count]"));

  function setCounterFinal(el) {
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var target = parseFloat(el.getAttribute("data-count"));
    if (!isNaN(target)) el.textContent = formatNumber(target, decimals);
  }

  function animateCounter(el) {
    if (reduceMotion) {
      setCounterFinal(el);
      return;
    }
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (isNaN(target) || el.dataset.counted === "true") return;
    el.dataset.counted = "true";

    var duration = 1100;
    var start = null;
    function frame(now) {
      if (start === null) start = now;
      var p = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatNumber(target * eased, decimals);
      if (p < 1) window.requestAnimationFrame(frame);
      else el.textContent = formatNumber(target, decimals);
    }
    window.requestAnimationFrame(frame);
  }

  if (reduceMotion || !supportsObserver) {
    counters.forEach(setCounterFinal);
  } else {
    var counterObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.45 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  /* ---------- ruler bars ---------- */
  var rulers = Array.prototype.slice.call(doc.querySelectorAll(".ruler"));
  if (reduceMotion || !supportsObserver) {
    rulers.forEach(function (el) { el.classList.add("is-active"); });
  } else {
    var rulerObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-active");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    rulers.forEach(function (el) { rulerObserver.observe(el); });
  }

  /* ---------- restrained hero parallax ---------- */
  var hero = doc.querySelector(".hero");
  var heroVisual = doc.getElementById("hero-visual");
  var finePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  if (hero && heroVisual && !reduceMotion && finePointer) {
    hero.addEventListener("pointermove", function (event) {
      var rect = hero.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      heroVisual.style.setProperty("--px", (x * 14).toFixed(2) + "px");
      heroVisual.style.setProperty("--py", (y * 10).toFixed(2) + "px");
    });
    hero.addEventListener("pointerleave", function () {
      heroVisual.style.setProperty("--px", "0px");
      heroVisual.style.setProperty("--py", "0px");
    });
  }
})();
