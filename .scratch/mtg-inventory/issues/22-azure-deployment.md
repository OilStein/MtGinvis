# Prepare and verify the Azure deployment

Status: ready-for-agent

Type: task

Milestone: 9

Blocked by: 17, 18, 19, 20, 21

Package the completed app for Azure Container Apps and check the €0–10 monthly budget before activating resources. Follow [ADR 0003](../../../docs/adr/0003-container-and-azure-sql-free-tier.md).

[Specification](../spec.md#deployment) · [Glossary](../../../GLOSSARY.md) · [Ticket index](../spec.md#implementation-tickets)

## Acceptance criteria

- [ ] Document a repeatable deployment, migration and rollback procedure with HTTPS, scale to zero, external settings and durable data. Check the target subscription for free Azure SQL eligibility.
- [ ] Require useFreeLimit=true and freeLimitExhaustionBehavior=AutoPause. If the free offer is unavailable, report it and leave paid provisioning disabled.
- [ ] Estimate hosting, storage, network and scheduled work separately. Arrange daily catalog and Trend refreshes even when the web app scales to zero. Measure SQL usage and document quota monitoring and paused-database behavior.
- [ ] On the authorized target, verify deployment, sign-in, persistence through container replacement and idle resume. Report actual configuration and any cost uncertainty.

## Comments
