/**
 * Module: vault
 * The achievement vault: turning the wheel (click, Enter or Space)
 * spins the mechanism, swings the door open and reveals the
 * achievements behind it. Opening is one-way — vaults don't reseal.
 */
(function (MP) {
  "use strict";

  const { $ } = MP.utils;

  MP.modules.vault = {
    init() {
      const scene = $("#vault-scene");
      const door = $("#vault-door");
      const status = $("#vault-status");
      const hub = $(".vault-wheel .hub");

      const openVault = () => {
        if (scene.classList.contains("is-open")) return;
        scene.classList.add("is-open");
        door.setAttribute("aria-expanded", "true");
        status.textContent = "Access granted";
        hub.textContent = "🔓";
      };

      door.addEventListener("click", openVault);
      door.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openVault();
        }
      });
    }
  };
})(window.MindPalace);
