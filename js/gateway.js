/**
 * Module: gateway
 * The arrival experience — the animated portal visitors pass through.
 * Entering unlocks page scroll, reveals the navigation and removes the
 * gateway from the DOM once its exit animation completes.
 */
(function (MP) {
  "use strict";

  const { $ } = MP.utils;

  MP.modules.gateway = {
    init() {
      const gateway = $("#gateway");
      const enterBtn = $("#enter-btn");
      const nav = $("#nav");

      const enterPalace = () => {
        if (MP.state.entered) return;
        MP.state.entered = true;

        gateway.classList.add("is-entering");
        const delay = MP.env.prefersReducedMotion ? 0 : 950;

        setTimeout(() => {
          gateway.classList.add("is-open");
          document.body.classList.remove("is-locked");
          nav.classList.add("is-visible");
        }, delay);

        // Remove entirely once the fade-out transition has finished.
        setTimeout(() => gateway.remove(), delay + 1200);
      };

      enterBtn.addEventListener("click", enterPalace);

      // The hint says "press Enter" — honour it (but never steal Enter
      // from form fields such as the terminal input).
      window.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !MP.state.entered && document.activeElement.tagName !== "INPUT") {
          enterPalace();
        }
      });
    }
  };
})(window.MindPalace);
