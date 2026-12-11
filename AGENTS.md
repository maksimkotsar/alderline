# Prototype Instructions

The clinic brand is Alderline.

Serve the complete Russian clinic site at `/ru/` and the English version at `/`. Keep both languages on the shared components so pricing, forms, and section anchors stay in sync.
Keep Russian call-to-action labels on one line on desktop and mobile.

The home page at `/` keeps the 1400px width and uses smaller typography with more line spacing. Keep the consultation plan, patient stories, and pricing sections closer in height to the surrounding sections. The former `/airy/` and `/compact/` addresses resolve to the home page and retain section anchors.
On desktop, stretch the consultation topics panel to meet the bottom edge of the consultation photo.
When treatment costs and financing appear side by side, extend the cost checklist to the bottom edge of the financing panel.
Keep the FAQ airy with more vertical spacing between questions and lighter question typography.
Use the shared responsive vertical spacing at every top-level section boundary, including the hero and footer. The gaps range from 112px on phones to 176px at the full desktop width.
Use subtle entrance and scroll animations across layouts. Give scroll reveals around 1.2 seconds so they stay visible while scrolling. Respect the system preference for reduced motion.
Start scroll reveals after content enters the inset area of the viewport. On a fresh home load, finish fading out the Alderline logo before showing a brief empty screen and then revealing the hero elements in sequence.

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.
