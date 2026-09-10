# Portfolio Site

A single-page portfolio built from scratch (no template, no framework) — plain HTML, CSS, and
JavaScript. Features a hero with a typing-effect terminal, project case studies with a
simple/technical explanation toggle, an interactive architecture pipeline diagram, and full
mobile responsiveness with a proper mobile nav menu.

## Files

```
portfolio/
├── index.html
├── style.css
├── script.js
└── README.md
```

No build step, no dependencies to install — just static files.

## Preview it locally

**macOS / Linux**
```bash
cd portfolio
python3 -m http.server 8000
```
**Windows**
```bash
cd portfolio
py -m http.server 8000
```
Then open **http://localhost:8000** in your browser.

## Deploy it for free with GitHub Pages

1. Create a new GitHub repository — a good name is `saeedmowz.github.io` (using your exact
   GitHub username). Using that specific naming pattern makes GitHub host it at the root of
   `https://saeedmowz.github.io` instead of a sub-path.
2. Push these three files to that repository:
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/Saeedmowz/Saeedmowz.github.io.git
   git push -u origin main
   ```
3. On GitHub, go to the repo's **Settings > Pages**, and under "Build and deployment" set the
   source to **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. Wait a minute or two, then visit `https://saeedmowz.github.io` — your site is live.

If you'd rather keep the portfolio as a regular repo name instead (e.g. `portfolio`), that works
too — it'll just be hosted at `https://saeedmowz.github.io/portfolio` instead of the root domain.

## Customizing

- **Colors/fonts**: all design tokens (colors, fonts, spacing) are defined as CSS custom
  properties at the top of `style.css` under `:root` — change them there and they apply
  everywhere.
- **Terminal typing lines**: edit the `LINES` array near the top of `script.js`.
- **Adding a project**: copy one of the `<article class="project-card">` blocks in `index.html`
  and adjust the content.
