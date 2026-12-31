# Challa Spurthi — Developer Portfolio

Deployment-ready, zero-build single-page portfolio for **Challa Spurthi (Spurthi Reddy)**, designed for static hosting on GitHub Pages at **`spurthireddy280.github.io`**.

## Highlights
- High-contrast dark bio-tech editorial theme with **Light / Dark mode toggle** (persisted in `localStorage`)
- Centered transparent portrait cutout layered in front of floating showcase cards (inspired by editorial collage portfolios) with subtle desktop parallax
- Arch-framed About section spotlighting academic and community background
- Interactive project filter tabs (`All`, `AI & Agents`, `Full-Stack & Security`, `Hardware & ML`, `Automation`) supporting multi-category projects
- Live HTML5 Canvas animations for **NeuroGrip** (dual FSR-402 / MPU6050 bio-signals) and **Cyclone X** (Doppler radar)
- Expandable case study modal for every project with keyboard (`Escape`) accessibility
- Achievements & leadership cards, categorized tech stack grid, and one-click email copy

## Files
- `index.html` — Semantic page structure & SEO metadata
- `styles.css` — Design tokens, dark/light theme variables, responsive layout, animations
- `script.js` — Theme toggle, filter tabs, modals, canvas visuals, scroll reveals, copy-email toast
- `assets/spurthi-cutout.png` — Transparent studio portrait cutout used in Hero & About sections
- `assets/spurthi-portrait.jpg` — Original portrait (used for Open Graph social preview)
- `.nojekyll` — Disables Jekyll processing on GitHub Pages

## Deploy to GitHub Pages (`spurthireddy280.github.io`)
```bash
git init
git add .
git commit -m "Launch developer portfolio"
git branch -M main
git remote add origin https://github.com/spurthireddy280/spurthireddy280.github.io.git
git push -u origin main
```
Then open **Settings → Pages** in the repository and verify the source is set to **`Deploy from a branch` → `main` / `(root)`**.
