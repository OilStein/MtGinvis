# Sign in and keep each collection private

Status: ready-for-agent

Type: task

Milestone: 2

Blocked by: 03

Enable the initial player and administrator to sign in with local credentials. Apply player boundaries at the backend for all private data.

[Specification](../spec.md#accounts) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Provision the two initial accounts without shipping default credentials. Hash passwords and use secure backend cookies with optional 30-day Remember me.
- [ ] Support sign-in and sign-out. Protect state-changing requests and preserve valid sessions across container replacement. Omit public registration and external sign-in.
- [ ] Test anonymous requests, expired sessions, logout and requests for another player's private data. An administrator has the same collection access limits as a player.

## Comments
