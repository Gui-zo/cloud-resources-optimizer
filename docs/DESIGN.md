# Website direction: the bill

The site is a printed bill being corrected by someone who knows what they are doing. It is the opposite of a dashboard: paper, ink and a pen.

- **Opening.** One tall invoice. As you scroll, lines are struck through and annotated in the margin with the reason and the new amount. The total falls. The last line is the upload field.
- **Type.** A characterful editorial serif for statements, a tabular monospace for money, one quiet sans for reading.
- **Color.** Warm off-white and near-black, one correction color used only where money is recovered.
- **Motion.** Strike-throughs draw, totals roll, pages unfold. Everything follows scroll or pointer, works without JavaScript, and stops under reduced motion.
- **Not here.** Gradient blobs, glass cards, icon grids of three, fake dashboard screenshots, logo walls, stock people, invented counters.

## Built (2026-12-05)

The home page opening, at `apps/web`. Newsreader for statements and notes, IBM Plex Mono for money, IBM Plex Sans for reading; all self-hosted. Paper `#f3efe6`, sheet `#fffdf8`, ink `#1c1b18`, pen `#b03a12`; every text colour passes AA on every background (lowest 4.89:1). Tokens live in `apps/web/src/app/globals.css`. The sample bill saves 17.9%, kept near the evidence in the research.

## Pages

Home; How it works; What we look for (one page per provider, plus AI spend); Sample proposal (labelled as sample); Pricing; Security and data; Notes (articles); About, with the founder by name; Contact, with form, email and booking; Upload; Proposal; Privacy, Terms, Data processing.

## Bar

WCAG 2.2 AA. Largest contentful paint under 2 s on mid-range mobile. Good at 1440, 768, 390 and 320 px. English first, with routes and text ready for other languages. Dates, currency and time zones formatted for the visitor.
