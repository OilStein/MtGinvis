# Track wanted cards and confirm purchases

Status: ready-for-agent

Type: task

Milestone: 6

Blocked by: 12

Let the player add wants manually, from Price Check or by choosing Buy before scanning. Keep wanted quantities separate from ownership.

[Specification](../spec.md#inventory-and-lists) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Support a specific printing or Any printing. For the latter, label the lowest known nonfoil Trend price as an estimate. Show unknown when none qualify.
- [ ] Value Buy separately. Confirming a Buy batch and using Add to Buy in Price Check both leave All unchanged.
- [ ] Mark as purchased confirms the printing, finish and optional grade. In one change, reduce wanted quantity and increase owned quantity.
- [ ] Test buying one of three wanted copies. Two remain wanted and only one becomes owned. Prevent purchases above the wanted quantity.

## Comments
