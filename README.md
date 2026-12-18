# SHRIBHUTI GROUP

SHRIBHUTI GROUP is a Next.js 16 application for the group's corporate website — AI software and intelligent automation for business, virtual internships with real projects and mentorship for students, and four data-driven divisions (Technologies, Internships, Labs, Ventures). The infinity identity and usage rules live at `/brand`; internship details that are not confirmed are marked NEEDS OWNER CONFIRMATION. It exposes versioned REST endpoints, streams AI chat over Server-Sent Events (SSE), and supports either local Ollama or Gemini.

The brand strategy behind the site lives in [`docs/SHRIBHUTI_BRAND_STRATEGY.md`](docs/SHRIBHUTI_BRAND_STRATEGY.md).
The full documentation map is [`docs/INDEX.md`](docs/INDEX.md).

## Documentation

| Purpose | Document |
|---|---|
| What this site is and what it promises | [`docs/SHRIBHUTI_BRAND_STRATEGY.md`](docs/SHRIBHUTI_BRAND_STRATEGY.md) |
| The rules the content must obey | [`docs/SHRIBHUTI_BRAND_BIBLE.md`](docs/SHRIBHUTI_BRAND_BIBLE.md) |
| What the stack actually is | [`docs/SHRIBHUTI_TECH_STACK.md`](docs/SHRIBHUTI_TECH_STACK.md) |
| **How to launch it** | **[`docs/LAUNCH_CHECKLIST.md`](docs/LAUNCH_CHECKLIST.md)** |
| What was built and what is next | [`docs/V10_ROADMAP.md`](docs/V10_ROADMAP.md) |
| How to contribute | [`CONTRIBUTING.md`](CONTRIBUTING.md) |

## Run locally

Prerequisites: Node.js 20.11+ and npm 11+.

```bash
cp .env.example .env
npm ci
npm run dev
```

Open `http://localhost:3000`. The API specification is available at `GET /api/v1/docs`.

### Canonical deployment origin

`SITE_URL` is the only source for absolute first-party URLs in metadata,
canonicals, Open Graph, JSON-LD, sitemap, robots, email, and certificates.
`src/lib/env.ts` validates it when the configuration loads; the build fails on
a missing or malformed value.

Production reads the non-secret `.env.production` file. To switch from the
current Vercel origin to `shribhuti.com` (or any other host):

1. Point the new domain at the deployment and confirm HTTPS works.
2. Change only `SITE_URL` in `.env.production` to the new HTTPS origin, with no
   path or trailing slash.
3. Commit and redeploy. Do not edit individual metadata or sitemap files.

For local development, copy `.env.example` to `.env` and set `SITE_URL` to the
origin you want generated URLs to use. `NEXT_PUBLIC_SITE_URL` is not used.

### Run the production build locally

The app builds with `output: "standalone"`, so `npm run start` does not apply.
Run the built server instead — and copy **both** `.next/static` and `public/`,
because the standalone output contains neither:

```bash
npm run build
cp -r .next/static .next/standalone/.next/static
cp -r public .next/standalone/public
PORT=3199 node .next/standalone/server.js
```

## Run with Docker

Set a strong `SESSION_SECRET` in `.env`, then start the stack:

```bash
docker compose up --build
docker compose exec ollama ollama pull llama3.2:3b
```

The Compose stack includes the application, PostgreSQL 16 (database, user, and default password are named for the group — override `POSTGRES_PASSWORD` outside local development), and Ollama. Database bootstrap SQL in `db/migrations` is mounted read-only and runs only when the Postgres volume is first created. To use Gemini instead, set `AI_DEFAULT_PROVIDER=gemini` and `GOOGLE_GENAI_API_KEY`.

## Quality checks

The four release gates — these are what CI runs on every push and pull request:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

`npm run test:a11y` runs the full-route Playwright/axe suite: 17 public routes
in light, dark, and high-contrast themes, after full-page scrolling. It has its
own CI workflow. `npm run test:e2e` runs the wider Playwright suite.

### Performance and real-user INP

`lighthouserc.json` targets Performance/Accessibility/Best Practices/SEO ≥ 95,
LCP < 2.0s, TBT < 200ms, and CLS < 0.05. CI performs three runs per audited
route so assertions use the median rather than one noisy runner sample.

Real-user INP is collected by `web-vitals` through `onINP` and posted to
`/api/vitals`. The payload contains only a metric ID, name, value, rating,
route path, and timestamp — no interaction target, form value, or other PII.
Field INP becomes meaningful only after real visitor traffic reaches a
production deployment with analytics storage configured. It cannot be claimed
from Lighthouse lab data.

## API contract

All public endpoints return JSON except `POST /api/v1/ai/chat`, which returns `text/event-stream` with JSON `data:` frames followed by `data: [DONE]`.

| Endpoint                    | Request                                                                                       | Successful response             |
| --------------------------- | --------------------------------------------------------------------------------------------- | ------------------------------- |
| `POST /api/v1/ai/chat`      | 1–30 `user`/`assistant` messages (max 12,000 chars each), optional allowlisted agent/provider | SSE stream                      |
| `POST /api/v1/ai/resume`    | `resumeText` 50–50,000 chars, optional provider                                               | `{ ok, analysis }`              |
| `POST /api/v1/ai/interview` | role, `beginner\|intermediate\|advanced`, optional provider                                   | `{ ok, questions }`             |
| `POST /api/v1/ai/recommend` | 1–20 skills, level, optional provider                                                         | `{ ok, recommendations }`       |
| `POST /api/v1/ai/assess`    | skill, optional provider                                                                      | `{ ok, assessment }`            |
| `POST /api/v1/ai/knowledge` | query (2–500 chars), topK (1–10)                                                              | `{ ok, query, count, results }` |
| `POST /api/v1/ai/verify`    | 64-character SHA-256 `certificateHash`                                                        | `{ ok, verification }`          |

Invalid payloads return `400`; rate limiting returns `429` with standard rate-limit headers; unexpected internal failures return `500` without exposing secrets. The full machine-readable OpenAPI 3.0.3 document is served from `/api/v1/docs`.

## Security and operations

- Runtime request schemas are strict and size-bounded; provider and agent values are allowlisted.
- API middleware assigns correlation IDs, returns timing/security headers, rate-limits callers, and emits redacted structured audit logs.
- Browser routes use CSP, clickjacking protection, secure cookies in production, and CSRF checks for state-changing browser requests.
- AI provider credentials remain server-only. Never send an API key or provider base URL from the browser.
- Liveness: `GET /api/health`; dependency readiness: `GET /api/health?check=readiness`.

## Architecture

`app/api` route handlers are intentionally thin. Shared request contracts live in `src/server/schemas`; AI transport and adapters live in `src/lib/ai`; domain DTOs, services, repositories, caching, middleware, and OpenAPI generation live under `src/server`. The Zustand store owns only client chat UI state; authoritative data is kept server-side.
