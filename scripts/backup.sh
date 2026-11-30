#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="${BACKUP_DIR:-./backups}"
TIMESTAMP="$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"

if [ -n "${DATABASE_URL:-}" ]; then
  echo "Creating PostgreSQL dump..."
  pg_dump "$DATABASE_URL" | gzip > "$BACKUP_DIR/rmha_db_${TIMESTAMP}.sql.gz"
elif docker ps --format '{{.Names}}' | grep -q '^rmha-postgres$'; then
  echo "Creating PostgreSQL dump from Docker container rmha-postgres..."
  docker exec rmha-postgres pg_dump -U postgres rmha | gzip > "$BACKUP_DIR/rmha_db_${TIMESTAMP}.sql.gz"
else
  echo "DATABASE_URL is not set and container rmha-postgres is not running." >&2
  exit 1
fi

STORAGE_DIR="${STORAGE_LOCAL_DIR:-./storage}"
if [ -d "$STORAGE_DIR" ]; then
  echo "Archiving local storage..."
  tar -czf "$BACKUP_DIR/rmha_storage_${TIMESTAMP}.tar.gz" -C "$STORAGE_DIR" .
fi

echo "Backup saved to $BACKUP_DIR (*_${TIMESTAMP}.*)"
