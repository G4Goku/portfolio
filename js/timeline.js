/**
 * Module: timeline
 * The horizontal memory corridor: drag-to-scroll, previous/next arrows,
 * a progress bar tracking scroll position, and vertical-wheel capture
 * so the corridor scrolls horizontally while hovered.
 */
(function (MP) {
  "use strict";

  const { $ } = MP.utils;

  MP.modules.timeline = {
    init() {
      const track = $("#timeline-track");
      const fill = $("#timeline-fill");

      // --- Drag to scroll -----------------------------------------------
      let dragging = false;
      let dragStartX = 0;
      let dragStartScroll = 0;

      track.addEventListener("pointerdown", (event) => {
        dragging = true;
        dragStartX = event.clientX;
        dragStartScroll = track.scrollLeft;
        track.classList.add("is-dragging");
        track.setPointerCapture(event.pointerId);
      });
      track.addEventListener("pointermove", (event) => {
        if (!dragging) return;
        track.scrollLeft = dragStartScroll - (event.clientX - dragStartX);
      });
      ["pointerup", "pointercancel"].forEach((type) => track.addEventListener(type, () => {
        dragging = false;
        track.classList.remove("is-dragging");
      }));

      // --- Progress bar ---------------------------------------------------
      const updateProgress = () => {
        const max = track.scrollWidth - track.clientWidth;
        fill.style.width = `${max > 0 ? (track.scrollLeft / max) * 100 : 100}%`;
      };
      track.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();

      // --- Arrow buttons ---------------------------------------------------
      const cardWidth = () => ($(".memory-card")?.offsetWidth || 320) + 24;
      $("#tl-prev").addEventListener("click", () => track.scrollBy({ left: -cardWidth(), behavior: "smooth" }));
      $("#tl-next").addEventListener("click", () => track.scrollBy({ left: cardWidth(), behavior: "smooth" }));

      // --- Vertical wheel scrolls the corridor while hovering it ----------
      // Releases the wheel back to the page once the corridor hits an edge.
      track.addEventListener("wheel", (event) => {
        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          const max = track.scrollWidth - track.clientWidth;
          const atEdge =
            (event.deltaY > 0 && track.scrollLeft >= max - 2) ||
            (event.deltaY < 0 && track.scrollLeft <= 2);
          if (!atEdge) {
            event.preventDefault();
            track.scrollLeft += event.deltaY;
          }
        }
      }, { passive: false });
    }
  };
})(window.MindPalace);
