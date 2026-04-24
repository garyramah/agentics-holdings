# Agentics.Holdings

A professional landing page showcasing the Agentics domain name portfolio — 218 domains across 12 categories of frontier technology, agentic AI, and deep science.

**Live site:** https://garyramah.github.io/agentics-holdings/

---

## Design System

### Typography
- **Display:** Cabinet Grotesk 800 — bold, authoritative wordmarks and section headers
- **Body:** Satoshi 300–700 — clean, readable body copy and UI text
- **Source:** [Fontshare CDN](https://www.fontshare.com/)

### Color Palette

| Token | Dark Mode | Light Mode | Usage |
|---|---|---|---|
| Background | `#0e0d0b` | `#faf9f7` | Page background |
| Surface | `#141310` | `#f0ede8` | Cards, panels |
| Accent Gold | `#f0a832` | `#c9820a` | Primary CTAs, highlights |
| Accent Teal | `#2fb89a` | `#1a6b5a` | Secondary accents |
| Text Primary | `#f5f0e8` | `#1a1714` | Headings |
| Text Muted | `#a89880` | `#6b5d4e` | Subtitles, captions |

### Design Principles
- Dark theme by default, full light mode toggle (in-memory, no localStorage)
- Amber gold conveys value, authority, and premium positioning
- Teal secondary accent creates visual contrast and warmth
- Generous whitespace with a 12-column responsive grid

---

## Domain Portfolio

### 218 Domains across 12 Categories

| Category | Count | Description |
|---|---|---|
| Agentic AI | 7 | Autonomous agent frameworks and platforms |
| AI Infrastructure | 25 | Foundation models, compute, and tooling |
| Neurotechnology | 14 | BCI, neural interfaces, cognitive augmentation |
| Quantum | 10 | Quantum computing, sensing, communication |
| DeFi & DAO | 7 | Decentralized finance and governance |
| Ethics & Governance | 14 | AI safety, policy, responsible development |
| Science & Research | 17 | Research platforms, scientific computing |
| Business & Revenue | 10 | Enterprise AI, revenue intelligence |
| Products & Devices | 17 | Hardware, consumer AI, edge devices |
| Deep Tech & Science | 28 | Biotech, materials, energy, climate |
| Culture & Lifestyle | 13 | Consumer culture, media, identity |
| Emerging Concepts | 56 | Forward-looking conceptual domains |

### Special TLDs
- `.AI` — ONCOTEAM.AI, GEOPHYSIC.AI
- `.FAST` — 3 domains
- `.YOU` — 2 domains
- `.COMMUNITY`, `.FREE`, `.NAME`, `.BIZ`, `.NET`, `.CLOUD`, `.US`, `.LA`, `.ORG`

---

## Site Sections

1. **Hero** — Brand statement, domain count stats, dual CTAs
2. **About** — Mission and portfolio strategy
3. **Domain Portfolio** — Full 218-domain grid with live search and category filter
4. **Blog** — Strategy posts on domain investing and agentic AI trends
5. **Contact** — Inquiry form (all submissions → hank@pym.ai via mailto)
6. **Footer** — Navigation, contact, and attribution

---

## Project Structure

```
agentics-holdings/
├── index.html      # Full single-page site (2,600+ lines, 218 domains embedded)
├── style.css       # Design tokens, components, responsive layout
├── main.js         # Dark mode, mobile nav, domain search/filter, contact form, scroll reveal
├── favicon.svg     # 3×3 grid mark in amber gold
└── README.md       # This file
```

---

## Deployment

### Perplexity Computer Hosting
Deployed via static S3 bundle. To update:
1. Edit files in this directory
2. Re-deploy using the same project path

### GitHub Pages
Enabled on the `main` branch at root (`/`).

**Live URL:** `https://garyramah.github.io/agentics-holdings/`

To enable GitHub Pages on a fork:
```bash
gh api repos/YOUR_USERNAME/agentics-holdings/pages \
  --method POST \
  --input - <<< '{"source":{"branch":"main","path":"/"}}'
```

### Local Development
No build step required — open `index.html` directly in a browser, or serve with any static server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

---

## Contact

All domain inquiries → **hank@pym.ai**

Part of the [Agentics.Ventures](https://garyramah.github.io/agentics-ventures/) portfolio.
