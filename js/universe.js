/**
 * Module: universe
 * The project planets: gentle mouse parallax over the universe box, and
 * the project-detail modal (content injected from MP.data.projects).
 */
(function (MP) {
  "use strict";

  const { $, $$ } = MP.utils;

  MP.modules.universe = {
    init() {
      this.initParallax();
      this.initModal();
    },

    /** Planets drift subtly toward the cursor, scaled by their depth. */
    initParallax() {
      if (MP.env.isTouch || MP.env.prefersReducedMotion) return;

      const space = $("#universe-space");

      space.addEventListener("mousemove", (event) => {
        const rect = space.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        $$(".planet-system").forEach((planet) => {
          const depth = Number(planet.dataset.depth) || 0.5;
          planet.style.translate = `${px * 26 * depth}px ${py * 20 * depth}px`;
        });
      });
      space.addEventListener("mouseleave", () => {
        $$(".planet-system").forEach((planet) => {
          planet.style.translate = "";
        });
      });
    },

    /** Click a planet → expand its detail dialog. Esc / backdrop closes. */
    initModal() {
      const modal = $("#project-modal");
      const modalCard = $("#project-modal-card");
      const modalContent = $("#project-modal-content");
      let lastFocused = null;

      const openProject = (key) => {
        const project = MP.data.projects[key];
        if (!project) return;

        modalCard.style.setProperty("--modal-glow", project.glow);
        modalCard.style.setProperty("--modal-accent", project.accent);
        modalContent.innerHTML = `
          <p class="pm-orbit-tag">${project.tag}</p>
          <h3 class="pm-title" id="pm-title-el">${project.title}</h3>
          <p class="pm-tagline">${project.tagline}</p>
          <div class="pm-section">
            <h4>Mission log</h4>
            <p>${project.overview}</p>
          </div>
          <div class="pm-section">
            <h4>Technology onboard</h4>
            <div class="pm-tech">${project.tech.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
          </div>
          <div class="pm-section">
            <h4>Gravity well — the hard problem</h4>
            <p>${project.challenge}</p>
          </div>
          <div class="pm-section">
            <h4>Impact readings</h4>
            <div class="pm-results">
              ${project.results.map(([num, label]) => `<div class="pm-result"><strong>${num}</strong><span>${label}</span></div>`).join("")}
            </div>
          </div>`;

        lastFocused = document.activeElement;
        modal.classList.add("is-open");
        document.body.classList.add("is-modal-open");
        $(".project-modal-close").focus();
      };

      const closeProject = () => {
        modal.classList.remove("is-open");
        document.body.classList.remove("is-modal-open");
        if (lastFocused) lastFocused.focus();
      };

      $$(".planet").forEach((planet) =>
        planet.addEventListener("click", () => openProject(planet.dataset.project)));
      $$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeProject));
      window.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("is-open")) closeProject();
      });
    }
  };
})(window.MindPalace);
