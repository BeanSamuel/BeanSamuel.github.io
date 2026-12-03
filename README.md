# beansamuel.github.io

Personal site: résumé, research, competitive-programming stats, a few browser tools and games.
React 18 + Vite SPA (HashRouter), plain CSS, no UI framework.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # → dist/
npm run preview   # serve the build (use this, not dev, to test FPS online mode)
npm run lint
```

## Layout

```
src/
  data/resumeData.js       all résumé content — edit here, the pages just map over it
  data/cpStatsSnapshot.json bundled fallback for /competitive (refreshed daily by CI)
  pages/                   one file per route (Home, Experience, Projects, Research, Competitive, Playground, SnakeGame)
  components/              shared UI (SectionViewer window frame, Lists, CertificateList, CpHeatmap, …)
  hooks/                   useCpStats (live stats fetch), useReducedMotion
  games/fps/               Cyber FPS: engine/ (raycaster), sim/ (deterministic duel), net/ (P2P lockstep), modes/
public/
  tools/                   standalone static pages (no React, no build step), linked from the navbar
  awards/                  certificate scans opened from the Experience page
docs/                      design notes (FPS modes, award scan checklist)
```

## Deploy

Pushing to `main` builds and publishes `dist/` to the `gh-pages` branch (`.github/workflows/deploy.yml`).
`refresh-cp-stats.yml` updates the stats snapshot daily; `snake.yml` regenerates the contribution-snake SVG on the `output` branch.
