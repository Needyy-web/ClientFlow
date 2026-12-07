"""Load the full portfolio dataset into a migrated, dedicated hosted demo."""

import argparse
import os
import secrets
from pathlib import Path

from sqlalchemy import text

from demo_mode import DEMO_EMAIL, demo_password, is_demo_mode
from security import hash_password, verify_password

ROOT = Path(__file__).resolve().parents[1]
EXPECTED_COUNTS = (1, 8, 20, 80, 10)
COUNTS = """
    SELECT (SELECT count(*) FROM organizations),
           (SELECT count(*) FROM users),
           (SELECT count(*) FROM client_companies),
           (SELECT count(*) FROM orders),
           (SELECT count(*) FROM notifications)
"""


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--expected-host", required=True)
    parser.add_argument("--expected-database", required=True)
    args = parser.parse_args()

    if os.getenv("ENVIRONMENT", "").strip().lower() != "production" or not is_demo_mode():
        parser.error("Set ENVIRONMENT=production and DEMO_MODE=true before seeding")

    from database import engine

    url = engine.url
    if (
        url.host != args.expected_host
        or url.database != args.expected_database
        or url.query.get("sslmode") != "verify-full"
    ):
        parser.error("Database must match the intended demo host and name and use sslmode=verify-full")

    with engine.begin() as connection:
        connection.exec_driver_sql("SET LOCAL search_path TO public")
        migration_applied = connection.scalar(
            text("SELECT to_regclass('public.users_one_owner_per_organization_idx') IS NOT NULL")
        )
        if not migration_applied:
            raise SystemExit("Expected migration 007 index is missing")

        connection.exec_driver_sql(
            "SELECT pg_advisory_xact_lock(hashtext('clientflow:public-demo-seed'))"
        )
        counts = tuple(connection.execute(text(COUNTS)).one())
        if counts == EXPECTED_COUNTS:
            stored_hash = connection.scalar(
                text("SELECT password_hash FROM users WHERE email = :email"),
                {"email": DEMO_EMAIL},
            )
            if stored_hash and verify_password(demo_password(), stored_hash):
                print("The expected demo dataset and account are already present.")
                return
        if counts != (0, 0, 0, 0, 0):
            raise SystemExit("Seeding requires an empty demo database")

        connection.execute(
            text(
                "SELECT set_config('clientflow.demo_password_hash', :login, true), "
                "set_config('clientflow.demo_staff_hash', :staff, true)"
            ),
            {
                "login": hash_password(demo_password()),
                "staff": hash_password(secrets.token_urlsafe(32)),
            },
        )
        connection.exec_driver_sql((ROOT / "seed_demo.sql").read_text(encoding="utf-8"))
        connection.exec_driver_sql(
            (ROOT / "ops" / "expanded_demo.sql").read_text(encoding="utf-8")
        )
        if tuple(connection.execute(text(COUNTS)).one()) != EXPECTED_COUNTS:
            raise SystemExit("Unexpected seed counts. Transaction rolled back.")

    print(f"Demo created for {DEMO_EMAIL}: 8 members, 20 clients, 80 orders, 10 notifications")


if __name__ == "__main__":
    main()
