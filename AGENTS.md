# Cloud resources optimizer (working title)

A worldwide service that finds cloud savings across AWS, Azure and Google Cloud, and proves them. A prospect uploads a bill or cost export and gets a proposal. Read [docs/HANDOFF.md](docs/HANDOFF.md) first.

## Where things live

| File                                   | Owns                                                |
| -------------------------------------- | --------------------------------------------------- |
| [docs/HANDOFF.md](docs/HANDOFF.md)     | Current state, next steps, what is unverified       |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Decisions made, and open ones with a recommendation |
| [docs/BUSINESS.md](docs/BUSINESS.md)   | Customer, offer, pricing, unit economics            |
| [docs/PRODUCT.md](docs/PRODUCT.md)     | Upload-to-proposal flow, rules, architecture        |
| [docs/MARKETING.md](docs/MARKETING.md) | Channels, budget, stop rules                        |
| [docs/DESIGN.md](docs/DESIGN.md)       | Website direction and pages                         |
| [docs/research/](docs/research/)       | Dated findings with sources                         |

Each fact has one home. Link to it instead of copying it.

## Code

`apps/web` is the website (Next.js). Money on the site is a sample until the parser exists; `apps/web/src/lib/site.ts` holds the working name. Planned packages are in docs/PRODUCT.md.

```sh
pnpm install
pnpm dev                              # http://localhost:3200
pnpm verify                           # format, typecheck, build
pnpm start & pnpm --filter @cro/web check:site   # browser checks and screenshots
```

## Rules

- Code, commits, docs and the website are English. Prices are USD.
- Real bills, client names and account IDs never enter Git, fixtures, logs or prompts. Use `/private/` (ignored).
- Every savings figure is a range with an evidence level and its assumptions. Code computes it; a language model never does.
- Customers keep their own commitments and accounts. We never pool or resell Reserved Instances or Savings Plans.
- Cloud access is read-only. Changes are made by the customer, or by us under a separate written agreement.
- No invented clients, testimonials, logos or results. Sample data is labelled as sample wherever it appears.
- Update docs/HANDOFF.md, and any skill a change made wrong, in the same change.
- Commits carry no co-author lines. Scan for secrets before every push.

## Skills

In `.agents/skills`, also exposed as `.claude/skills`: `handoff`, `research`, `bill-ingestion`, `savings-rules`, `website`.
