# Review, resume and confirm a batch once

Status: ready-for-agent

Type: task

Milestone: 4

Blocked by: 09

Keep a player's work through browser closure or lost connectivity. Apply only the reviewed changes to the chosen destination.

[Specification](../spec.md#batch-scanning) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Correct matches, change quantities and remove results. Require resolution or removal of each uncertain match before confirmation.
- [ ] Cache application resources and save unfinished batches locally per player, including the destination. Restore on reopen and prevent another signed-in player from reading the draft.
- [ ] Require connectivity for catalog lookup and final sync. Test interruption before and after submission, including a lost response. Retrying must apply the batch only once.
- [ ] Test that cancellation leaves inventory untouched, confirmation adds reviewed quantities and failed saves preserve the draft for recovery.

## Comments
