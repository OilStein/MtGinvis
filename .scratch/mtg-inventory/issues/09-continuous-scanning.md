# Capture a continuous scan batch

Status: ready-for-agent

Type: task

Milestone: 4

Blocked by: 01, 08

Bring recognition into the Scan screen. Start with Inventory and let later tickets add the other destinations through the same review flow.

[Specification](../spec.md#batch-scanning) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Select a destination before scanning. Prefer a rear camera and support webcams. Provide manual search when a camera or a match is unavailable.
- [ ] Give visual feedback and vibration where supported. Holding a card in frame counts once. Removing it allows an identical card to be scanned again. Provide a +1 action.
- [ ] Let the player select finish manually and optionally choose a session condition default. Preserve unspecified condition when no grade is chosen.
- [ ] Test a sequence of frames containing repeats, a gap, another copy and an ambiguous match. Queue the uncertain match without blocking further scans or changing inventory.

## Comments
