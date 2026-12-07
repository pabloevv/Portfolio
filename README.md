# Pablo Valenciano — Engineering portfolio

React + TypeScript + Vite + Tailwind portfolio with five curated, evidence-linked engineering case studies. Read [the repository curation report](REPOSITORY_CURATION.md) for selection rationale and limitations.

## Local development

Requires Node 22.19+ (Node 22 recommended).

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm run build
npm run preview
```

The lockfile pins installed dependency versions. React is 19.3.1 and Vite is 8.4.1 at initial implementation. Dependencies were resolved from their stable registry tags.

## Content

- `src/data/profile.ts`: contact, experience and grouped skills.
- `src/data/projects.ts`: strongly typed project stories, evidence links and honest scope notes.
- `src/sections/`: project, experience, skills, education and research sections.
- `src/components/ProjectDetail.tsx`: lazy-loaded native dialog with modal focus containment, Escape handling and focus restoration.
- `src/hooks/useTheme.ts`: OS theme preference and persistent user override; storage failures do not prevent switching.

The five featured projects are OpenLM, Pulso Training, Corazón Moraviano, Nébula Reservas and Packet Tracer MCP Bridge V3. All five repositories were confirmed public on 7 December 2026. ICE experience uses supplied professional information and does not expose internal code.

The navigation includes an English/Spanish toggle. It translates all sections and project case studies locally, remembers the choice in `localStorage`, and updates the document language and title. Translation copy is in `src/data/spanish.ts`. No translation service or API is required.

## CV

The supplied Spanish ATS CV (week of 7 December 2026) is included at `public/cv/Pablo_Valenciano_CV.pdf`. Replace that file and rebuild when updating the CV. Download links use `import.meta.env.BASE_URL` and the `download` attribute. While the file is missing, the CTA shows an email-request fallback instead of downloading a broken or invented PDF. Restart the dev server after adding it, since availability is defined at startup/build time.

## Netlify

Production site: https://portfoliopablovalenciano.netlify.app/

1. Import this source repository into Netlify.
2. `netlify.toml` supplies `npm run build`, `dist`, Node 22, security headers and immutable asset caching.
3. Netlify's `URL` environment variable automatically supplies the production URL for canonical, Open Graph, Twitter and JSON-LD metadata. Optionally set `VITE_SITE_URL` to override it with a custom-domain URL (without a trailing slash).
4. Keep `VITE_BASE_PATH=/` and deploy.

`public/_redirects` provides the requested SPA fallback. The app uses section anchors rather than client-side route paths, so GitHub Pages needs no route fallback or `404.html`.

## GitHub Pages

1. Commit these files to a GitHub repository with a `main` branch.
2. In repository Settings → Pages, choose **GitHub Actions** as the source.
3. Run the included workflow manually. Netlify is the primary deployment target, so the optional Pages workflow does not run automatically on every push.

The workflow uses the official configure/upload/deploy Pages actions. `configure-pages` supplies the base path and public URL to the build, including custom domains. Assets and CV downloads therefore work under `/Portfolio/`, another repository name, or `/`.

For manual builds in PowerShell:

```powershell
$env:VITE_BASE_PATH = '/Portfolio/'
$env:VITE_SITE_URL = 'https://pabloevv.github.io/Portfolio'
npm run build
```

Clear or update those variables before a Netlify/root build. `.env.example` documents the same options. The default canonical URL assumes the existing `pabloevv/Portfolio` repository; change `VITE_SITE_URL` for a different destination.

## Performance and accessibility

Fonts are self-hosted WOFF2 with `font-display: swap`, so no third-party font connection or preconnect is needed. The app uses named Tabler imports, lazy detail/background chunks, a React vendor chunk, fixed diagram aspect ratios, semantic landmarks, a skip link, labeled controls, native modal focus management and reduced-motion overrides.

At widths up to 600px, a dedicated phone layout uses stacked primary actions, fixed Work/Experience/Contact shortcuts, vertical retrieval diagrams, larger touch targets and full-screen project dialogs. The decorative hero diagram is omitted on phones. Shared React content and CSS media queries adapt immediately when the viewport changes; no device detection or separate mobile URL is needed. Wider screens retain the original layout.

Headless Chromium checks cover English and Spanish at 320–1440px, project dialogs, filters, navigation, theme persistence and the CV download. See `VALIDATION.md`. Lighthouse 95+ remains a target, not a measured result.

Social sharing uses `public/social-card.png` (1200×630), generated from the same identity and palette. `scripts/create-social-card.ps1` regenerates it on Windows using System.Drawing.

The optional GitHub Pages workflow deploys this portfolio from `main`. If automatic Pages enablement is denied by GitHub, choose GitHub Actions in repository Settings → Pages and rerun the workflow.
