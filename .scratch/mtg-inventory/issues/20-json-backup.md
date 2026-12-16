# Export and restore a complete personal collection

Status: ready-for-agent

Type: task

Milestone: 8

Blocked by: 15, 16

Give the player a manual backup that works independently of Azure database restore. Keep scheduled app backups out of this release.

[Specification](../spec.md#personal-collection) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Export a versioned JSON file containing personal inventory, grades, locations, lists, decks, assignments and settings. Exclude credentials, sessions and other players' data.
- [ ] Validate the file and preview new, existing and conflicting entries. Allow duplicate resolution and require explicit confirmation before replacement.
- [ ] Round-trip a mixed collection into an empty account and verify all relationships and quantities. Test a malformed file, unavailable references, cancellation and repeated import without partial data loss.

## Comments
