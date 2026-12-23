/* Eka Prasetyo — portfolio interactions (no dependencies). */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- mobile navigation ----- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    var setNav = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      links.classList.toggle("open", open);
    };
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    links.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
    document.addEventListener("click", function (event) {
      if (!event.target.closest(".nav")) setNav(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 920) setNav(false);
    });
  }

  /* ----- human-in-the-loop approval demo ----- */
  var demo = document.getElementById("demo");
  if (demo) {
    var approve = demo.querySelector("[data-approve]");
    var reject = demo.querySelector("[data-reject]");
    var result = demo.querySelector(".gate-result");
    var defaultText = result ? result.textContent.trim() : "";
    var finish = function (approved) {
      demo.setAttribute("data-state", approved ? "approved" : "rejected");
      if (result) {
        result.innerHTML = approved
          ? "<b>Disetujui.</b> Pesanan dibuat, nomor order dikembalikan ke user. Aksi tidak pernah dijalankan sebelum gate ini.<button type=\"button\" class=\"again\" data-reset>Coba lagi</button>"
          : "<b>Ditolak.</b> Tidak ada pesanan atau pesan yang dikirim. Draft disimpan untuk ditinjau ulang.<button type=\"button\" class=\"again\" data-reset>Ulangi</button>";
      }
      if (approve) approve.disabled = true;
      if (reject) reject.disabled = true;
    };
    var reset = function () {
      demo.setAttribute("data-state", "idle");
      if (result) result.textContent = defaultText;
      if (approve) approve.disabled = false;
      if (reject) reject.disabled = false;
    };
    if (approve) approve.addEventListener("click", function () { finish(true); });
    if (reject) reject.addEventListener("click", function () { finish(false); });
    if (result) {
      result.addEventListener("click", function (event) {
        if (event.target.closest("[data-reset]")) reset();
      });
    }
  }

  /* ----- reveal on scroll ----- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (revealItems.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (el) { el.classList.add("in"); });
    } else {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      revealItems.forEach(function (el) { observer.observe(el); });
    }
  }

  /* ----- current year in footer ----- */
  var yearEls = document.querySelectorAll("[data-year]");
  var year = String(new Date().getFullYear());
  yearEls.forEach(function (el) { el.textContent = year; });
})();
