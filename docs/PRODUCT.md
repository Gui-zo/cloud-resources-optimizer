# Product

## Evidence levels

An invoice PDF cannot show idle servers. The proposal says what each file can support:

| Level         | Input                                                                          | What we can say                                                                              |
| ------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| 1 Directional | Invoice PDF or service totals                                                  | Spend mix, wide range, questions to ask. No resource claims                                  |
| 2 Billing     | Cost CSV, CUR, FOCUS, Azure cost details, Google cost table or detailed export | Commitment coverage, storage class, transfer, legacy types, extended support. Narrower range |
| 3 Verified    | Level 2 plus read-only access                                                  | Idle and oversized resources, with utilization and the provider's own recommendations        |

## Upload to proposal

1. **Choose a file.** The page shows how to get the best one for each provider, in under two minutes.
2. **Parse in the browser.** The visitor sees what was read before anything leaves the machine. Account IDs and names are stripped first. Files too large for the browser get an explicit upload option, deleted after 24 hours.
3. **Reconcile.** Parsed lines must add up to the file's own total. If not, we say so and show no savings.
4. **Run rules.** Pure, versioned functions over a normalized model based on FOCUS. Each finding carries rule ID and version, affected cost, low/high saving, evidence level, assumptions, effort and risk. Overlapping findings are resolved, so rightsizing and commitments are never both counted on the same dollar.
5. **Show the headline without an email.** Email unlocks saving and sharing the full proposal.
6. **Review.** A person approves every proposal that names a price. It lives at an unguessable link, expires in 30 days, and prints to PDF.

A language model may explain findings in plain words from structured output. It never sees the file and never produces a number.

## Rule order

AWS first: commitment coverage, gp2 to gp3, unattached volumes and addresses, old snapshots, S3 class and lifecycle, NAT and transfer, log retention, extended support charges, non-production schedules, previous-generation and Arm moves, RDS sizing. Then Azure, Google Cloud, Kubernetes, AI tokens and GPUs. Prices come from provider price APIs, dated, never from memory.

## Architecture

The conventions of price-comparison and projeto-macrame: pnpm, Turborepo, TypeScript, Next.js, Prisma, PostgreSQL.

| Path                                                      | Owns                                                        |
| --------------------------------------------------------- | ----------------------------------------------------------- |
| `apps/web`                                                | Website, upload, proposal pages, small private review queue |
| `packages/domain`                                         | Money, evidence levels, findings, overlap. No I/O           |
| `packages/ingest`                                         | One parser per file type; runs in browser and Node          |
| `packages/rules`                                          | Savings rules with synthetic fixtures                       |
| `packages/db`, `packages/config`, `packages/integrations` | Persistence, environment, email                             |

Money is integer micro-dollars; the original currency is kept. Deployment: Vercel Pro, managed Postgres, object storage with 24-hour expiry, transactional email.

## Phases

|     | Scope                                                  | Done when                                 |
| --- | ------------------------------------------------------ | ----------------------------------------- |
| 0   | Review real bills by hand                              | Validation gate in BUSINESS.md            |
| 1   | Website with contact, security, sample proposal, legal | Live on its domain                        |
| 2   | AWS level 1 and 2 upload and proposal                  | Reconciles on 5 real bills                |
| 3   | Azure and Google Cloud parsers                         | Same, per provider                        |
| 4   | Read-only connection and verified findings             | One client saving confirmed on an invoice |
| 5   | Monthly watch                                          | 3 paying clients asking for it            |

Phases 0 and 1 run together.
