# Reserve available copies and confirm sales

Status: ready-for-agent

Type: task

Milestone: 6

Blocked by: 12

Allow manual and scanned Sell reservations while keeping those copies in All until sold.

[Specification](../spec.md#purchases-and-sales) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Choose Sell before scanning. Confirm against existing available quantities. Show conflicts if inventory has changed during review.
- [ ] Reserve or release copies without changing ownership. Show the Sell valuation separately and count each owned copy once in All.
- [ ] Mark as sold reduces reserved and owned quantities together. Test owning four, reserving two and selling one. Three remain owned, one reserved and two available.
- [ ] Test two attempts to reserve the same last copy. Reject the conflicting change without creating an extra copy.

## Comments
