# aseknown.github.io

Responsive, bilingual engineering portfolio for Hossein Samadi.

## Included

- English / Persian language switch with RTL support
- Current GreenBank backend role
- NOBKA experience and project history
- University portfolio
- Technical app showcases with Telegram and web links
- Separate professional experience (Greenbank, NOBKA and employer products),
  seven freelance client websites, and independent apps (Successo, UnknownShop,
  GreenProof and PQC JWT Starter), in both languages
- Authentication, authorisation and NoSQL experience within Working Stack
- Current/private work: CRM, authentication/authorization, Kiosk Builder, Successo and CRM orchestration
- Bilingual AI engineering orchestration case study, with documented role and lifecycle counts, historical test evidence and verification limitations
- WORLDSPACE showcase with a captured live welcome screen, web preview, Telegram object deep link and source branch
- Medium profile and curated technical articles in both portfolio languages
- Localized Key Achievements cards with supporting links and a shared CV selection
- Public repositories loaded from both `hosseinsam` and `aseknown`
- Dedicated one-page A4 English CV when printing, including from Persian mode
- Dependency-free GitHub Pages deployment
- Interactive perspective-projected 3D system sculpture with an SVG fallback
- Editorial project showcases, scroll-linked career timeline, horizontal client
  gallery, reading progress and active-section navigation
- Accessible keyboard controls, reduced-motion support and responsive WebP previews

## Deploy

1. Replace the files in `aseknown/aseknown.github.io` with the contents of this folder.
2. In GitHub, set **Settings → Pages → Source** to **GitHub Actions**.
3. Commit and push to `main`.

No Node, npm, package lock or build step is required.

## Content updates

The published site uses `index.html`, `styles.css`, `app.js` and `showcases.js`,
with optional presentation enhancements in `experience.js` and the
dependency-free Canvas scene in `architecture-scene.js`;
the React files in `src/` are not the deployed entry point.

For local development, run `npm run dev`. The optional `npm run build` /
`npm run preview` commands also include the classic scripts and image assets
in the generated distribution; GitHub Pages does not require this step.

Set `showcaseLinks.greenbank` in `showcases.js` to the public HTTPS URL when
Greenbank is published. The link then appears within its professional experience
entry. Greenbank has no separate showcase card or generated illustration.
All nine original client and employer website previews are restored in
`assets/previews/`. Cards link to the websites, load screenshots lazily and
use 640px/1280px WebP variants when available, falling back to the original
PNG and then the original public image URL if needed. When replacing a preview,
update its WebP variants with the same basename and width suffix.
The WORLDSPACE welcome screenshot (`assets/previews/worldspace.png`, captured
from the live app on 9 December 2026) is a standalone PNG; its card explicitly
does not request WebP variants or an old portfolio image fallback.
`assets/project-marks.svg` provides custom project icons; these are visual
identifiers, not official third-party logos. Independent apps use supplied or
captured local preview images. The header uses the original H/S portfolio logo.

Employment dates use June 2026 for the transition based on the September 2026
update that it happened three months earlier. The existing 2021 NOBKA start and
2017–2022 university dates are retained. No unsubstantiated metrics were added.

Either résumé button opens the browser print dialog after the local Latin Modern
fonts load. Select A4 at 100% scale and turn off browser headers and footers.
When saving as PDF, use `Hossein_Samadi_CV.pdf` for the filename.

Edit achievement copy and CV inclusion in the `achievements` data in `app.js`.
The English CV is rendered by `renderResume()` in `showcases.js` and typeset by
`resume.css`. The [Latin Modern webfonts](https://lalten.github.io/lmweb/) and
their license texts are stored in `assets/fonts/latin-modern/`.

Run `npm test` to check language keys, rendered case-study content, article links
and project links without depending on external sites.
