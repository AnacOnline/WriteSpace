# WriteSpace

A tiny writing desk in your browser. Scribble diary notes, stack Trello-ish cards, drag stickers with colored borders — then refresh to keep only the mockups. No account, no cloud.

[Live demo](https://anaconline.github.io/WriteSpace/) · Built with React 19 + Vite 8

---

## What it does

- **Landing page = the board** — No login gate, no dashboard. The writing surface is the first thing you see.
- **Five mockup stickers** — A diary entry, a to-do list, an overheard quote, a big idea, and a reminder. Each has a different colored border (marigold, coral, teal, cobalt, violet, rose).
- **Drag everywhere** — Mouse, touch, or keyboard (Tab to focus, arrows to nudge, Shift+arrows for bigger steps).
- **Showcase mode** — Browse the mockups, move them around. They snap back on refresh.
- **Live mode** — Write your own stickers: headline, body, pick a border color, pin it. Edit or delete your stickers anytime.
- **Ephemeral by design** — Your notes live in React state only. Refresh the page and they vanish. The mockups return to their original spots.

---

## Quick start

```bash
# install deps
npm install

# dev server with HMR
npm run dev

# production build
npm run build

# lint (oxlint)
npm run lint

# preview production build locally
npm run preview
```

---

## Project structure

```
src/
├── components/
│   ├── Board.jsx         # Interactive sticker board (draggable, live mode, composer)
│   ├── Landing_page.jsx  # Single-page landing with hero, board, how-it-works, modes, details, CTA, footer
│   └── SiteHeader.jsx    # Fixed header with nav, live-mode button, mobile drawer
├── lib/
│   └── boardData.js      # Border palette, mockup sticker data, helpers
├── Styles/
│   ├── Board.css         # Board, stickers, composer, toast, compact layout
│   └── Landing.css       # Header, hero, ticker, sections, CTA, footer, responsive
├── index.css             # Global tokens, reset, paper grain, shared helpers
├── App.jsx               # Renders <LandingPage />
└── main.jsx              # React 19 entry point
```

---

## Design tokens (CSS custom properties)

Defined in `src/index.css`:

| Token | Value | Use |
|-------|-------|-----|
| `--paper` | `#f3ecdd` | Page background |
| `--card` | `#fffdf7` | Sticker/card background |
| `--ink` | `#211c16` | Primary text |
| `--ink-2` | `#4f473b` | Secondary text |
| `--ink-3` | `#817564` | Muted text |
| `--line` | `#d6cab5` | Subtle borders |
| `--line-strong` | `#b8a88f` | Stronger borders |
| `--lime` | `#c6ee5b` | Accent (live dot, buttons) |
| `--marigold` | `#e3a008` | Sticker border #1 |
| `--coral` | `#ea6042` | Sticker border #2 |
| `--teal` | `#128f84` | Sticker border #3 |
| `--cobalt` | `#4468e6` | Sticker border #4 |
| `--violet` | `#8960d4` | Sticker border #5 |
| `--rose` | `#dc4d7e` | Sticker border #6 |

Fonts: Fraunces (display), DM Sans (UI), Caveat (handwriting), DM Mono (code/mono).

---

## Browser support

- Modern evergreen browsers (Chrome, Firefox, Safari, Edge)
- Mobile Safari (iOS 15+) and Chrome for Android
- Pointer events + touch for drag; keyboard fallback for accessibility
- Respects `prefers-reduced-motion`

---

## Deploy to GitHub Pages

The `homepage` field in `package.json` is set to `https://anaconline.github.io/WriteSpace/`.

```bash
npm run build
# then push the dist/ folder to gh-pages branch, or use a workflow
```

A minimal GitHub Actions workflow (`.github/workflows/pages.yml`):

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Enable Pages in the repo settings → **Build and deployment** → **GitHub Actions**.

---

## Accessibility

- Semantic HTML5 (`<main>`, `<section>`, `<nav>`, `<article>`, `<header>`, `<footer>`)
- ARIA labels on interactive stickers (`role="group"`, `aria-roledescription`, `aria-label`)
- Focus-visible outlines on all interactive elements
- Skip link at top of page
- Live region for toasts (`role="status" aria-live="polite"`)
- Color is never the only indicator (borders + tape + text labels)
- `prefers-reduced-motion` honored (animations disabled, instant scroll)

---

## License

MIT — do whatever you want with it.