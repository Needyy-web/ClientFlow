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

Use a fresh demo DB with current migrations. Configure the API to use that database, set `SMTP_HOST=127.0.0.1`, `SMTP_PORT=11025`, `SMTP_TLS=false`, and set `FRONTEND_URL=http://127.0.0.1:3000`. Leave SMTP user and password empty. Start the API on 8100 and set both frontend API URLs to `http://127.0.0.1:8100` before building or starting the frontend.

```sh
python -m venv .venv-e2e
. .venv-e2e/bin/activate
pip install -r e2e/requirements.txt
python -m playwright install chromium
python e2e/smoke.py
```

The script starts a loopback-only SMTP receiver, registers users with synthetic addresses, exercises two organizations and captures the actual browser. It expects a test instance and creates records there. Set `E2E_CHROMIUM` to use a compatible system Chromium, and `E2E_SCREENSHOTS` to select an output directory. Defaults are `test-results/screenshots/`. The user journeys include registration, email confirmation, login, company creation and editing, Dashboard order creation, invitation, assignment, notifications, archiving and restoring, preferences, logout and isolation.

## Production

1. Configure the backend using its deployment guide and confirm `/health/ready`.
2. Set `API_BASE_URL` to FastAPI’s internal URL and `NEXT_PUBLIC_API_BASE_URL=/api` before building.
3. Serve Next.js over HTTPS. Send browser requests under `/api/*` to FastAPI with the prefix removed, except for the Next.js `/api/avatar` handler. This keeps the session cookie on the frontend origin.
4. Do not cache pages or API responses carrying account data, token URLs or session cookies at the edge. Suppress query strings and token paths in proxy logs. Keep FastAPI’s internal base URL out of browser variables.

Set both URLs before starting the app. The public variable is inlined when Next builds. Production requires both values. Changing the public endpoint requires a rebuild.

## Known limits

- Order and company lists filter and page results in the browser. Large tenants may need server-side pagination.
- Notification counts refresh on foreground changes and at one-minute intervals. The notification list updates after navigation or a read action.
- Account email delivery, TLS, proxy routing and database backup restore require staging checks on the eventual host.
