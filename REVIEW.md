# Personal studio — design review

## Design direction

Apple-inspired hierarchy and spacious product presentation; Cursor-inspired warm neutrals, mono annotations, and source-level context. Wensity was researched for presentation and interaction ideas. This implementation uses original HTML/CSS/React composition, without copying its paid components or adding its library.

References: https://www.apple.com/ · https://cursor.com/ · https://ui.wensity.com/

The first screen introduces Vivek as a software developer. A large, two-line headline leads into a real public project artifact and an excerpt from its restoration tooling. Work, About, Notes, and Contact retain their established anchors. The original Everforest version remains on its separate review branch.

## Designer critique

- **Hierarchy:** One dominant headline, one primary call to action, then a concrete artifact. Supporting technical annotations are secondary to the work.
- **Personal identity:** Preserves the `~/viveksd` signature, uses actual Linux tooling as the hero subject, and retains a first-person story. Inspiration from product sites supports the subject rather than introducing borrowed branding.
- **Rhythm:** A broad feature case study, alternating secondary project layouts, a quieter About section, text-led notes, and an open contact section provide distinct stages without a repeated card grid.
- **Material and color:** Translucent navigation, restrained rounded edges, fine separators, and shallow shadows. Light uses warm whites; dark uses near-black surfaces with readable muted text. Copper accents are reserved for small highlights and interaction cues.
- **Interaction:** Explicit light/dark/system choices, native buttons, selected-state indicators, stable-size screenshot gallery, copy-email fallback, and limited entrance/hover motion. Reduced motion disables animation and smooth scrolling.
- **Mobile:** The decorative code panel yields space to the real screenshot. Content order remains project copy then artifact. Controls wrap rather than forcing horizontal scrolling.
- **Remaining tradeoff:** Secondary project visuals are clearly labeled conceptual diagrams. Real GTA and NLP screenshots would strengthen the evidence when suitable public captures are available. Individual GTA contributions remain unspecified rather than inferred.

## Validation and refinements

- Production React static build passes.
- Static audit passes: metadata, legacy anchors, unique IDs, asset references, image dimensions, JavaScript parsing, and accessibility hooks.
- Both palettes: ink, muted, secondary, and accent text exceed 4.5:1 on background, surface, and soft-surface colors. Focus colors exceed 3:1 on these surfaces.
- Theme runtime tests pass: default OS preference, saved values, OS changes, explicit override, local persistence, cross-tab storage updates, invalid values, cleared storage, and denied localStorage.
- Independent read-only design/accessibility review performed. Its faint-text contrast issue was fixed; theme and gallery selected states now include visible indicators and forced-colors support. Narrow-screen control labels and source-code sizing were increased. A short-desktop-height layout tightens the hero so more of the real project is visible immediately.

## Verification boundary

This is a source- and metric-based design review. The available browser host still reports unavailable. No rendered desktop/mobile review or final browser screenshots are claimed. Existing localhost restrictions also prevent starting a review server in this task environment.

The complete built preview is copied to `/home/vivek/Downloads/viveksd-studio-preview/index.html`, where Zen's Flatpak filesystem permissions permit access. Open that file and review light, dark, and system modes. Check at 1440, 1280, 768, 390, and 320 CSS pixels, then verify menu Escape, keyboard focus, screenshot switching, contact links, and copy email. Capture final screenshots after this visual pass.

## Release status

Saved for review on `redesign/studio-light-dark`. No merge or production deployment is part of this revision. The site content remains based on the public evidence listed in `CONTENT-SOURCES.md`.
