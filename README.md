# Bilal Ahmad Dar — Portfolio

A cinematic, interactive personal portfolio: React 18, TypeScript, Vite, Tailwind CSS 3, GSAP + ScrollTrigger, Framer Motion, Lenis smooth scroll, and Three.js (react-three-fiber) for the 3D scenes.

* 7 category showcases, custom video player, lightbox with zoom and detail views
* 3D hero scene and 360° neural network (only on capable devices; CSS/SVG fallbacks otherwise)
* Respects "reduce motion", keyboard accessible, lazy-loaded images/video/3D
* Honest content: skills are tagged *Practical experience / Demonstrated skill / Foundational knowledge*; no invented clients, dates or results

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/
```

## Project layout
```
src/data/       profile.ts, categories.ts, about.ts   <- edit content here
src/sections/   one file per category + About + Contact
src/components/ Nav, Hero, Gallery, Lightbox, VideoPlayer ...
src/three/      HeroScene, NeuralNet (lazy loaded)
public/assets/  img/ (WebP), video/, og-image.jpg
source-assets/  original PNGs (git-ignored, not deployed)
docs/ASSET_INVENTORY.md
```

## Editing content
* **Name, email, location, social links:** `src/data/profile.ts`. LinkedIn / GitHub buttons appear only when you fill in a `url` there.
* **Skills and their honesty level:** `src/data/categories.ts` and `src/data/about.ts` (`practical`, `demonstrated`, `foundational`). Please review these and change anything that is not accurate.
* **Add a photo to a category gallery:**
  1. Make `my-photo-640.webp`, `my-photo-1280.webp`, `my-photo-2000.webp` (widths 640/1280/2000) and put them in `public/assets/img/`.
  2. Add an entry to that category's `gallery` list in `src/data/categories.ts` with `stem: 'my-photo'`, the real width/height, caption and tag. Remove one `placeholderSlots` for each photo you add.
* **Replace a video:** overwrite the mp4 in `public/assets/video/` (keep the filename) or edit the `video` entry in `categories.ts`.
* **Cover artwork notes:** the supplied covers contain illustrative dashboards and figures. They are labelled as concept visuals; replace them with real work when you have it.

## Deploy to GitHub Pages
The base path is relative (`./`), so any repository name works.
1. Create a GitHub repository (e.g. `portfolio`) and push this project to the `main` branch.
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The workflow `.github/workflows/deploy.yml` builds and publishes on every push. Your site will be at `https://<username>.github.io/<repo>/`.
4. For correct social-preview links, set `VITE_SITE_URL` in `.env` (the workflow already sets it automatically).

## Termux (Android) step by step
1. Install **Termux from F-Droid** (the Play Store version is outdated).
2. Open Termux and run:
   ```bash
   pkg update -y && pkg upgrade -y
   pkg install -y nodejs-lts git unzip
   termux-setup-storage
   ```
   Tap **Allow** when Android asks for storage permission.
3. Unzip the project (adjust the path to where you saved it):
   ```bash
   cd ~
   unzip ~/storage/downloads/bilal-portfolio.zip
   cd bilal-portfolio
   ```
4. Install and test the build:
   ```bash
   npm install
   npm run build
   ```
5. Create a GitHub **Personal Access Token** (GitHub → Settings → Developer settings → Tokens (classic)) with the scopes `repo` and `workflow`.
6. Push:
   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
   When asked for a password, paste the token. (`source-assets/` is git-ignored on purpose.)
7. Do step 2 of "Deploy to GitHub Pages" above, then wait about 2 minutes for the Actions run to finish.

**Troubleshooting:** if `npm install` is slow, wait; Termux is slower than a PC. If the push is rejected, check the token scopes. If the page is blank, confirm Pages source is *GitHub Actions* and the workflow run is green.
