/**
 * Module: cursor
 * Custom two-part cursor: a dot pinned to the pointer and a ring that
 * trails it with lerp smoothing. The ring grows over interactive
 * elements. Removed entirely on touch devices and reduced motion.
 */
(function (MP) {
  "use strict";

  const { $, lerp } = MP.utils;

  /** Elements that make the ring grow on hover. */
  const HOVER_SELECTOR = "a, button, [data-magnetic], .planet, .note, .memory-card, input, .contact-card";

  MP.modules.cursor = {
    init() {
      const dot = $(".cursor-dot");
      const ring = $(".cursor-ring");

      if (MP.env.isTouch || MP.env.prefersReducedMotion) {
        dot.remove();
        ring.remove();
        return;
      }

      let ringX = -100;
      let ringY = -100;
      let targetX = -100;
      let targetY = -100;

      window.addEventListener("mousemove", (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        dot.style.transform = `translate(${targetX}px, ${targetY}px) translate(-50%,-50%)`;
      });

      (function ringLoop() {
        ringX = lerp(ringX, targetX, 0.16);
        ringY = lerp(ringY, targetY, 0.16);
        ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
        requestAnimationFrame(ringLoop);
      })();

      document.addEventListener("mouseover", (event) => {
        if (event.target.closest(HOVER_SELECTOR)) ring.classList.add("is-hover");
      });
      document.addEventListener("mouseout", (event) => {
        if (event.target.closest(HOVER_SELECTOR)) ring.classList.remove("is-hover");
      });
    }
  };
})(window.MindPalace);
