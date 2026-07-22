/**
 * Module: loader
 * The boot screen — plays a short "Mind Palace OS" startup sequence,
 * then fades out to reveal the gateway.
 */
(function (MP) {
  "use strict";

  const { $ } = MP.utils;

  MP.modules.loader = {
    init() {
      const loader = $("#loader");
      const fill = $("#loader-fill");
      const status = $("#loader-status");
      const lines = MP.data.bootLines;

      // Reduced motion: skip the theatrics entirely.
      if (MP.env.prefersReducedMotion) {
        loader.classList.add("is-done");
        return;
      }

      let step = 0;
      const tick = () => {
        status.textContent = lines[step];
        fill.style.width = `${((step + 1) / lines.length) * 100}%`;
        step += 1;
        if (step < lines.length) {
          setTimeout(tick, 260);
        } else {
          setTimeout(() => loader.classList.add("is-done"), 420);
        }
      };
      tick();
    }
  };
})(window.MindPalace);
