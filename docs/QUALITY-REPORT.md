# Quality report — NOVA Abme

## Production P0 — 2026-11-30

- **Artifact:** commit `c535da7` (Cloudflare Pages, domínio próprio)
- **Lighthouse:** Chrome Headless Shell 153 / Lighthouse 13.6
- **Browser smoke:** Playwright + Firefox 155

### Lighthouse

| Category | Mobile | Desktop |
|---|---:|---:|
| Performance | 96 | 87 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Observed production metrics:

- Mobile: LCP `1.0 s`, CLS `0`, TBT `240 ms`, total transfer `75 KiB`.
- Desktop: LCP `1.6 s`, CLS `0`, TBT `130 ms`.
- Desktop performance is sensitive to Lighthouse simulated FCP/TBT; validate with
  real-user telemetry before treating it as a regression.

### What is preserved

- 7-project carousel with dots, arrows, swipe, internal gallery and lightbox.
- 18 stack buttons with the amber fill animation and usage detail.
- Original section order and composition.

### Browser and interaction checks

- 15 Playwright tests passed on Firefox.
- Header navigation: 5 visible links, mobile disclosure, Escape and outside click.
- Carousel: one project per view, dots, arrows, keyboard and lightbox.
- Stack: tabs and usage detail keyboard-accessible.
- Command palette: shortcut, filter, arrows and Escape focus return.
- Responsive matrix: 320/375/390/430/768/1024/1280/1440/1920 without overflow.
- Axe: zero violations on PT, EN, ES and mobile.
- P0 verification in production: nav, hero CTA hierarchy, recruiter-first card,
  7 slides, 6 stack tabs, 18 tech buttons, zero ATS/concept labels.

### Static and supply-chain checks

- `astro check`: 0 errors, 0 warnings, 0 hints.
- Static artifact smoke tests: 9 passed.
- `npm audit --audit-level=high`: 0 vulnerabilities.
- CI Quality green on `c535da7`.
- CSP remains `style-src 'self'`; no inline CSS.

### Manual accessibility gate still open

- Screen reader audit (NVDA/VoiceOver).
- Zoom 200%/400%, reflow and text spacing.
- Five-participant usability test (recruiter, technical peer, non-technical user).

### History

- V2 "Engineering Editorial" was published and reverted at user request because it
  removed the carousel/stack interaction and changed the portfolio's own pattern.
- V2 commit: `e86ce90`; revert: `1e4b5f7`; dependencies: `5e4315f`; P0: `c535da7`.
