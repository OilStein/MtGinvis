# Exchange inventory through CSV with a preview

Status: ready-for-agent

Type: task

Milestone: 8

Blocked by: 15, 16

Help a player move collection data between apps without silently double-counting copies.

[Specification](../spec.md#personal-collection) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Document the CSV columns and provide a sample. Round-trip printing, language, finish, quantity, optional grade and location, including quoted names and non-English text.
- [ ] Preview new entries, existing matches, duplicates and invalid rows. Allow corrections or exclusion and require confirmation before replacing data.
- [ ] Test repeated imports, cancellation, invalid quantities and conflicts with assigned or reserved copies. Protect other players' data.

## Comments
