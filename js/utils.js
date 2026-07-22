/**
 * The Digital Mind Palace — core namespace & shared utilities.
 *
 * Loaded first. Creates the single global `window.MindPalace` that every
 * other module hangs off, so nothing else leaks into global scope.
 * Classic scripts (not ES modules) are used deliberately so the site runs
 * from the filesystem (file://) with no server or build step.
 */
(function () {
  "use strict";

  var MindPalace = {
    /** Feature modules register themselves here; js/main.js runs their init(). */
    modules: {},

    /** Cross-module runtime state. */
    state: {
      /** True once the visitor has passed through the gateway. */
      entered: false
    },

    /** Shared DOM & math helpers. */
    utils: {
      /** querySelector shorthand. */
      $: function (selector, ctx) {
        return (ctx || document).querySelector(selector);
      },
      /** querySelectorAll shorthand, returned as a real Array. */
      $$: function (selector, ctx) {
        return Array.prototype.slice.call((ctx || document).querySelectorAll(selector));
      },
      /** Constrain a value to [min, max]. */
      clamp: function (value, min, max) {
        return Math.min(max, Math.max(min, value));
      },
      /** Linear interpolation between a and b by t (0–1). */
      lerp: function (a, b, t) {
        return a + (b - a) * t;
      }
    },

    /** Environment flags, resolved once at startup. */
    env: {
      prefersReducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      isTouch: window.matchMedia("(hover: none), (pointer: coarse)").matches,
      /** Device pixel ratio, capped at 2 to keep canvas work cheap. */
      dpr: Math.min(window.devicePixelRatio || 1, 2)
    }
  };

  window.MindPalace = MindPalace;
})();
