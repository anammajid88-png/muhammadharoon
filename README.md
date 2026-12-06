# Muhammad Haroon Portfolio
Static site (no build step). Three.js and GSAP load from CDN.

## Deploy on Vercel
1. Push this folder to a GitHub repo.
2. In Vercel: Add New > Project > import the repo. Framework Preset: Other. Leave build command and output directory empty. Deploy.

## Edit content
- `js/config.js`: phone, email, Instagram (full URL), videos, portrait list.
- `js/projects.js`: 24 project slots. Paste a YouTube URL in `youtube` and it appears.
- Add photos to `assets/portraits/` and list them in `js/config.js`.
- Replace `assets/logo/logo.png` and `assets/icons/` to change the logo/favicon.
Run locally: `npx serve .` (ES modules need a server).
