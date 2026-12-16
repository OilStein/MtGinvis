# Measure recognition on 100 physical cards

Status: ready-for-human

Type: research

Milestone: 1

Blocked by: 01, 01A

Use the prototype with physical cards and a real phone. Record a reproducible report alongside this ticket to guide the decision on recognition.

[Specification](../spec.md#first-milestone--recognition-prototype) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Assemble 100 cards with known answers, including older cards, foils, sleeves, multiple languages and alternate art. Record the device, browser, lighting and sample composition.
- [ ] Log one initial result per card, including timeouts and unresolved scans. Distinguish automatic acceptance from referral to review.
- [ ] Report correct names and printings out of 100, per-card latency and incorrect automatic acceptances. Compare with ≥95 names, ≥85 printings, ≤2 seconds per card and zero incorrect automatic acceptances in this sample.
- [ ] Report misses and the next experiment if a target is missed. Separate measured results from estimates and document whether to proceed or revise the approach.

## Comments

[Full catalog trial guide](../../../prototype/TRIAL.md) · Verify each known answer against the physical copy after capture using [01A](01A-full-catalog-trial.md). Keep the original result. Distinguish Mac OCR with an iPhone webcam from OCR in iPhone Safari.
