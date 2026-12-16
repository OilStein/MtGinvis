# Prototype camera recognition in the browser

Status: ready-for-agent

Type: prototype

Milestone: 1

Blocked by: None

Prove that a player can scan one physical card and inspect the proposed printing on a phone. Keep this experiment runnable without accounts, Azure or the full catalog. Follow [ADR 0001](../../../docs/adr/0001-browser-card-recognition.md).

[Specification](../spec.md#first-milestone--recognition-prototype) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Provide reproducible local and phone launch instructions, including a secure context for camera access. Prefer the rear camera, support a webcam and explain permission failures.
- [ ] Run Tesseract.js on the device. Match name, set, collector number and language against representative Scryfall records. Keep camera frames on the device.
- [ ] Show the candidate, elapsed time and review state. A name shared by multiple printings without distinguishing evidence requires review.
- [ ] Capture expected and observed results before correction for the physical trial. Make a replayable sample demonstrate a confident match, an ambiguous printing and an unreadable frame.

## Comments
