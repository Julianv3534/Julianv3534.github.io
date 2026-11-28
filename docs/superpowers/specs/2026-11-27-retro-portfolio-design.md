# Retro-Futuristic Developer Portfolio — Design Spec

**Date:** 2026-11-27  
**Status:** Draft for user review  
**Repo:** [Julianv3534/retro-portfolio](https://github.com/Julianv3534/retro-portfolio)  
**Visual reference:** `media/hero-reference-wireframe.png`

## Goals

- Professional, hire-me-first single-page portfolio; immersion supports credibility.
- Distinctive 1980s wireframe / CRT aesthetic matching the reference image (not a generic green “hacker” template).
- No backend. Static SPA. English only in v1.
- Placeholder content in typed JSON; real data filled later.
- Site craft itself demonstrates technical ability (Three.js hero, polished interactions).

## Non-goals (v1)

- Backend, CMS, auth, analytics services, i18n / language toggle.
- `prefers-reduced-motion` special path.
- R3F as primary scene layer.
- Live GitHub API fetching (static placeholder OSS entries).
- Hosting decision (undecided; build must remain static-hostable).

## Constraints (decided)

| Decision | Choice |
| --- | --- |
| Primary job | Hire-me lean (content first, immersion supports) |
| Stack | Vite + React + TypeScript |
| Backend | None |
| Content | Placeholders first |
| Hero fidelity | Match reference; full desktop, lighter WebGL on mobile |
| Language | English only |
| Reduced motion | None in v1 |
| Architecture approach | Modular React SPA + vanilla Three.js hero module |

## Architecture

```
App
├── Nav (fixed CLI bar + scroll progress + SYSTEM ONLINE)
├── HeroScene (Three.js canvas + scroll/camera bridge)
├── Sections (React modules, one purpose each)
│   ├── Experience
│   ├── Education
│   ├── Certificates
│   ├── Achievements
│   ├── Skills
│   ├── OpenSource
│   └── Projects
├── Footer (terminal session end)
└── content/*.json (typed data)
```

- **Theme:** CSS variables — background `#020805`, primary `#00FF88`, secondary `#004D29`; monospaced type; CRT scanlines/noise as CSS overlays; thin geometric borders; phosphor glow via CSS + bloom in WebGL.
- **HeroScene:** Own Three.js lifecycle (init, resize, dispose). Not React Three Fiber. Expose scroll progress (0–1 through hero) to drive forward camera; after hero, page scrolls through normal DOM sections.
- **Content:** All portfolio entries from typed JSON under `src/content/`. Components stay presentational.
- **Fallback:** If WebGL fails, show static CSS / reference-inspired hero still frame so sections remain usable.
- **AGENTS.md:** Derived from this spec after approval, to guide implementation agents.

### Module boundaries

| Unit | Responsibility | Depends on |
| --- | --- | --- |
| `theme` / global CSS | Tokens, CRT overlays, base type | none |
| `content/*` | Typed placeholder data | none |
| `HeroScene` | Wireframe world, bloom/fog, camera, quality tiers | Three.js, scroll progress |
| `Nav` | Anchors, active section, progress, mobile menu, status | scroll observer |
| Section components | Render one module from content | content types, shared chrome |
| `Footer` | Contact, socials, back-to-top, terminal gag line | content (links) |

## Visual identity

- Deep black void; neon green wireframes; dark green secondary chrome.
- Reference match: one-point perspective grid, wireframe mountains, pixel stars, vanishing-point glow, phosphor bloom.
- Avoid: Matrix rain, cluttered HUD badges on the hero, purple/glow AI-default looks, card-heavy hero.
- Hero budget: brand/name signal, short identity line optional, scroll CTA, dominant full-bleed 3D; no stats or promo chips on hero media.

## Hero behavior

1. Full-viewport immersive scene on load.
2. Infinite green wireframe grid toward horizon; procedural mountains left/right; green stars; bright light at vanishing point; fog + bloom.
3. Slow continuous forward motion; user scroll deepens travel, then transitions into portfolio content.
4. Blinking `[ SCROLL TO EXPLORE ]` at bottom.
5. Mobile quality tier: fewer mountain segments / particles, reduced bloom strength; same composition.

## Portfolio sections

Each section feels like an OS module with an access line (e.g. `> ACCESSING EXPERIENCE_LOG...`).

1. **Experience** — Chronological vertical timeline: company, position, period, responsibilities, technologies; glowing connection lines and nodes.
2. **Education** — Institution, degree, period, status, areas of study.
3. **Certificates** — Name, issuer, issue date as digital credentials.
4. **Achievements** — Hackathons, competitions, awards, accomplishments.
5. **Technical Skills** — Categories only (languages, blockchain, cybersecurity, frontend/backend, databases, embedded, tools). No percentage bars.
6. **Open Source** — Retro terminal / GitHub-inspired: repo link, description, languages.
7. **Projects** — Gallery cards: name, short description, technologies, GitHub link. Cards are interaction containers only.

## Navigation & footer

- Fixed CLI nav: `HOME / EXP / EDU / CERT / ACH / SKILLS / OSS / PROJECTS`.
- Active section highlight, smooth anchors, vertical scroll progress, responsive mobile menu.
- Blinking `SYSTEM ONLINE` status.
- Footer: social links, email, return-to-top; display `> sudo rm -rf / --no-preserve-root`.

## Animations & interactions

- Terminal typing / access lines, scroll-triggered reveals, green hover glow, light parallax on section chrome, occasional subtle CRT flicker.
- Hero owns continuous motion; sections stay readable for hiring review.
- No reduced-motion branch in v1.

## Error handling & resilience

- WebGL unavailable or context lost → static fallback hero; rest of page intact.
- Missing content fields → omit optional fields gracefully; required placeholders always present in JSON.
- External links open safely (`rel`/`target` as appropriate for static site).

## Testing / acceptance (v1)

- Production build succeeds (`vite build`).
- Desktop: hero visually close to reference; scroll links camera then content.
- Mobile: lighter WebGL still recognizable; nav menu usable; all sections reachable.
- Anchors and active nav track correctly.
- Placeholder content renders in every section.
- No backend calls.

## Implementation notes (for later plan)

- Prefer vanilla Three.js + optional `postprocessing` for bloom.
- Scroll progress: single source (e.g. small store or React context) read by HeroScene and Nav.
- Host later (GitHub Pages / other); keep `base` configurable.
- After this spec is approved: write implementation plan, then scaffold repo and `AGENTS.md`.

## Open items (explicitly deferred)

- Real résumé / project / social content.
- Final hosting and custom domain.
- Optional later: reduced-motion path, i18n, live GitHub stats.
