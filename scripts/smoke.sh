#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

# Use an isolated project, database volume, password and Docker-assigned port.
export MSSQL_SA_PASSWORD="Test1!$(openssl rand -hex 20)"
export APP_PORT=0
project="inventory-smoke-$(openssl rand -hex 8)"
compose() { docker compose -f compose.yaml -p "$project" "$@"; }
trap 'compose down --volumes' EXIT

sql() {
  compose exec -T db sh -c 'SQLCMDPASSWORD="$MSSQL_SA_PASSWORD" /opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -C -b -d Inventory' <<< "$1"
}

check_app() {
  export APP_URL="http://$(compose port app 8080)"
  if ! curl -fs --retry 30 --retry-delay 1 --retry-all-errors "$APP_URL/api/health"; then
    compose logs app
    exit 1
  fi
  npm test --prefix web
}

compose up --build -d
check_app
sql "IF NOT EXISTS (SELECT 1 FROM __EFMigrationsHistory) THROW 50000, 'Missing migration', 1;
CREATE TABLE SmokeTest (Id int PRIMARY KEY);
INSERT INTO SmokeTest VALUES (42);"

original=$(compose ps -q app)
compose up -d --force-recreate --no-deps app
test "$original" != "$(compose ps -q app)"
check_app
sql "IF NOT EXISTS (SELECT 1 FROM SmokeTest WHERE Id = 42) THROW 50000, 'Lost test data', 1;"
echo 'Test data survived application replacement.'
