---
name: savings-rules
description: Add or change a savings rule, estimate, finding, proposal figure or verified-savings calculation.
---

# Savings rules

A rule is a pure, versioned function from normalized lines to findings. Each finding has rule ID and version, affected cost, low and high saving, evidence level, assumptions in plain words, effort, risk and rollback.

- Require the minimum evidence level. Idle or oversized claims need level 3.
- Use dated provider prices for the customer's Region. Missing price means no finding.
- Subtract what the change costs: migration, requests, minimum durations, transfer, upfront fees.
- Resolve overlap before totalling. Usage reductions come first; commitments are sized on what remains.
- Commitment advice states the term, break-even and what happens if usage falls. The customer buys it in their own account.
- Low must hold under pessimistic assumptions. If it can be zero, show zero.
- Test a match, a near miss, missing data, overlap, and an environment where the advice would be harmful.

Verified saving: same scope, usage-adjusted, compared on invoices before and after, following the signed definition. Estimated and verified totals are never added together.
