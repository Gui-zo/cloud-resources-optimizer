# Decisions

## Made

| Date       | Decision                                                                              | Why                                                                                              | By              |
| ---------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------- |
| 2026-12-01 | Worldwide                                                                             | English and USD first; localize once a market answers                                            | Owner           |
| 2026-12-01 | Bill upload is the entry, not the product                                             | Four free equivalents found                                                                      | Claude, pending |
| 2026-12-01 | Evidence levels on every figure                                                       | A PDF cannot support a precise claim                                                             | Claude, pending |
| 2026-12-01 | Never pool or resell commitments                                                      | AWS policy, and it keeps us independent                                                          | Claude, pending |
| 2026-12-01 | Reuse the price-comparison stack                                                      | Known, tested conventions                                                                        | Claude, pending |
| 2026-12-05 | Build the invoice opening first, inside the real app                                  | Judge the look before other pages; no throwaway code                                             | Owner           |
| 2026-12-05 | Pin versions proven in price-comparison (Next 16.4.6, React 19.2.8, TypeScript 6.0.3) | TypeScript 7 is a new major; upgrade deliberately                                                | Claude, pending |
| 2026-12-05 | Sample bill saves about 18%, with lines left alone                                    | Research supports 6 to 16.5%; a bigger sample would read as a promise                            | Claude, pending |
| 2026-12-05 | No co-author lines in commits; scan for secrets before pushing                        | Owner's instruction                                                                              | Owner           |
| 2026-12-05 | Push over SSH as Gui-zo                                                               | SSH authenticates as Gui-zo, the repo owner, although the `gh` CLI is signed in as gcalixto-LINQ | Observed        |

## Open

| #   | Question                                          | Recommendation                                                                                                                                                                       |
| --- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Who is selling: person or company, which country? | Company, after an accountant's advice                                                                                                                                                |
| 2   | Employment conflict?                              | Clear it before any public step                                                                                                                                                      |
| 3   | Implement changes, or only advise?                | Advise and review first; implement once insured                                                                                                                                      |
| 4   | First region for outreach                         | Wherever the owner knows 10 CTOs; otherwise UK and Western Europe                                                                                                                    |
| 5   | Name                                              | "Pare" is a placeholder, set only in `apps/web/src/lib/site.ts`. Of 11 .com names checked by RDAP on 2026-12-01, billpare and stratapare were unregistered. No trademark search done |
| 6   | Hours per week and cash limit                     | Plan assumes 10 hours and $3,500 over six months                                                                                                                                     |
