# Local Markdown issue tracker

Use one directory per feature under `.scratch/<feature-slug>/`.

- Publish the spec as `spec.md` and each ticket as `issues/NN-<slug>.md`, starting at `01`. Create directories as needed.
- Fetch a ticket by path or by number within its feature.
- Record triage in a `Status:` line near the top using `triage-labels.md`.
- Append discussion under `## Comments`.

## Wayfinder

Keep Notes, Decisions so far, and Fog in `.scratch/<effort>/map.md`. Put each question in its own numbered file under `issues/`. Set `Type:` to `research`, `prototype`, `grilling`, or `task`. List dependencies as `Blocked by: NN, NN`.

Choose the lowest-numbered open, unclaimed ticket whose blockers are all resolved. Save `Status: claimed` before starting. Append the answer under `## Answer`, set `Status: resolved`, and add a summary and link under `## Decisions so far` in the map.
