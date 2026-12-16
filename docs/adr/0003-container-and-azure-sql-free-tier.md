# Deploy one application container with Azure SQL Database on the free tier

The owner wants a low-cost web app that can run on Azure and may serve other players later. Package the web interface and API in one Docker image, keeping inventory, decks, lists, scanning and pricing as modules. This keeps deployment simple while allowing the application to scale to zero between sessions.

Keep durable data outside the application container so that stopping or replacing it preserves inventory. This decision supersedes ADR 0002, which selected PostgreSQL. The owner now prefers to keep the database on Azure if it qualifies for the [Azure SQL Database free tier](https://learn.microsoft.com/en-us/azure/azure-sql/database/free-tier?view=azuresql).

## Consequences

Verify the free offer on the target subscription before deployment. Require `useFreeLimit=true` and `freeLimitExhaustionBehavior=AutoPause`. If unavailable, revisit the database choice with the owner before provisioning.

Exhausting the allowance prevents access to inventory and exports until the next calendar month. This trades availability for predictable database spending. Monitor usage from daily catalog and pricing refreshes as well as interactive sessions. The [free tier FAQ](https://learn.microsoft.com/en-us/azure/azure-sql/database/free-tier-faq?view=azuresql) explains the limits and separate hosting costs.
