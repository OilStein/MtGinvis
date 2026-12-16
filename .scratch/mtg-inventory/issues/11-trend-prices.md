# Match Trend prices and calculate collection value

Status: ready-for-agent

Type: task

Milestone: 5

Blocked by: 08

Show the daily Cardmarket Trend price for each matched printing and finish. Use the price guide linked in the specification.

[Specification](../spec.md#pricing) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Refresh daily and match product IDs and finish. Keep nonfoil and foil trends distinct. Never substitute another finish for an unpriced etched foil.
- [ ] Show EUR unit prices, quantity totals and links to matching products. Show the collection value on Home and All. Provide the same calculation for later list and deck views.
- [ ] Test two copies at €1.25, one at €3 and one unknown. Report €5.50 with one unpriced copy. Retain the last successful guide on refresh failure.

## Comments
