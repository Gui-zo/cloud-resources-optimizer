---
name: handoff
description: Start or finish a work session on this project. Use at the beginning of any task, and before saying work is done.
---

# Handoff

**Starting.** Read docs/HANDOFF.md, then `git status --short --branch` and `git log -3 --oneline`. If they disagree with the handoff, trust the code and fix the handoff.

**Finishing.** Update docs/HANDOFF.md with what was observed, not intended: state, next steps in order, what is unverified. Remove what is no longer true; it is a snapshot, not a log. Record choices in docs/DECISIONS.md with a date, reason and who made them. A proposal by Claude stays marked as one until the owner confirms it. Fix any skill the change made wrong. Keep each fact in one file.

Never put credentials, client names or bill contents in any of these files.
