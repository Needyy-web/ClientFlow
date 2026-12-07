# ClientFlow

**[Live Demo → Open ClientFlow](https://clientflow-frontend-danhilkob-4b2d.onreza.app)**

ClientFlow is a multi-tenant B2B CRM for agencies, studios, and service teams. It connects client companies, their orders, and the people responsible for delivery. A team can see overdue work, find its recent orders, assign ownership, and retrieve completed work from an archive.

Choose **Try the demo** on the homepage or sign-in screen. There is no registration step. The hosted workspace contains fictional records and is read-only. The full application supports creating and editing records, inviting staff, and administering an organization according to the signed-in user's role.

![ClientFlow dashboard in dark mode showing workspace counts, recent orders, and assignments](docs/screenshots/dashboard-dark.webp)

## The workspace

| Area | What a team can do |
| --- | --- |
| **Dashboard** | Review live counts, overdue orders, recent activity, and personal assignments. Create an order from the dashboard in a writable workspace. |
| **Clients and orders** | Keep company contacts and notes beside their orders. Track status, deadlines, and assignees, and filter the queue to find work that needs attention. |
| **Archive** | Find historical orders. Restore them or, with the appropriate role, permanently delete archived records. |
| **Team and settings** | Invite staff, manage roles, review notifications, and configure profile, language, date format, and theme. |

| Order queue | Company directory |
| --- | --- |
| [![Order list with status, assignee, deadline, and archive actions](docs/screenshots/order-list.webp)](docs/screenshots/order-list.webp) | [![Client companies with names and example contact details](docs/screenshots/client-companies.webp)](docs/screenshots/client-companies.webp) |

The screenshots show the running application with synthetic data. Write controls shown here belong to the full workspace. See the [order creation dialog](docs/screenshots/create-order.webp), [team management](docs/screenshots/team.webp), [archive](docs/screenshots/order-archive.webp), [account settings](docs/screenshots/account-settings.webp), and [light dashboard](docs/screenshots/dashboard-light.webp).

## Architecture

```text
Browser ──► Next.js App Router ──► FastAPI ──► PostgreSQL
              │       │
              │       └─ Unmatched /api/* requests proxy to FastAPI
              └─ /api/avatar stays on Next.js
```

- **[Frontend](frontend/)** uses Next.js 16, React 19, TypeScript, Tailwind CSS, and Lucide. Server components load workspace data. Client components handle forms, filters, and mutations.
- **[Backend](backend/)** uses Python 3.12, FastAPI, Pydantic, SQLAlchemy Core, and Psycopg. API handlers validate inputs and execute parameterized queries against PostgreSQL. Versioned [SQL migrations](backend/migrations/) define the schema.
- **Authentication and tenancy** use HttpOnly session cookies that are Secure in production. Session tokens are stored as hashes, and the API scopes workspace queries to the signed-in user's organization. Owner, Admin, and Employee roles control access to privileged operations.
- **Deployment** uses Docker Compose and Caddy locally. ONREZA runs separate Next.js and FastAPI services from the same Git branch, with managed PostgreSQL. The browser uses a same-origin API path, so session cookies follow the normal application flow.

The public demo uses one verified Employee account. The API blocks workspace mutations, account changes, invitations, and email workflows. Normal production requires SMTP for confirmation, recovery, and other transactional mail. See the [API and security documentation](backend/README.md) and [security review](backend/SECURITY_AUDIT.md).

## Run locally

Install Docker with the Compose plugin, then clone the repository and start the services.

```sh
git clone https://github.com/Needyy-web/ClientFlow.git
cd ClientFlow
cp .env.example .env
# Set POSTGRES_PASSWORD in .env before starting.
docker compose up --build -d
```

Open **http://127.0.0.1:3000** and register a local account. The backend writes development confirmation links to `docker compose logs backend` when SMTP is unconfigured. The Compose setup enables writes by default, binds the web port to loopback, and initializes a new local PostgreSQL volume on first start. `docker compose down` stops the stack while preserving the volume. The frontend build fetches the Geist fonts and therefore needs Internet access.

For a separate local demo, create a fresh Compose project, set `DEMO_MODE=true` and a unique `DEMO_PASSWORD` in its environment file, build the frontend with that mode, and run `docker compose exec backend python -m seed_demo` against the empty demo volume. The hosted demo database is seeded separately.

## Tests and deployment

| Check | Coverage |
| --- | --- |
| **GitHub Actions** | [Frontend lint, unit tests, TypeScript, and production build](.github/workflows/frontend.yml), and [backend integration tests with PostgreSQL](.github/workflows/backend.yml). |
| **Backend** | 62 tests cover session security, tenant isolation, role checks, demo write restrictions, deployment settings, and workspace operations. |
| **Browser smoke tests** | [Full workspace](frontend/e2e/smoke.py) exercises registration, verification, orders, invitations, notifications, and archive workflows. [Public demo](frontend/e2e/demo.py) verifies quick sign-in, restricted actions, and sign-out. |

For ONREZA, deploy `frontend/` with the Next.js preset and `backend/` with the FastAPI preset. The frontend needs `API_BASE_URL` and `NEXT_PUBLIC_API_BASE_URL=/api` at build and runtime. Set `DEMO_MODE=true` for both services and store `DEMO_PASSWORD` in the backend's secret settings. The API uses the managed connection with verified TLS. See [frontend deployment](frontend/README.md#production-and-onreza) and [backend deployment](backend/README.md#production) for the full environment reference.

The [original frontend](https://github.com/Needyy-web/ClientFlow-frontend) and [original backend](https://github.com/Needyy-web/ClientFlow-server) remain available. The monorepo retains their commit histories under the new directories. Import rewrote commit IDs to place files under those paths and remove private author metadata and local IDE settings.
