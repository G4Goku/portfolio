# Gokul Suresh — portfolio

Personal portfolio site built with React, TypeScript and Vite.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Update the content

Everything on the page comes from [`src/content.ts`](src/content.ts): profile, the hero conversation,
projects, experience, skills, education and contact details. Edit that file; no component changes needed.

To update the résumé, replace `public/Gokul_Suresh_Resume.pdf` (keep the file name, or change `profile.resume`).

## Structure

- `src/App.tsx` — page sections
- `src/components/Chat.tsx` — the hero conversation (plays once on load, respects reduced motion, has a Replay button)
- `src/components/CopyEmail.tsx` — copy-to-clipboard button in the contact section
- `src/index.css` — design tokens and all styles

## Deploy

`npm run build` outputs a static site in `dist/`. It deploys as-is to Vercel, Netlify, Cloudflare Pages or
GitHub Pages (for a GitHub Pages project site, set `base` in `vite.config.ts` to `/<repo-name>/`).
