# Assign copies to named Commander decks

Status: ready-for-agent

Type: task

Milestone: 7

Blocked by: 14

Represent physical deck assignments and give players accurate availability across decks, Sell and inventory.

[Specification](../spec.md#commander) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Create and rename decks, assign available copies and release or explicitly move a copy between decks. Removing a deck releases its assignments and preserves ownership.
- [ ] Enforce at most one deck per copy. Reject assignment of reserved copies and reservation of assigned copies. Check availability again at save time.
- [ ] Show deck value, owned and available quantities. Test five owned, two in decks and two reserved. One is available and all five count once in All.
- [ ] Verify spare-copy filters, Price Check and removal of inventory entries respect reservations and assignments.

## Comments
