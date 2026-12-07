#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="${BACKUP_DIR:-./backups}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"
COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.prod.yml}"
PG_USER="${POSTGRES_USER:-portfolio_user}"
PG_DB="${POSTGRES_DB:-portfolio_prod}"

mkdir -p "$BACKUP_DIR"

TIMESTAMP="$(date +%Y%m%d_%H%M%S)"
OUT_FILE="${BACKUP_DIR}/portfolio_${PG_DB}_${TIMESTAMP}.sql.gz"

echo "[backup] Dumping database '${PG_DB}' to ${OUT_FILE}..."
docker compose -f "$COMPOSE_FILE" exec -T db pg_dump -U "$PG_USER" -d "$PG_DB" --clean --if-exists | gzip > "$OUT_FILE"

echo "[backup] Pruning backups older than ${RETENTION_DAYS} days..."
find "$BACKUP_DIR" -type f -name "*.sql.gz" -mtime +"$RETENTION_DAYS" -delete

echo "[backup] Completed: ${OUT_FILE}"
