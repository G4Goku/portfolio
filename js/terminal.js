/**
 * Module: terminal
 * The communication array — a faux terminal with a small command set,
 * typed-out output, command history (arrow keys) and a simulated
 * message transmission. Boots the first time it scrolls into view.
 */
(function (MP) {
  "use strict";

  const { $ } = MP.utils;

  MP.modules.terminal = {
    init() {
      const body = $("#terminal-body");
      const form = $("#terminal-form");
      const input = $("#terminal-input");
      const history = [];
      let historyIdx = -1;
      let booted = false;

      /** Append a line instantly. Returns the element for later mutation. */
      const print = (text, cls = "sys", useHTML = false) => {
        const line = document.createElement("div");
        line.className = `t-line ${cls}`;
        if (useHTML) line.innerHTML = text;
        else line.textContent = text;
        body.appendChild(line);
        body.scrollTop = body.scrollHeight;
        return line;
      };

      /** Type a line character by character (instant under reduced motion). */
      const type = (text, cls = "sys", speed = 12) => new Promise((resolve) => {
        if (MP.env.prefersReducedMotion) {
          print(text, cls);
          resolve();
          return;
        }
        const line = print("", cls);
        let i = 0;
        const interval = setInterval(() => {
          line.textContent = text.slice(0, ++i);
          body.scrollTop = body.scrollHeight;
          if (i >= text.length) {
            clearInterval(interval);
            resolve();
          }
        }, speed);
      });

      /** Simulated message transmission with progress animation. */
      const transmit = async (message) => {
        print(`payload: "${message}"`, "sys");
        const line = print("transmitting", "warn");
        if (!MP.env.prefersReducedMotion) {
          for (let i = 0; i < 6; i++) {
            await new Promise((r) => setTimeout(r, 220));
            line.textContent = "transmitting" + ".".repeat((i % 3) + 1) + " ▓".repeat(i + 1);
          }
        }
        line.textContent = "transmission complete ✓";
        line.className = "t-line ok";
        await type("Message relayed to Gokul's inbox. Expect a response within one Earth day.", "ok", 10);
        print("(demo mode: for a guaranteed delivery, email hello@gokulsuresh.dev)", "sys");
      };

      /** Command registry — keys are the exact lowercase input. */
      const commands = {
        help() {
          print("Available commands:", "accent");
          print("  help            — this list");
          print("  whoami          — who is on the other end");
          print("  email           — get the email address");
          print("  socials         — all the orbits");
          print("  projects        — quick project index");
          print("  message <text>  — transmit a message to Gokul");
          print("  clear           — wipe the console");
          print("  sudo hire-me    — try it 😏");
        },
        whoami() {
          print("Gokul Suresh — Full-Stack Engineer & Product Designer", "ok");
          print("Kochi, India · UTC+5:30 · currently open to new orbits");
          print("6 yrs experience · 32 products shipped · 140k users reached");
        },
        email() {
          print("→ hello@gokulsuresh.dev", "ok");
          print("(click it in the cards on the left, or copy away)", "sys");
        },
        socials() {
          print("github    → github.com/gokulsuresh", "accent");
          print("linkedin  → linkedin.com/in/gokulsuresh", "accent");
          print("x/twitter → @gokulbuilds", "accent");
        },
        projects() {
          Object.values(MP.data.projects).forEach((project) =>
            print(`◉ ${project.title} — ${project.tagline.split("—")[0].split(".")[0]}`, "sys"));
          print("scroll up to the Project Universe to explore each planet.", "warn");
        },
        clear() {
          body.innerHTML = "";
        },
        "sudo hire-me"() {
          print("[sudo] password for visitor: ********", "sys");
          print("Permission granted. Excellent decision. 🚀", "ok");
          print("Drafting an offer letter template… just kidding. Email hello@gokulsuresh.dev", "sys");
        }
      };

      /** Welcome banner, played once when the section scrolls into view. */
      const boot = async () => {
        await type("MINDPALACE COMMUNICATION ARRAY v4.2.0", "accent", 8);
        await type("secure channel established — encryption: quantum-ish 🔐", "sys", 6);
        await type("Gokul is reachable through this relay.", "sys", 6);
        print(" ");
        print("Type 'help' to list commands.", "warn");
        print(" ");
      };

      // --- Input handling ----------------------------------------------------
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const raw = input.value.trim();
        if (!raw) return;
        input.value = "";
        history.push(raw);
        historyIdx = history.length;
        print(`visitor@mindpalace:~$ ${raw}`, "user");

        const lower = raw.toLowerCase();
        if (commands[lower]) {
          commands[lower]();
        } else if (lower.startsWith("message ")) {
          await transmit(raw.slice(8).trim());
        } else if (lower === "message") {
          print("usage: message <your text> — e.g. message Let's build something", "warn");
        } else if (lower === "exit" || lower === "quit") {
          print("There is no exit from a mind palace. Only new rooms. 🚪", "warn");
        } else {
          print(`command not found: ${raw}`, "warn");
          print("try 'help' for the list of known commands.", "sys");
        }
        print(" ");
      });

      // Command history with arrow keys.
      input.addEventListener("keydown", (event) => {
        if (event.key === "ArrowUp") {
          event.preventDefault();
          if (historyIdx > 0) input.value = history[--historyIdx] || "";
        }
        if (event.key === "ArrowDown") {
          event.preventDefault();
          if (historyIdx < history.length) input.value = history[++historyIdx] || "";
        }
      });

      // Clicking anywhere in the terminal focuses the input.
      $(".terminal").addEventListener("click", () => input.focus());

      // Boot the terminal the first time it scrolls into view.
      new IntersectionObserver((entries, observer) => {
        if (entries[0].isIntersecting && !booted) {
          booted = true;
          boot();
          observer.disconnect();
        }
      }, { threshold: 0.3 }).observe($("#contact"));
    }
  };
})(window.MindPalace);
