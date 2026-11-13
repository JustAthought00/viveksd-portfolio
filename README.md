# Vivek SD — personal studio

A light-and-dark personal studio built with React 18, HTML, and CSS. The design pairs spacious product-style typography with a source-code workspace and real project artifacts. The existing single-page static hosting model is preserved. Content is rendered at build time and hydrated by React for the mobile menu, artifact gallery, theme selector, and email copy button. Everything required by the page is local; no runtime CDN or Babel is needed.

## Preview and build

Requires Node.js 18 or newer. No dependency installation is necessary; versioned React runtime files and their licence are in `vendor/`.

```sh
npm run build
npm run check
npm run preview
```

Open `http://127.0.0.1:4173`. `PORT=3000 npm run preview` selects another port. `npm run dev` serves the last build too; rebuild after editing.

You can also open `index.html` directly in a browser. All content, links, fonts, and images work without a server. Clipboard access depends on browser permissions; the copy button explains how to copy manually if unavailable.

`dist/` is the production artifact. Root `index.html` is also regenerated, preserving simple root-based static hosting. The build copies only production files. It excludes research, source notes, and build tooling from `dist/`.

## Edit the site

- **Bio, contact links, education, availability, projects, and artifact descriptions:** `content.json`.
- **Layout and React interactions:** `app.js` (plain JavaScript using React.createElement; no transpiler).
- **Typography, colours, spacing, breakpoints, and reduced motion:** `styles.css`. The opening `:root` and `[data-theme=dark]` blocks define the two palettes.
- **Light/dark/system behavior:** `theme.js`. Defaults to the system preference; explicit choices persist in localStorage. Storage denial still permits in-session switching. The script runs before CSS to avoid a wrong-theme flash.
- **Page title and description:** `content.json`; social/canonical URLs and HTML shell: `scripts/build.mjs`.
- **Project screenshots:** `assets/everforest-*.png`; update their dimensions and alt text in `content.json` if replaced.
- **Social sharing image:** `assets/social-preview.svg` and its PNG export. Keep the PNG in sync when changing the artwork.

Run the build after edits. Do not hand-edit the generated `index.html`.

## Public routes retained

The site remains a single page. `#about`, `#stack`, `#projects`, `#experience`, `#blog`, and `#contact` still resolve. `#experience` now leads to education; `#blog` leads to published repository guides instead of placeholder articles. `#everforest` links directly to the featured case study.

## Content and attribution

See `CONTENT-SOURCES.md` for public evidence and content decisions. GTA is credited as a team project; individual feature ownership and usage metrics are not claimed. Education and public contact links are retained from the original portfolio; no résumé file was available.

Everforest screenshots are the public repository's existing previews. Wallpaper artwork and upstream tool/theme authors retain their rights; see the linked source credits. Clipboard imagery contains the repository's sample entries. The two secondary project diagrams are original explanatory diagrams, not product screenshots or live data. Adwaita Sans uses the SIL Open Font License in `assets/fonts/LICENSE.txt`. React uses the MIT licence in `vendor/LICENSE.txt`.

## Review status

Production generation, static content checks, JS syntax, asset integrity, metadata, anchors, and text/focus contrast across both palettes pass. Theme runtime tests cover saved preferences, OS changes, explicit overrides, cross-tab updates, invalid values, storage clearing, and storage denial. Independent read-only source review was requested after the first build and its findings addressed.

The task environment has no available browser host and rejects localhost listening with EPERM. Real desktop/mobile browser QA, interaction verification, final screenshots, and a running review URL remain unverified. A connected Vercel account also returned an authorization error for a different account scope, so it was not used to deploy this site. Nothing has been deployed to viveksd.dev. The redesign is saved on the separate `redesign/studio-light-dark` review branch.

Before production: inspect both themes at 1440, 1280, 768, 390, and 320 CSS pixels; check keyboard navigation/menu Escape behavior; switch the three artifacts; test email and copy fallback; verify reduced motion; open external profiles; capture desktop and mobile screenshots.

## Checkout provenance

The network could not clone GitHub. The public original `index.html` was retrieved through the GitHub connector at upstream commit `c83f4d4d15df14e18758ea07d6691450ea04f0a7` and recorded in a local review branch. This local Git history is a reconstruction, not the upstream repository history. The GitHub review branch is based on the real upstream commit, preserving its history. This reconstructed local checkout must not be force-pushed over upstream.
