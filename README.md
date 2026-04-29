# Tatch Marketing

Static HTML marketing site, modeled 1:1 from the [External] Tatch Web Design Figma file and skinned with the Tatch design system tokens.

## Pages

- `/` — Homepage (with one-shot loading splash on first visit per session)
- `/features.html`
- `/about.html`
- `/request-demo.html`
- `/legal/privacy.html`
- `/legal/terms.html`

## Local dev

```sh
npm run dev
# serves on http://localhost:4000
```

## Deploy

```sh
npm run deploy
# vercel --prod
```

## Structure

```
.
├── index.html             # homepage
├── features.html
├── about.html
├── request-demo.html
├── legal/
│   ├── privacy.html
│   └── terms.html
├── styles/
│   ├── tokens.css         # copied from Tatch design system
│   └── site.css           # marketing-site styles
├── scripts/
│   └── site.js            # mobile drawer + loading splash
├── assets/logo/           # tatch logomark + wordmark SVGs
├── fonts/                 # Geist variable fonts
└── vercel.json
```
