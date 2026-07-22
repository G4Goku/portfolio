/**
 * The Digital Mind Palace — entry point.
 *
 * Loaded last (all scripts use `defer`, so the DOM is parsed and every
 * module has registered itself on MindPalace.modules by the time this
 * runs). Initializes each module in a deliberate order: chrome first,
 * then chambers top-to-bottom.
 */
(function (MP) {
  "use strict";

  /** Module boot order. */
  const INIT_ORDER = [
    "loader",
    "gateway",
    "background",
    "cursor",
    "effects",
    "navigation",
    "identity",
    "timeline",
    "universe",
    "constellation",
    "vault",
    "roadmap",
    "terminal"
  ];

  function boot() {
    for (const name of INIT_ORDER) {
      const module = MP.modules[name];
      if (module && typeof module.init === "function") {
        module.init();
      } else {
        // A missing module is a wiring bug — surface it instead of failing silently.
        console.warn(`[MindPalace] module "${name}" is missing or has no init()`);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window.MindPalace);
