# Choose new and existing copies after scanning a deck

Status: ready-for-agent

Type: task

Milestone: 7

Blocked by: 16

Let the player choose the target deck before scanning, then decide the source of each copy after scanning. Matching a printing alone cannot establish ownership.

[Specification](../spec.md#deck-review-after-scanning) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Show matching inventory entries and available quantities. Allow splitting identical copies between New copy and From inventory. Require the split to equal the reviewed quantity.
- [ ] Before confirmation, change neither inventory nor deck assignments. On confirmation, add only new copies to inventory and assign both kinds to the deck together.
- [ ] Test four available Islands and five scanned. Select three from inventory and two new. Expect six owned, five assigned and one available.
- [ ] Test all-new, all-existing and an availability conflict after review. Preserve the draft on conflict. Never silently create, reassign or release copies.

## Comments
