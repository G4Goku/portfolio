# The Digital Mind Palace — Gokul Suresh

An interactive personal portfolio built as a "mind palace": visitors arrive through an
animated gateway and explore chambers — a memory timeline, a universe of project
planets, a skill constellation, a thought lab, an achievement vault, a future roadmap
and a terminal-style contact experience.

**Zero dependencies.** Plain HTML, CSS and JavaScript — no frameworks, no build tools,
no external libraries or fonts.

## Running it

Open `index.html` directly in a browser, or serve the folder with any static server:

```sh
npx serve .
# or
python -m http.server
```

> Classic deferred scripts (not ES modules) are used deliberately so the site also
> works from `file://` with no server.

## Project structure

```
portfolio/
├── index.html              Markup only — all styling and behaviour is external
├── assets/
│   └── images/
│       └── profile.png     Profile portrait
├── css/                    Loaded in order: tokens → base → components → layout → sections
│   ├── tokens.css          Design tokens (colours, fluid type/spacing scales, motion)
│   ├── base.css            Reset, element defaults, utilities, shared keyframes, a11y overrides
│   ├── components.css      Reusable pieces: buttons, chips, glass, section headers, scroll-reveal
│   ├── layout.css          Page chrome: loader, gateway, nav, cursor, progress bar, footer
│   └── sections.css        The eight chambers, in page order
└── js/                     One IIFE module per concern, on a single `MindPalace` namespace
    ├── utils.js            Namespace bootstrap, DOM/math helpers, environment flags
    ├── data.js             All structured content (projects, skills, copy)
    ├── loader.js           Boot screen sequence
    ├── gateway.js          Arrival experience / portal entry
    ├── background.js       Star-particle canvas
    ├── cursor.js           Custom cursor (dot + trailing ring)
    ├── effects.js          Scroll reveal, magnetic hover, 3D tilt
    ├── navigation.js       Nav bar, section spy, mobile menu, scroll progress
    ├── identity.js         Hero: role rotator, stat counters
    ├── timeline.js         Memory corridor: drag scroll, arrows, progress
    ├── universe.js         Project planets: parallax + detail modal
    ├── constellation.js    Skill constellation canvas + legend + tooltip
    ├── vault.js            Achievement vault door
    ├── roadmap.js          Roadmap spine fill on scroll
    ├── terminal.js         Contact terminal commands & simulated transmission
    └── main.js             Entry point — boots every module in order
```

## Conventions

- **CSS** — design tokens only in `tokens.css`; every other file consumes variables.
  BEM-flavoured class names, state classes prefixed `is-`/`menu-`, fluid values via
  `clamp()`, one section per commented block.
- **JS** — strict mode everywhere; no globals except `window.MindPalace`. Each file
  registers a module (`MP.modules.<name> = { init() }`); `main.js` controls boot
  order. Content edits belong in `data.js`, behaviour edits in the feature module.
- **Accessibility** — semantic landmarks, `aria` on interactive experiences, full
  `prefers-reduced-motion` support, visually-hidden fallback list for the canvas
  skill constellation.
