/**
 * Module: effects
 * Site-wide micro-interactions:
 *   - scroll-reveal ([data-reveal] → .is-revealed via IntersectionObserver)
 *   - magnetic hover ([data-magnetic] pulls toward the cursor)
 *   - 3D tilt cards ([data-tilt] rotate toward the cursor)
 * Pointer effects are skipped on touch devices and reduced motion;
 * scroll-reveal always runs so content is never hidden.
 */
(function (MP) {
  "use strict";

  const { $$ } = MP.utils;

  MP.modules.effects = {
    init() {
      this.initReveal();
      if (!MP.env.isTouch && !MP.env.prefersReducedMotion) {
        this.initMagnetic();
        this.initTilt();
      }
    },

    /** Reveal elements as they enter the viewport (one-shot per element). */
    initReveal() {
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

      $$("[data-reveal]").forEach((el) => observer.observe(el));
    },

    /** Elements gently follow the cursor while hovered. */
    initMagnetic() {
      const STRENGTH = 14;

      $$("[data-magnetic]").forEach((el) => {
        el.addEventListener("mousemove", (event) => {
          const rect = el.getBoundingClientRect();
          const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * STRENGTH;
          const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * STRENGTH;
          el.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        });
        el.addEventListener("mouseleave", () => {
          el.style.transform = "";
        });
      });
    },

    /** Cards rotate subtly toward the cursor for a depth effect. */
    initTilt() {
      $$("[data-tilt]").forEach((el) => {
        el.addEventListener("mousemove", (event) => {
          const rect = el.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width - 0.5;
          const py = (event.clientY - rect.top) / rect.height - 0.5;
          el.style.transform = `perspective(800px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg) translateY(-6px)`;
        });
        el.addEventListener("mouseleave", () => {
          el.style.transform = "";
        });
      });
    }
  };
})(window.MindPalace);
