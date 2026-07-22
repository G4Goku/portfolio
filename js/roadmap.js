/**
 * Module: roadmap
 * The future-roadmap spine: the glowing line fills as the visitor
 * scrolls through the section.
 */
(function (MP) {
  "use strict";

  const { $, clamp } = MP.utils;

  MP.modules.roadmap = {
    init() {
      const track = $("#roadmap-track");
      const fill = $("#road-fill");

      const update = () => {
        const rect = track.getBoundingClientRect();
        const progress = clamp((window.innerHeight * 0.75 - rect.top) / rect.height, 0, 1);
        fill.style.height = `${progress * 100}%`;
      };

      window.addEventListener("scroll", update, { passive: true });
      update();
    }
  };
})(window.MindPalace);
