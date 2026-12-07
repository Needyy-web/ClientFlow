# ClientFlow frontend

Next.js 16 and React 19 frontend for the [ClientFlow API](https://github.com/Needyy-web/ClientFlow-server). It uses existing server-side data loaders and cookie sessions, with client components for forms and mutations. It supports English and Russian, separate public and account themes and three date formats.

## Local development

Install Node.js 24, npm, Python 3.12 and PostgreSQL 17. Set up the API and apply its migrations first. Use the same local hostname in both repositories, including the browser URL, so the cookie reaches Next.js. The commands below use `127.0.0.1`.

```sh
cp .env.example .env.local
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open `http://127.0.0.1:3000`. The API defaults in the example use port 8000. The API must allow `FRONTEND_ORIGINS=http://127.0.0.1:3000` and use the same `FRONTEND_URL` in mail links. Enabling the backend's API docs is optional.

- `npm run lint` checks the source.
- `npm test` checks date-format behavior.
- `npm run typecheck` generates route types and checks TypeScript.
- `npm run build` creates a production build. The current Next.js font configuration fetches Geist at build time.
- `npm start -- --hostname 127.0.0.1` serves that production build.

## Full-stack browser smoke test

Use a fresh demo DB with current migrations. Configure the API to use that database, set `SMTP_HOST=127.0.0.1`, `SMTP_PORT=11025`, `SMTP_TLS=false`, and set `FRONTEND_URL=http://127.0.0.1:3000`. Leave SMTP user and password empty. Start the API on 8100. For same-origin testing, build and start the frontend with `API_BASE_URL=http://127.0.0.1:8100` and `NEXT_PUBLIC_API_BASE_URL=/api`, then run the browser script with `E2E_API_URL=http://127.0.0.1:3000/api`. For direct-access testing, set both frontend API URLs to `http://127.0.0.1:8100` and use the default `E2E_API_URL`.

```sh
python -m venv .venv-e2e
. .venv-e2e/bin/activate
pip install -r e2e/requirements.txt
python -m playwright install chromium
python e2e/smoke.py
```

The script starts a loopback-only SMTP receiver, registers users with synthetic addresses, exercises two organizations and captures the actual browser. It expects a test instance and creates records there. Set `E2E_CHROMIUM` to use a compatible system Chromium, and `E2E_SCREENSHOTS` to select an output directory. Defaults are `test-results/screenshots/`. The user journeys include registration, email confirmation, login, company creation and editing, Dashboard order creation, invitation, assignment, notifications, archiving and restoring, preferences, logout and isolation.

## Production and ONREZA

1. Configure the backend using its deployment guide and confirm `/health/ready`.
2. Set `API_BASE_URL` to the server-side FastAPI URL (for example, `https://api.example.com`) and `NEXT_PUBLIC_API_BASE_URL=/api`. Set both in the build and runtime environments.
3. Use the Next.js server preset on ONREZA with Node.js 24, build command `npm run build` and output directory `.next`. For a custom start command, use `npm start -- --hostname 0.0.0.0` so the process listens on the injected `PORT`. [ONREZA Next.js documentation](https://docs.onreza.ru/projects/frameworks/)
4. Serve the frontend over HTTPS. Next.js forwards unmatched `/api/*` paths to the backend with the prefix removed. The local `/api/avatar` handler takes priority. The backend's `FRONTEND_ORIGINS` must include the exact public frontend origin.
5. Disable edge caching for authenticated responses and token URLs. Redact query strings and token paths in proxy logs. Use credential-free API URLs and keep the server URL out of `NEXT_PUBLIC_*` variables.

Next.js writes the rewrite destination at build time and inlines the public API variable in the browser bundle. Rebuild when changing either value. Keep the server-side API value consistent at runtime. An existing outer proxy can still handle `/api/*` if it preserves the local avatar route.

For local Docker Compose, `API_BASE_URL` can use the backend's Compose service name (for example, `http://backend:8000`). Leave the browser URL absolute (for example, `http://localhost:8000`) to keep a setup that already exposes the backend directly. Set it to `/api` if only the frontend port is published.

### Public demo

Set `DEMO_MODE=true` in the frontend build and runtime environment and on the backend. Keep `NEXT_PUBLIC_API_BASE_URL=/api`. After seeding the database, use the **Try the demo** button on the homepage or sign-in page. The frontend only needs the mode flag. Configure `DEMO_PASSWORD` on the backend.

With a running, seeded demo deployment, run `E2E_FRONTEND_URL=http://127.0.0.1:3000 python e2e/demo.py` to verify quick sign-in, protected settings and read-only CRM data. [Backend deployment and seed instructions](https://github.com/Needyy-web/ClientFlow-server#public-demo-on-onreza)

## Known limits

- Order and company lists filter and page results in the browser. Large tenants may need server-side pagination.
- Notification counts refresh on foreground changes and at one-minute intervals. The notification list updates after navigation or a read action.
- Account email delivery, TLS, proxy routing and database backup restore require staging checks on the eventual host.
