#!/bin/sh
set -eu

# 000 already includes 001 and 002. The official PostgreSQL image runs this
# only when initializing a new local volume.
for migration in /migrations/000_*.sql /migrations/00[3-9]_*.sql; do
    psql -X -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f "$migration"
done
