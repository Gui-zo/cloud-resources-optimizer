---
name: bill-ingestion
description: Add or change parsing of cloud invoices, cost CSVs, CUR, FOCUS or other billing exports, or anything touching uploaded customer files.
---

# Bill ingestion

A parser turns one file type into normalized lines based on FOCUS, or refuses with a reason.

1. Look at a real file's structure in `/private/`. Never build from documentation alone.
2. Write a synthetic fixture with the same structure and invented values. Nothing from a real file is copied, including IDs and resource names.
3. Parse to integer micro-dollars in the original currency. Keep credits, refunds, taxes and discounts as separate line kinds.
4. Reconcile against the file's own total. A mismatch produces no savings.
5. Set the evidence level from what the file actually contains, not from its type.
6. Test: valid, wrong layout, truncated, other language or decimal separator, credits larger than charges, two currencies, huge file, spreadsheet formulas, PDF without text.

Parsing runs in the browser by default. Treat every file as hostile: size limits, no formula evaluation, no rendering of its contents as HTML. Uploaded files expire in 24 hours. File contents never reach logs, analytics, error trackers or a language model.
