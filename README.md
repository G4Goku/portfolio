# Gokul Suresh — portfolio

Personal portfolio site in plain HTML, CSS and JavaScript. No framework, no build step, no `npm install`.

## Run it

Open the folder in VS Code and click **Go Live** (Live Server extension), or open `index.html` through any static server:

```bash
npx serve .            # or
python -m http.server  # then visit http://localhost:8000
```

Opening `index.html` by double-clicking also works, though some browsers block the web font on `file://`.

## Files

```
index.html            all page content: edit text, projects, skills and contact details here
css/style.css         design tokens (colors, type scale) at the top, then styles in page order
js/main.js            hero chat animation, mobile menu, current-section highlight, copy email
assets/               résumé PDF, favicon, self-hosted Instrument Sans font
```

## Common edits

- **Text and projects:** edit `index.html`; each section is marked with a comment like `<!-- ============ Skills ============ -->`.
- **Chat messages:** edit the `<li class="chat__row ...">` items in the hero. Visitor rows keep the `.ticks` icon; Gokul rows keep the `.chat__typing` span. The timing adapts to message length automatically.
- **Colors:** change the variables in `:root` at the top of `css/style.css`.
- **Résumé:** replace `assets/Gokul_Suresh_Resume.pdf` (keep the file name).

## Deploy

Upload the folder as-is. Works on GitHub Pages (Settings → Pages → deploy from `main`, root folder), Netlify, Vercel or Cloudflare Pages with no build settings.
