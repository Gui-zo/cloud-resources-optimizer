---
name: website
description: Design, write or change any public page, copy, form, animation or proposal page of this project.
---

# Website

Follow docs/DESIGN.md. Before adding a section, ask what a skeptical CTO learns from it that they did not know; if nothing, leave it out.

- Use specific words: the line item, the reason, the amount. No "unlock", "seamless", "supercharge".
- Claims follow the research skill. Sample figures carry a visible "sample" label next to the number.
- Say plainly what happens to a file at the point where it is chosen.
- Forms ask only for what the next step needs. Validate on the server, limit abuse, and keep what was typed after an error.
- Motion explains something, works with the keyboard, and stops under reduced motion. The page is complete without JavaScript, except for in-browser parsing.
- Every page has its own title, description, social image and canonical URL.

## Verify

`pnpm build && pnpm start`, then `pnpm --filter @cro/web check:site`. It checks 1440, 1152, 768, 390 and 320 px for overflow, overlapping margin notes and a covered heading; the final total; reduced motion and no JavaScript; keyboard reach to the upload box without the pinned total covering it. Extend it when a page or behaviour is added.

A passing script is not enough: open the screenshots in `apps/web/screenshots/` and look at them, especially mid-scroll. Compare with DESIGN.md's "Not here" list before calling it done.

## Known traps

- `vector-effect: non-scaling-stroke` breaks `pathLength` dash animation. Pen strokes are drawn without it.
- Undrawn strokes with round caps leave a dot; hide them with opacity until drawn.
- Anything sticky must not cover a focused element (WCAG 2.4.11); `scroll-padding-bottom` on `html` handles the running total.
