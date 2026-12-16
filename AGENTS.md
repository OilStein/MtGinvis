## Agent skills

### Issue tracker

Track issues and specs as Markdown under `.scratch/<feature-slug>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Set each issue’s `Status:` to one of the five default triage labels. See `docs/agents/triage-labels.md`.

### Domain docs

Use a single context with a root `GLOSSARY.md` and decision records in `docs/adr/`. See `docs/agents/domain.md`.

### Git workflow

- Create a new branch from `main` before implementing each task.
- Use `feature/<issue-slug>` for features and `fix/<issue-slug>` for bugs.
- Never commit directly to `main`.
- Do not merge or push without explicit user approval.
