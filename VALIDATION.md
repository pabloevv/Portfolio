# Implementation validation

Validated on 7 December 2026 with Node 22.19.0.

## Passed

- `npm run typecheck`: TypeScript application and Vite configuration.
- `npm run build`: production compilation, with React vendor, background and project-detail chunks.
- Root-domain production build and `node scripts/verify-build.mjs / http://127.0.0.1:4173`.
- GitHub Pages subpath build using `VITE_BASE_PATH=/Portfolio/`, then `node scripts/verify-build.mjs /Portfolio/ http://127.0.0.1:4174`.
- Both smoke checks verified local script/style/favicon paths, HTTP 200 responses, JavaScript/CSS MIME types, valid Person JSON-LD, and a 1200×630 PNG sharing image.
- Metadata placeholders resolve during the Vite HTML transform. The Pages build uses the repository subpath for assets.
- Palette luminance calculations: all normal, muted, secondary and accent text on both principal backgrounds exceed 4.5:1. Lowest checked combination is dark secondary text on the dark surface, at 5.46:1. Primary button text is 11.18:1 in dark mode and 7.51:1 in light mode. These are palette checks, not a full rendered-page audit.
- Social card rendered and visually inspected locally.
- `npm install` and lockfile update reported no known dependency vulnerabilities at implementation time.

## Verification limits

Update: the English/Spanish switch, stored language preference, translated project architecture/evidence, filters, retrieval scenario, SVG plus markup and removal of privacy labels also passed React interaction checks in jsdom. Native dialog methods were emulated, so this does not verify browser focus behavior or visual layout.

The browser controller returned no available browsers; creating an in-app tab failed with `Browser is not available: iab`. The native browser fallback returned `Computer Use native pipe is unavailable`. Therefore visual rendering of the complete page, mobile layout, real-browser keyboard flows, persisted theme behavior, runtime console checks and Lighthouse scores were not measured. The included CSS and native dialog implement those requirements, but browser QA remains necessary before a public release.

No CV PDF was supplied. Download controls intentionally show an email request fallback. Add the approved file at `public/cv/Pablo_Valenciano_CV.pdf` and rebuild to enable downloads.

These checks were completed on the local implementation before its GitHub upload. Original project test suites, APIs and live services were not executed. Source inspection supports the case-study copy, not a claim that every upstream project is production-ready.
