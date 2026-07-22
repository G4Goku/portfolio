/**
 * Module: background
 * The star-particle canvas behind everything. Stars drift, twinkle,
 * parallax slightly with scroll, and connect to the cursor with faint
 * "neural" lines. Pauses while the tab is hidden; skipped entirely
 * under prefers-reduced-motion.
 */
(function (MP) {
  "use strict";

  const { $, clamp } = MP.utils;

  MP.modules.background = {
    init() {
      if (MP.env.prefersReducedMotion) return;

      const canvas = $("#space-canvas");
      const ctx = canvas.getContext("2d");
      const dpr = MP.env.dpr;
      const mouse = { x: -9999, y: -9999 };

      let stars = [];
      let rafId = 0;
      let scrollYCache = 0;

      const resize = () => {
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Star density scales with viewport area, within sane bounds.
        const count = clamp(Math.floor((window.innerWidth * window.innerHeight) / 16000), 50, 150);
        stars = Array.from({ length: count }, () => ({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          r: Math.random() * 1.5 + 0.3,
          depth: Math.random() * 0.7 + 0.3, // parallax layer
          vx: (Math.random() - 0.5) * 0.08,
          vy: (Math.random() - 0.5) * 0.08,
          tw: Math.random() * Math.PI * 2,  // twinkle phase
          hue: Math.random() > 0.85 ? "124,108,255" : Math.random() > 0.5 ? "76,201,240" : "230,232,255"
        }));
      };

      const draw = (time) => {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (const star of stars) {
          star.x += star.vx;
          star.y += star.vy;
          if (star.x < -5) star.x = window.innerWidth + 5;
          if (star.x > window.innerWidth + 5) star.x = -5;
          if (star.y < -5) star.y = window.innerHeight + 5;
          if (star.y > window.innerHeight + 5) star.y = -5;

          const twinkle = 0.5 + 0.5 * Math.sin(time / 900 + star.tw);
          const parallaxY = (scrollYCache * star.depth * 0.06) % window.innerHeight;
          let y = star.y - parallaxY;
          if (y < 0) y += window.innerHeight;

          ctx.beginPath();
          ctx.arc(star.x, y, star.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${star.hue},${0.25 + twinkle * 0.55})`;
          ctx.fill();

          // Connect to cursor when near — the "neural" feel.
          const dist = Math.hypot(star.x - mouse.x, y - mouse.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(star.x, y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(124,108,255,${(1 - dist / 130) * 0.28})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        rafId = requestAnimationFrame(draw);
      };

      resize();
      rafId = requestAnimationFrame(draw);

      window.addEventListener("resize", resize);
      window.addEventListener("mousemove", (event) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
      });
      window.addEventListener("scroll", () => {
        scrollYCache = window.scrollY;
      }, { passive: true });

      // Don't burn frames while the tab is hidden.
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          cancelAnimationFrame(rafId);
        } else {
          rafId = requestAnimationFrame(draw);
        }
      });
    }
  };
})(window.MindPalace);
