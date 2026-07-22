/**
 * Module: identity
 * Hero-chamber behaviour: the rotating role phrase (type-out effect)
 * and the count-up stat numbers that animate once scrolled into view.
 */
(function (MP) {
  "use strict";

  const { $, $$, clamp } = MP.utils;

  MP.modules.identity = {
    init() {
      this.initRoleRotator();
      this.initStatCounters();
    },

    /** Cycles through role phrases with a simple type-out effect. */
    initRoleRotator() {
      if (MP.env.prefersReducedMotion) return;

      const roleEl = $("#role-swap");
      const roles = MP.data.roles;
      let roleIdx = 0;

      setInterval(() => {
        roleIdx = (roleIdx + 1) % roles.length;
        const next = roles[roleIdx];
        let i = 0;
        const typer = setInterval(() => {
          roleEl.textContent = next.slice(0, ++i);
          if (i >= next.length) clearInterval(typer);
        }, 42);
      }, 3600);
    },

    /** Counts each [data-count] element up from 0 when it becomes visible. */
    initStatCounters() {
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);

          const target = Number(entry.target.dataset.count);
          if (MP.env.prefersReducedMotion) {
            entry.target.textContent = target;
            continue;
          }

          const start = performance.now();
          const DURATION = 1600;
          (function step(now) {
            const progress = clamp((now - start) / DURATION, 0, 1);
            // Ease-out cubic so the count decelerates into its final value.
            entry.target.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
            if (progress < 1) requestAnimationFrame(step);
          })(start);
        }
      }, { threshold: 0.6 });

      $$("[data-count]").forEach((el) => observer.observe(el));
    }
  };
})(window.MindPalace);
