/**
 * Module: constellation
 * The skill night-sky: a canvas of twinkling skill stars clustered by
 * group, connected by constellation lines. Hover reveals a tooltip;
 * legend buttons highlight one galaxy at a time. A visually-hidden
 * list mirrors the data for screen readers.
 */
(function (MP) {
  "use strict";

  const { $, $$, clamp } = MP.utils;

  MP.modules.constellation = {
    init() {
      const canvas = $("#constellation-canvas");
      const ctx = canvas.getContext("2d");
      const tooltip = $("#constellation-tooltip");
      const legendWrap = $("#constellation-legend");
      const groups = MP.data.skillGroups;
      const skills = MP.data.skills;
      const dpr = MP.env.dpr;

      let width = 0;
      let height = 0;
      let activeGroup = null;
      let hoverSkill = null;
      let starNodes = [];

      // --- Layout ---------------------------------------------------------
      const layout = () => {
        const rect = canvas.parentElement.getBoundingClientRect();
        width = rect.width;
        height = canvas.offsetHeight || 500;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Compute pixel positions; clamp inside the canvas with padding.
        const PAD = 46;
        const spread = width < 640 ? 1.55 : 1; // spread clusters more on narrow screens
        starNodes = skills.map((skill) => {
          const group = groups[skill.g];
          return Object.assign({}, skill, {
            x: clamp((group.cx + skill.dx * spread) * width, PAD, width - PAD),
            y: clamp((group.cy + skill.dy * spread) * height, PAD, height - PAD),
            tw: Math.random() * Math.PI * 2,
            r: skill.lvl === "Expert" ? 4.4 : skill.lvl === "Advanced" ? 3.4 : 2.6
          });
        });
      };

      // --- Render loop ------------------------------------------------------
      const draw = (time) => {
        ctx.clearRect(0, 0, width, height);

        // Constellation lines: each star connects to its 2 nearest siblings
        // in the same group.
        for (const key of Object.keys(groups)) {
          const nodes = starNodes.filter((n) => n.g === key);
          const group = groups[key];
          const dimmed = activeGroup && activeGroup !== key;

          ctx.strokeStyle = group.color + (dimmed ? "22" : "55");
          ctx.lineWidth = 1;
          for (const node of nodes) {
            const nearest = nodes
              .filter((other) => other !== node)
              .sort((a, b) =>
                Math.hypot(a.x - node.x, a.y - node.y) - Math.hypot(b.x - node.x, b.y - node.y))
              .slice(0, 2);
            for (const other of nearest) {
              ctx.beginPath();
              ctx.moveTo(node.x, node.y);
              ctx.lineTo(other.x, other.y);
              ctx.stroke();
            }
          }

          // Group label above the cluster.
          const cx = nodes.reduce((sum, n) => sum + n.x, 0) / nodes.length;
          const cy = Math.min(...nodes.map((n) => n.y)) - 24;
          ctx.font = "600 11px " + getComputedStyle(document.body).getPropertyValue("--font-mono");
          ctx.textAlign = "center";
          ctx.fillStyle = group.color + (dimmed ? "44" : "cc");
          ctx.fillText(group.label.toUpperCase(), cx, Math.max(cy, 16));
        }

        // Stars.
        for (const node of starNodes) {
          const group = groups[node.g];
          const dimmed = activeGroup && activeGroup !== node.g;
          const isHover = hoverSkill === node;
          const twinkle = MP.env.prefersReducedMotion ? 1 : 0.65 + 0.35 * Math.sin(time / 700 + node.tw);
          const radius = node.r * (isHover ? 1.9 : 1) * twinkle;

          // Glow halo.
          const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius * 5);
          gradient.addColorStop(0, group.color + (dimmed ? "26" : isHover ? "aa" : "66"));
          gradient.addColorStop(1, "transparent");
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius * 5, 0, Math.PI * 2);
          ctx.fill();

          // Core.
          ctx.fillStyle = dimmed ? group.color + "55" : "#ffffff";
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        requestAnimationFrame(draw);
      };

      // --- Hover handling -----------------------------------------------------
      const pickSkill = (x, y) => {
        let best = null;
        let bestDist = 26;
        for (const node of starNodes) {
          const dist = Math.hypot(node.x - x, node.y - y);
          if (dist < bestDist) {
            bestDist = dist;
            best = node;
          }
        }
        return best;
      };

      canvas.addEventListener("pointermove", (event) => {
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const hit = pickSkill(x, y);
        hoverSkill = hit;
        canvas.style.cursor = hit ? "pointer" : "crosshair";

        if (hit) {
          const group = groups[hit.g];
          tooltip.innerHTML = `
            <div class="ct-name"><span class="ct-dot" style="background:${group.color};box-shadow:0 0 8px ${group.color}"></span>${hit.name}</div>
            <div class="ct-meta">${group.label} · ${hit.lvl} · ${hit.yrs} yr${hit.yrs > 1 ? "s" : ""}</div>
            <div class="ct-desc">${hit.d}</div>`;
          tooltip.style.left = `${clamp(hit.x + 18, 8, width - 250)}px`;
          tooltip.style.top = `${clamp(hit.y - 14, 8, height - 110)}px`;
          tooltip.classList.add("is-visible");
        } else {
          tooltip.classList.remove("is-visible");
        }
      });
      canvas.addEventListener("pointerleave", () => {
        hoverSkill = null;
        tooltip.classList.remove("is-visible");
      });

      // --- Legend ------------------------------------------------------------
      for (const [key, group] of Object.entries(groups)) {
        const btn = document.createElement("button");
        btn.className = "legend-btn";
        btn.style.setProperty("--c", group.color);
        btn.innerHTML = `<span class="dot"></span>${group.label} <span style="opacity:.55">· ${skills.filter((s) => s.g === key).length}</span>`;
        btn.setAttribute("aria-pressed", "false");
        btn.addEventListener("click", () => {
          activeGroup = activeGroup === key ? null : key;
          $$(".legend-btn", legendWrap).forEach((b) => {
            b.classList.remove("is-active");
            b.setAttribute("aria-pressed", "false");
          });
          if (activeGroup) {
            btn.classList.add("is-active");
            btn.setAttribute("aria-pressed", "true");
          }
        });
        legendWrap.appendChild(btn);
      }

      // --- Accessible fallback list --------------------------------------------
      $("#skills-fallback").innerHTML = skills
        .map((s) => `<li>${s.name} — ${groups[s.g].label}, ${s.lvl}, ${s.yrs} years. ${s.d}</li>`)
        .join("");

      layout();
      requestAnimationFrame(draw);
      window.addEventListener("resize", layout);
    }
  };
})(window.MindPalace);
