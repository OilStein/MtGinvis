# Full catalog recognition trial

Status: ready-for-human

Type: task

Milestone: 1

Blocked by: 01

Use a local snapshot of Scryfall paper printings for [the physical trial](02-physical-card-trial.md). Verify each first attempt against the physical copy after capture. Keep daily production refresh and inventory integration in [06](06-scryfall-catalog.md).

## Acceptance criteria

- [x] Download and index All Cards with localized names, faces, image links, Scryfall IDs, set, language and text collector numbers. Exclude digital-only and art cards.
- [x] Select a camera, including an iPhone offered by macOS.
- [x] Save the first result before confirmation or searchable correction, including failures.
- [x] Display live metrics and export individual attempts with timing and verified answers.
- [x] Preserve the sample regression suite and document Mac and phone trials.

## Comments

2026-12-16 · Implemented and ready for physical verification. The local All Cards snapshot contains 540,214 paper records. All 13 unit tests and five Edge browser tests passed with simulated inputs. Follow the [trial guide](../../../prototype/TRIAL.md) for camera setup and export. Physical accuracy and phone timing remain open in ticket 02.
