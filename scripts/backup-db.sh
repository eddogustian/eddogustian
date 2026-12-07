#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="${BACKUP_DIR:-./backups}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"
PG_CONTAINER="${POSTGRES_CONTAINER:-postgres}"
PG_USER="${POSTGRES_USER:-eddogustian_user}"
PG_DB="${POSTGRES_DB:-eddogustian_prod}"

if [ -f .env ]; then
  set -a
  # shellcheck disable=SC1091
  . ./.env
  set +a
  PG_CONTAINER="${POSTGRES_CONTAINER:-$PG_CONTAINER}"
  PG_USER="${POSTGRES_USER:-$PG_USER}"
  PG_DB="${POSTGRES_DB:-$PG_DB}"
fi

mkdir -p "$BACKUP_DIR"

TIMESTAMP="$(date +%Y%m%d_%H%M%S)"
OUT_FILE="${BACKUP_DIR}/portfolio_${PG_DB}_${TIMESTAMP}.sql.gz"

echo "[backup] Dumping database '${PG_DB}' from container '${PG_CONTAINER}' to ${OUT_FILE}..."
docker exec "$PG_CONTAINER" pg_dump -U "$PG_USER" -d "$PG_DB" --clean --if-exists | gzip > "$OUT_FILE"

echo "[backup] Pruning backups older than ${RETENTION_DAYS} days..."
find "$BACKUP_DIR" -type f -name "*.sql.gz" -mtime +"$RETENTION_DAYS" -delete

echo "[backup] Completed: ${OUT_FILE}"
