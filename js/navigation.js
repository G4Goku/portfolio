/**
 * Module: navigation
 * The floating pill nav and page chrome:
 *   - scroll progress bar
 *   - hide-on-scroll-down / show-on-scroll-up behaviour
 *   - section spy (highlights the active nav link)
 *   - mobile full-screen menu
 *   - back-to-top button
 */
(function (MP) {
  "use strict";

  const { $, $$ } = MP.utils;

  /** Section ids the nav links to, in page order. */
  const SECTION_IDS = ["memories", "universe", "constellation", "lab", "vault", "roadmap", "contact"];

  MP.modules.navigation = {
    init() {
      const nav = $("#nav");
      const progressFill = $("#scroll-progress-fill");
      const navToggle = $("#nav-toggle");
      let lastY = 0;

      // --- Section spy -------------------------------------------------
      const spyObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            $$(".nav-links a").forEach((link) =>
              link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
          }
        }
      }, { rootMargin: "-40% 0px -55% 0px" });

      SECTION_IDS
        .map((id) => document.getElementById(id))
        .forEach((section) => section && spyObserver.observe(section));

      // --- Progress bar + hide/show nav on scroll ----------------------
      window.addEventListener("scroll", () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progressFill.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

        if (MP.state.entered) {
          if (y > lastY && y > 400) {
            nav.classList.add("is-hidden");
            nav.classList.remove("is-visible");
          } else {
            nav.classList.remove("is-hidden");
            nav.classList.add("is-visible");
          }
        }
        lastY = y;
      }, { passive: true });

      // --- Mobile menu --------------------------------------------------
      navToggle.addEventListener("click", () => {
        const open = document.body.classList.toggle("menu-open");
        navToggle.setAttribute("aria-expanded", String(open));
      });

      $$(".mobile-menu a").forEach((link) => link.addEventListener("click", () => {
        document.body.classList.remove("menu-open");
        navToggle.setAttribute("aria-expanded", "false");
      }));

      // --- Back to top ----------------------------------------------------
      $("#back-to-top").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: MP.env.prefersReducedMotion ? "auto" : "smooth" });
      });
    }
  };
})(window.MindPalace);
