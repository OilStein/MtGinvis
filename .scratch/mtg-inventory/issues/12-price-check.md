# Check prices on camera and value batches

Status: ready-for-agent

Type: task

Milestone: 5

Blocked by: 10, 11

Let a player check a physical card's value continuously without changing any collection. Use the same price lookup in every scan batch.

[Specification](../spec.md#price-check) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Show name, set, collector number, available nonfoil and foil Trend prices, owned and available counts and a Cardmarket link. Require resolution of uncertain printings before giving an exact price.
- [ ] Scanning alone changes no lists or quantities. Provide an explicit Add to Inventory action. Ticket 13 adds the Buy action.
- [ ] Show the current price, running total and unpriced count in batch mode. Verify corrections, finish changes, removals and quantity changes update totals.
- [ ] Test two successive Price Check results, a missing price and a deliberate inventory addition. Only the explicit addition changes inventory.

## Comments
