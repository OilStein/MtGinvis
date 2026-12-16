# Manage accounts and trigger catalog refreshes

Status: ready-for-agent

Type: task

Milestone: 8

Blocked by: 05, 06

Give administrators account recovery and catalog controls while keeping every player's collection private.

[Specification](../spec.md#accounts) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Allow administrators to create and disable accounts, issue temporary single-use password reset links for direct handoff and request a catalog refresh.
- [ ] Verify an expired or reused link fails, a successful reset lets the user choose a new password and previous sessions lose access. A disabled account cannot continue using private endpoints.
- [ ] Test authorization on both UI and API. Ordinary players cannot invoke admin operations. Administrators cannot inspect another player's inventory, lists, decks or exports.

## Comments
