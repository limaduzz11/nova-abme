# Quality report — NOVA Abme

## Local release candidate

- **Date:** 2026-11-30
- **Artifact:** Astro static build served from `dist/` (16 pages)
- **Lighthouse runner:** Chrome Headless Shell 153 / Lighthouse 13.6
- **Browser smoke:** Playwright + Firefox 155

### Lighthouse

The run targeted the local static preview with gzip enabled in `scripts/serve.mjs`
for parity with edge compression. It is a baseline, not a production claim;
production must be measured again after a real Pages deployment.

| Category | Mobile | Desktop |
|---|---:|---:|
| Performance | 98 | 90 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Observed metrics:

- Mobile: LCP `0.9 s`, CLS `0`, TBT `170 ms`, transfer `292 KiB`.
- Desktop: LCP `1.4 s`, CLS `0`, TBT `0 ms`.
- Desktop score is dominated by simulated FCP/Speed Index; validate with real
  production telemetry before treating it as a regression.

### Browser and interaction checks

- 18 Playwright tests passed on Firefox.
- Command palette: shortcut, filter, arrow navigation and Escape focus return.
- Mobile navigation: disclosure opens, exposes five links, closes on Escape.
- Project index: all seven names visible; direct selection, arrows and keyboard.
- Inner galleries and lightbox: tabs, zoom, Escape and focus return.
- Case study: PT/EN/ES route, canonical, hreflang and 10 evidence sections.
- Reduced motion: stable content with no animation dependency.
- Automated Axe scan: zero violations on home PT, home EN and case study.
- Horizontal overflow: no overflow at `320`, `375`, `390`, `430`, `768`,
  `1024`, `1280`, `1440` and `1920` pixels.
- Reference screenshots: [desktop](screenshots/desktop-1440.png) and
  [mobile](screenshots/mobile-390.png).

Safari/WebKit was not available in the execution environment. It remains a
post-deploy cross-browser follow-up, not a hidden pass claim.

### Static and supply-chain checks

- `astro check`: 0 errors, 0 warnings, 0 hints.
- Repository security scan: no secret pattern found.
- `npm audit --audit-level=high`: 0 vulnerabilities.
- Static artifact smoke tests: 10 passed, including case-study routes and sitemap.
- CSP remains `style-src 'self'`; CSS is external, never inlined.

### Manual accessibility gate still open

- Screen reader audit (NVDA/VoiceOver).
- Zoom 200%/400%, reflow and text spacing.
- Five-participant usability test (recruiter, technical peer, non-technical user).
