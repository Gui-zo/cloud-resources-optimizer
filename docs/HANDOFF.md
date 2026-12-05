# Handoff, 2026-12-05

## State

Plans, research and skills are committed (see AGENTS.md). The home page opening is built as a working prototype in `apps/web` and runs locally. Nothing is deployed and there is no domain.

The opening: a headline, then one sample AWS bill. As the visitor scrolls, each line is struck through or ticked, a note is written in the margin (under the line on narrow screens), and a pinned running total falls from $48,250 to $39,620. The last line is the upload box. It accepts a file and says plainly that it was not opened or sent; no parser exists yet. Without JavaScript or with reduced motion the bill appears already corrected.

Observed: `pnpm verify` passes, and `check:site` passes in Chrome at 1440, 1152, 768, 390 and 320 px, with reduced motion, without JavaScript and by keyboard. The screenshots were reviewed by eye.

## Next

1. Owner reviews the opening (`pnpm install && pnpm dev`, http://localhost:3200) and the open questions in DECISIONS.md.
2. Owner provides 2 or 3 real bills or cost exports, with permission, in `/private/`. Review them by hand.
3. Choose a name and check domains and trademarks; replace "Pare" in `apps/web/src/lib/site.ts`.
4. The remaining pages in DESIGN.md: How it works, Pricing, Security and Contact first.
5. Monorepo packages and the AWS parser, built on the real files' structure.

## Unverified

- Safari, Firefox, real phones and performance (no Lighthouse run). Only Chrome on Linux was used.
- Screen reader output. Changed amounts use `del` and `ins`, but nobody has listened to it.
- The service facts in the sample notes (gp3 changed in place, S3 gateway endpoints without processing charges, RDS Extended Support surcharges) come from general knowledge. Check them against AWS documentation before launch, per the research skill.
- The social image renders but has not been seen in a link preview.
- Everything marked unverified in BUSINESS.md, MARKETING.md and the research note: prices, conversion rates, the 10% savings assumption, provider file formats, legal and tax.
