/**
 * The Digital Mind Palace — content registry.
 *
 * Every piece of structured content (projects, skills, copy used by
 * behaviour code) lives here, so editing content never means touching
 * behaviour code.
 */
(function (MP) {
  "use strict";

  MP.data = {
    /** Loader boot-sequence lines, shown in order. */
    bootLines: [
      "initializing memory core…",
      "indexing 6 project worlds…",
      "mapping skill constellations…",
      "unsealing thought lab…",
      "neural link ready."
    ],

    /** Rotating role phrases in the identity chamber. */
    roles: [
      "digital experiences",
      "realtime systems",
      "design systems",
      "AI-native products",
      "delightful interfaces"
    ],

    /**
     * Project universe — keyed by each planet's data-project attribute.
     * results: array of [metric, label] tuples.
     */
    projects: {
      nebula: {
        tag: "SaaS platform · 2023–present",
        accent: "#8b7cff",
        glow: "rgba(124,108,255,0.3)",
        title: "Nebula Analytics",
        tagline: "Real-time product analytics that renders 50,000 events per second without breaking a sweat.",
        overview: "A self-serve analytics platform for product teams who outgrew spreadsheets but dreaded enterprise tooling. I led the frontend architecture and co-designed the query engine's API surface. Nebula ingests behavioural events and answers questions like 'where do trial users stall?' in under 300ms.",
        tech: ["React", "TypeScript", "Node.js", "ClickHouse", "WebSockets", "Redis", "AWS ECS"],
        challenge: "Rendering live dashboards with 50k+ data points at 60fps. DOM charts collapsed at 5k points, so I built a canvas-based rendering layer with level-of-detail sampling — zoomed out you see aggregates, zoomed in you see raw events. Memory usage dropped 78%.",
        results: [["12k", "monthly active users"], ["300ms", "p95 query latency"], ["40%", "churn reduction for clients"]]
      },
      pulse: {
        tag: "PWA · health · 2022",
        accent: "#5eead4",
        glow: "rgba(94,234,212,0.28)",
        title: "Pulse",
        tagline: "A habit tracker that works on a mountain with no signal — and syncs when you descend.",
        overview: "An offline-first progressive web app for building health habits. Designed for intermittent connectivity: every interaction is instant and local, syncing opportunistically in the background. I designed the product end-to-end and wrote most of the sync engine.",
        tech: ["Svelte", "TypeScript", "IndexedDB", "Supabase", "Service Workers", "CRDTs"],
        challenge: "Conflict-free offline sync. Two devices editing the same habit offline used to produce duplicate streaks. I moved the data model to CRDT-based merge semantics — last-write-wins per field with vector clocks — and sync conflicts disappeared entirely.",
        results: [["30k", "installs"], ["4.8★", "average rating"], ["71%", "30-day retention"]]
      },
      forgeline: {
        tag: "DevOps tooling · 2023",
        accent: "#67d7f5",
        glow: "rgba(76,201,240,0.3)",
        title: "Forgeline",
        tagline: "A CI/CD pipeline visualizer that turns wall-of-text build logs into a living map.",
        overview: "Internal DevOps tool, later open-sourced. Forgeline renders your entire pipeline as an interactive graph — every stage, artifact and test shard — with logs streaming in place. Built after one too many 3 AM deploys spent grepping through 40,000-line logs.",
        tech: ["Go", "gRPC", "D3.js", "WebSockets", "Kubernetes", "OpenTelemetry"],
        challenge: "Streaming logs from hundreds of parallel build shards without melting the browser. Solution: a Go fan-in service that batches and delta-compresses log frames, plus a virtualized log viewer that keeps only the visible window in the DOM.",
        results: [["60%", "faster failure diagnosis"], ["400+", "pipelines visualized daily"], ["1.2k", "GitHub stars"]]
      },
      lumen: {
        tag: "Content platform · 2024",
        accent: "#86efac",
        glow: "rgba(74,222,128,0.26)",
        title: "Lumen CMS",
        tagline: "A headless CMS that creative studios actually enjoy — schema in the morning, live site by lunch.",
        overview: "A headless content platform built for design studios managing dozens of client sites. Editors get a beautiful, fast authoring UI; developers get a typed GraphQL API and instant preview environments. I architected the content modelling system and the migration tooling.",
        tech: ["Node.js", "GraphQL", "PostgreSQL", "S3", "Next.js", "Docker", "Terraform"],
        challenge: "Zero-downtime schema migrations on live content. Editors kept editing while structures changed underneath them. I built a versioned-schema layer where old and new shapes coexist during migration windows, with lazy per-document upgrades on read.",
        results: [["200+", "sites powered"], ["0", "downtime migrations"], ["3×", "faster editorial workflow"]]
      },
      echosense: {
        tag: "AI product · 2025",
        accent: "#ffd479",
        glow: "rgba(251,191,36,0.26)",
        title: "EchoSense",
        tagline: "Meetings end. EchoSense hands you the decisions, owners and deadlines before you reach your desk.",
        overview: "An AI meeting companion that transcribes, identifies speakers, and extracts structured outcomes — decisions made, action items with owners, open questions. Built with a privacy-first architecture: audio is processed and discarded, never stored.",
        tech: ["Python", "FastAPI", "Whisper", "Claude API", "pgvector", "React", "WebRTC"],
        challenge: "Speaker attribution in messy real-world audio — crosstalk, laptops mid-table, accents. Combined diarization embeddings with calendar-participant matching and a confidence threshold that gracefully falls back to 'Speaker 2' rather than guessing wrong.",
        results: [["5h", "saved per team weekly"], ["92%", "action-item accuracy"], ["15", "pilot companies"]]
      },
      orbitui: {
        tag: "Open source · ongoing",
        accent: "#f9a8d4",
        glow: "rgba(244,114,182,0.26)",
        title: "Orbit UI",
        tagline: "A framework-agnostic design system: 40 components, every framework, one source of truth.",
        overview: "My open-source design system built on Web Components — works in React, Vue, Svelte or plain HTML unchanged. Ships with design tokens that sync from Figma via a CLI, full keyboard navigation, and dark mode as a first-class citizen, not an afterthought.",
        tech: ["Web Components", "TypeScript", "Figma API", "CSS custom properties", "Playwright", "Storybook"],
        challenge: "One accessibility tree across every framework's rendering quirks. Built a compliance test harness running 900+ axe-core and keyboard-navigation scenarios against every component in every framework wrapper, on every PR.",
        results: [["2.1k", "GitHub stars"], ["40", "components"], ["100%", "WCAG 2.1 AA coverage"]]
      }
    },

    /**
     * Skill constellation groups.
     * cx/cy are the cluster centres, normalised 0–1 across the canvas.
     */
    skillGroups: {
      frontend: { label: "Frontend", color: "#4cc9f0", cx: 0.16, cy: 0.38 },
      backend:  { label: "Backend",  color: "#7c6cff", cx: 0.40, cy: 0.70 },
      cloud:    { label: "Cloud",    color: "#5eead4", cx: 0.63, cy: 0.32 },
      design:   { label: "Design",   color: "#f472b6", cx: 0.85, cy: 0.64 },
      ai:       { label: "AI",       color: "#fbbf24", cx: 0.48, cy: 0.16 }
    },

    /**
     * Individual skill stars.
     * g: group key · lvl: proficiency · yrs: years of experience
     * dx/dy: normalised offset from the group centre · d: hover description
     */
    skills: [
      { g: "frontend", name: "React",            lvl: "Expert",     yrs: 6, dx: -0.05, dy: -0.08, d: "Concurrent features, RSC, performance profiling" },
      { g: "frontend", name: "TypeScript",       lvl: "Expert",     yrs: 5, dx: 0.05,  dy: -0.05, d: "Strict configs, advanced generics, type-level design" },
      { g: "frontend", name: "CSS Architecture", lvl: "Expert",     yrs: 6, dx: -0.07, dy: 0.04,  d: "Design tokens, layers, container queries" },
      { g: "frontend", name: "Web Animation",    lvl: "Advanced",   yrs: 4, dx: 0.03,  dy: 0.08,  d: "FLIP, spring physics, scroll-driven timelines" },
      { g: "frontend", name: "Svelte",           lvl: "Advanced",   yrs: 3, dx: 0.09,  dy: 0.02,  d: "Compiler-first mindset, stores, transitions" },
      { g: "frontend", name: "Accessibility",    lvl: "Advanced",   yrs: 4, dx: -0.01, dy: -0.12, d: "WCAG 2.1 AA, screen-reader testing, focus systems" },

      { g: "backend", name: "Node.js",    lvl: "Expert",     yrs: 6, dx: -0.06, dy: -0.05, d: "Streams, worker threads, high-throughput APIs" },
      { g: "backend", name: "Go",         lvl: "Advanced",   yrs: 3, dx: 0.05,  dy: -0.08, d: "gRPC services, concurrency patterns, CLIs" },
      { g: "backend", name: "PostgreSQL", lvl: "Advanced",   yrs: 5, dx: -0.03, dy: 0.07,  d: "Query planning, partitioning, zero-downtime migrations" },
      { g: "backend", name: "GraphQL",    lvl: "Advanced",   yrs: 4, dx: 0.07,  dy: 0.04,  d: "Federation, persisted queries, N+1 hunting" },
      { g: "backend", name: "Redis",      lvl: "Proficient", yrs: 4, dx: 0.11,  dy: -0.02, d: "Caching layers, pub/sub, rate limiting" },
      { g: "backend", name: "Python",     lvl: "Proficient", yrs: 5, dx: -0.10, dy: 0.01,  d: "FastAPI, data pipelines, ML glue code" },

      { g: "cloud", name: "AWS",        lvl: "Advanced",   yrs: 4, dx: -0.05, dy: -0.07, d: "ECS, Lambda, CloudFront, cost autopsy" },
      { g: "cloud", name: "Docker",     lvl: "Expert",     yrs: 5, dx: 0.05,  dy: -0.04, d: "Multi-stage builds, sub-100MB images" },
      { g: "cloud", name: "Kubernetes", lvl: "Proficient", yrs: 3, dx: 0.08,  dy: 0.05,  d: "Deployments, HPA, operators — respectfully" },
      { g: "cloud", name: "Terraform",  lvl: "Proficient", yrs: 3, dx: -0.04, dy: 0.08,  d: "Modular IaC, state discipline, drift detection" },
      { g: "cloud", name: "CI/CD",      lvl: "Advanced",   yrs: 5, dx: -0.10, dy: 0.02,  d: "Pipeline design, preview envs, deploy gates" },

      { g: "design", name: "Figma",          lvl: "Advanced", yrs: 5, dx: -0.05, dy: -0.06, d: "Auto-layout mastery, variables, plugin scripting" },
      { g: "design", name: "Design Systems", lvl: "Expert",   yrs: 4, dx: 0.04,  dy: -0.09, d: "Token pipelines, governance, adoption strategy" },
      { g: "design", name: "Prototyping",    lvl: "Advanced", yrs: 5, dx: 0.06,  dy: 0.04,  d: "Code-first prototypes over static mockups" },
      { g: "design", name: "Motion Design",  lvl: "Advanced", yrs: 3, dx: -0.06, dy: 0.06,  d: "Easing systems, choreography, 60fps budgets" },

      { g: "ai", name: "LLM Integration",    lvl: "Advanced",   yrs: 2, dx: -0.06, dy: -0.03, d: "Tool use, agents, structured outputs in prod" },
      { g: "ai", name: "RAG Pipelines",      lvl: "Advanced",   yrs: 2, dx: 0.06,  dy: -0.05, d: "Chunking strategy, embeddings, hybrid retrieval" },
      { g: "ai", name: "Prompt Engineering", lvl: "Advanced",   yrs: 2, dx: 0.02,  dy: 0.07,  d: "Eval-driven iteration, not vibes-driven" },
      { g: "ai", name: "TensorFlow",         lvl: "Proficient", yrs: 2, dx: -0.09, dy: 0.05,  d: "Fine-tuning, on-device inference experiments" }
    ]
  };
})(window.MindPalace);
