# Run the web app and API from one image

Status: ready-for-agent

Type: task

Milestone: 2

Blocked by: 02

Give developers one reproducible way to start the application and keep durable data separate from the container. See [ADR 0003](../../../docs/adr/0003-container-and-azure-sql-free-tier.md).

[Specification](../spec.md#deployment) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Build React with TypeScript, Vite and Tailwind CSS. Serve the built assets and ASP.NET Core API from one Docker image.
- [ ] Use EF Core with the SQL Server provider and repeatable migrations. Docker Compose starts the app with a separate SQL-compatible development database.
- [ ] Document build, configuration, migration, test and startup commands. Keep credentials outside the image and repository.
- [ ] Smoke-test the UI, API and database from a clean start. Recreate the application container and verify persisted test data survives.

## Comments
