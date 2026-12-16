# Preview a plain-text decklist and resolve conflicts

Status: ready-for-agent

Type: task

Milestone: 7

Blocked by: 13, 16

Let a player paste quantities and card names, select available copies and send missing wants to Buy.

[Specification](../spec.md#decklists) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Parse lines such as 1 Arcane Signet and 10 Island. Surface invalid lines, unknown names and ambiguous matches for correction.
- [ ] Separate available, assigned, reserved and missing quantities. Support explicit conflict resolution and optional addition of missing quantities to Buy.
- [ ] Test a 100-card list with 74 owned matches, nine assigned elsewhere and no reservations. Show 65 available, nine assigned and 26 missing.
- [ ] Cancelling leaves all decks and lists intact. Confirmation never silently moves existing assignments or turns missing cards into owned copies.

## Comments
