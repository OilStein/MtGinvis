# MTG Inventory

The application currently serves a React landing page and a database readiness endpoint from one ASP.NET Core image. The [camera recognition prototype](prototype/README.md) runs separately.

## Local startup

Use Docker with Compose v2 or newer and OpenSSL. The local database runs SQL Server 2022 Developer for development and testing. Starting Compose accepts its license. On Apple silicon enable amd64 emulation in Docker Desktop.

From the repository root, generate a password once and keep it for the life of the database volume. The following command creates a private, Git-ignored file and refuses to overwrite an existing one.

```sh
(umask 077; set -C; printf 'MSSQL_SA_PASSWORD=Local1!%s\n' "$(openssl rand -hex 24)" > .env)
docker compose build app
docker compose up -d
curl --retry 30 --retry-connrefused --retry-delay 1 -fsS http://127.0.0.1:8080/api/health
```

Open [MTG Inventory](http://127.0.0.1:8080). The API returns `{"status":"ready"}` when it can connect and finds no pending migrations. Inspect startup failures with `docker compose logs app db`. Set `APP_PORT` in `.env` to change the loopback port. SQL Server has no published host port.

Run `docker compose down` to stop. The named volume retains the database. Adding `--volumes` deletes local data. Changing the password in the file alone will leave the app unable to sign in to an existing database.

## Schema and configuration

Compose waits for SQL Server and sets `MigrateOnStartup=true`. Run `docker compose up -d --build` after changing migrations. EF Core applies pending migrations at startup. The initial migration establishes migration history before any domain tables are introduced.

To generate a migration after changing the model, use the .NET 10 SDK container from the repository root. Replace `AddPlayers` with the migration name and commit the generated files in `api/Migrations`.

```sh
docker run --rm -v "$PWD/api:/src" -w /src mcr.microsoft.com/dotnet/sdk:10.0 sh -ec '
  dotnet restore
  dotnet tool install --tool-path /tools dotnet-ef --version 10.0.16
  /tools/dotnet-ef migrations add AddPlayers'
```

To build the image alone, run `docker build -t mtg-inventory .`. It listens on port 8080. Supply `ConnectionStrings__Inventory` at runtime. Automatic migration defaults to off outside Compose. The local SA login and self-signed certificate trust are for disposable development environments only. See [ADR 0003](docs/adr/0003-container-and-azure-sql-free-tier.md) before deploying.

## Verification

Use Node.js 24 or 26, npm, Bash, and curl with `--retry-all-errors` support.

```sh
npm ci --prefix web
web/node_modules/.bin/playwright install chromium --only-shell
npm run build --prefix web
./scripts/smoke.sh
```

The smoke test builds the image, starts a separate Compose project on a random port, checks the rendered page and API in Playwright, verifies migration history and inserts a SQL test row. It replaces the app container, repeats the HTTP checks, verifies the row and removes the temporary project and volume. No local `.env` is required. To run just the browser and API checks against a running instance, use `APP_URL=http://127.0.0.1:8080 npm test --prefix web`.
