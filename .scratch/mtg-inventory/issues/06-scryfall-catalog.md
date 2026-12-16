# Search a daily Scryfall catalog

Status: ready-for-agent

Type: task

Milestone: 3

Blocked by: 03

Give the scanner and manual search a shared catalog of paper printings. Keep the catalog independent of every player's inventory.

[Specification](../spec.md#connectivity-and-card-data) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Import Scryfall bulk data daily and support supplemental API lookups. Preserve card identity across printings, printing identifiers, language, finishes, artwork, Cardmarket IDs and Commander filter fields.
- [ ] Test text collector numbers, variants, multilingual releases, foil and etched options, double-faced cards, tokens and emblems. Exclude digital-only and art cards. Both faces must resolve to one physical card.
- [ ] Repeat an import without duplicates. A failed refresh leaves the previous catalog searchable. Expose a refresh operation for administration.
- [ ] Record import time and database footprint so daily refresh costs can be checked against the Azure SQL allowance.

## Comments
