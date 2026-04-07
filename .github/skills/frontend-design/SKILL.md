---
name: frontend-design
description: "Use when creating or editing frontend website UI. Follow strict localhost screenshot workflow, reference matching, brand asset usage, anti-generic styling guardrails, and hard no-improvisation rules. Trigger on requests like frontend, landing page, website, UI, page design, mockup, hero section, Tailwind page."
---

# Frontend Website Rules

## Always Do First
- Invoke this `frontend-design` skill before writing any frontend code every session.

## Reference Images
- If a reference image is provided, match layout, spacing, typography, and color exactly.
- Swap in placeholder content only (images via https://placehold.co/, generic copy).
- Do not improve or add to the design.
- Screenshot output, compare against reference, fix mismatches, and re-screenshot.
- Do at least 2 comparison rounds.
- Stop only when no visible differences remain or the user says to stop.

## Local Server
- Always serve on localhost.
- Never screenshot a file:/// URL.
- Start dev server with: node serve.mjs
- serve.mjs is expected at project root and serves http://localhost:3000.
- Start it in the background before taking screenshots.
- If server is already running, do not start a second instance.

## Screenshot Workflow
- Puppeteer path: C:/Users/nateh/AppData/Local/Temp/puppeteer-test/
- Chrome cache path: C:/Users/nateh/.cache/puppeteer/
- Always screenshot localhost: node screenshot.mjs http://localhost:3000
- Screenshots save to ./temporary screenshots/screenshot-N.png (auto-increment)
- Optional label suffix: node screenshot.mjs http://localhost:3000 label -> screenshot-N-label.png
- screenshot.mjs is expected at project root; use it as-is.
- After screenshotting, read PNG from temporary screenshots/ and compare visually.
- When comparing, be specific (sizes, spacing, colors, radius, shadows, alignment).
- Check: spacing/padding, font size/weight/line-height, exact hex colors, alignment, border-radius, shadows, image sizing.

## Output Defaults
- Default to a single index.html with all styles inline unless user says otherwise.
- Use Tailwind CDN script tag when doing single-file HTML builds.
- Use https://placehold.co/WIDTHxHEIGHT for placeholder images when needed.
- Build mobile-first responsive layouts.

## Brand Assets
- Always check brand_assets/ before designing.
- If brand assets exist, use them.
- If a logo exists, use it.
- If a palette exists, use exact values.
- Do not invent brand colors when brand colors are defined.

## Anti-Generic Guardrails
- Colors: never use default Tailwind blue/indigo as primary color.
- Shadows: avoid flat shadow-md; use layered tinted shadows with low opacity.
- Typography: do not use same font for headings and body.
- Typography: use tight tracking (-0.03em) on large headings.
- Typography: use generous body line-height (1.7).
- Gradients: layer multiple radial gradients.
- Add grain/texture depth via SVG noise filter.
- Animations: animate only transform and opacity.
- Never use transition-all.
- Use spring-style easing.
- Interactive states: all clickable elements need hover, focus-visible, and active states.
- Images: add dark gradient overlay and a color-treatment blend layer.
- Spacing: use intentional, consistent spacing tokens.
- Depth: use clear layering (base, elevated, floating).

## Hard Rules
- Do not add sections, features, or content not present in the reference.
- Do not improve a reference design; match it.
- Do not stop after one screenshot pass.
- Do not use transition-all.
- Do not use default Tailwind blue/indigo as primary color.
