# Challa Spurthi — Developer Portfolio

Deployment-ready, zero-build single-page portfolio for **Challa Spurthi (Spurthi Reddy)**, designed for static hosting on GitHub Pages at **`spurthireddy280.github.io`**.

## Highlights
- Hybrid **vertical + horizontal scroll** architecture inspired by editorial 3D portfolios (`about.senbuzy.com`), with a subtle 3D-projected ambient constellation field that reacts to both scroll axes
- Viewport hairline registration frame (`+` corner crosshairs), live chapter indicator (`00 / INTRO` → `05 / CONTACT`), and animated scroll cue
- Sticky **Horizontal Exhibition** gallery for Selected Work — scroll vertically to glide horizontally (plus click-drag, trackpad horizontal swipe / `Shift+Wheel`, arrow buttons, keyboard arrows, filter tabs, and touch snap-carousel on mobile)
- High-contrast bio-tech dark/light editorial theme toggle (persisted in `localStorage`)
- Centered transparent portrait cutout in front of floating showcase cards + arch-framed About section
- Glass-rail editorial timeline for Achievements & Leadership, opposing horizontal tech-stack marquee rails, and a slide-over case-study drawer
- Live HTML5 Canvas visualizations for **NeuroGrip** (dual FSR-402 / MPU6050 bio-signals) and **Cyclone X** (Doppler radar)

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
