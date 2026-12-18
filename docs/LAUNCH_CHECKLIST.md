# SHRIBHUTI GROUP — Launch Checklist

**Status:** current — written Phase 14 (V10).
**Scope:** taking the built site from "green in CI" to "announced and reachable".
**Authority:** every claim below traces to a file in this repository. Where a step
is a human or vendor action (DNS, a console, a contract), that is stated plainly
rather than dressed as automation.

> A production deployment now exists. The public origin is supplied by `SITE_URL`
> in `.env.production`; the local standalone build remains the deterministic
> source for engineering verification. The launch-day procedure is the same
> procedure that was verified 117 times over HTTP during Phase 13, plus the
> current browser accessibility and performance gates.

---

## 0. How to use this document

| Marker | Meaning |
|---|---|
| **BLOCKER** | The site is not safe to announce until this is done. |
| **REQUIRED** | Needed for a correct, complete launch. |
| **RECOMMENDED** | Improves the launch; the site works without it. |
| **LATER** | Deliberately deferred — see §12. |

Each line states **where it comes from** so it can be re-verified rather than
trusted. Checkboxes are meant to be checked in the environment they refer to.

---

## 1. Brand, content, and voice — BLOCKER

The brand is enforced in code, so this section is mostly a sign-off rather than a task.

- [ ] **No banned vocabulary in visitor-facing copy.** Enforced by the suite
      (`src/__tests__/unit/`); words like *passionate*, *cutting-edge*,
      *revolutionize*, *synergy*, *world-class*, *disrupt* cannot ship.
- [ ] **No exclamation marks and no emoji in marketing copy.** Enforced by the same suite.
- [ ] **No legacy brand strings.** `ZALVY`, `ZLV-`, `ZAL-` must not appear in
      `src/`, in configuration, or in shipped documentation.
- [ ] **Wordmark and identity are the approved ones.** The shipped monogram and
      wordmark are the only identity assets — see `docs/SHRIBHUTI_BRAND_BIBLE.md`
      §"Identity" and the audit record in `docs/V10_PHASE7_IDENTITY_AUDIT.md`.
      Do **not** commission or add a second logo, favicon set, or wordmark variant
      at launch; if one is produced, it replaces the shipped set everywhere at once
      (§"Identity governance").
- [ ] **Founder name and role are accurate** where they appear (`src/lib/site.ts`
      records `founder` and `founded`). Confirm both with the founder before launch.
- [ ] **Contact details are live**: the three addresses in `src/lib/site.ts`
      (`hello@`, `partners@`, `talent@` at `shribhuti.com`) must receive mail, and
      the phone number must be answered. A wrong number on an institutional site is
      a credibility failure, and it is not machine-checkable.

## 2. Domain, DNS, and TLS — BLOCKER

- [ ] **The public domain resolves to the deployment and matches `SITE_URL`.**
      The canonical origin is the single `SITE_URL` assignment in
      `.env.production`, validated at build time and used by metadata, canonical
      URLs, Open Graph, JSON-LD, sitemap, robots, email, and certificates. A
      different domain requires changing that one value and redeploying — the
      site does not read its canonical origin from the request.
- [ ] **`www` and apex agree.** Pick one canonical host and redirect the other
      permanently. Set `SITE_URL` to the chosen HTTPS origin, without a path or
      trailing slash.
- [ ] **TLS is issued and valid**, with the intermediate chain served correctly.
      This is not optional — the enforcing CSP contains
      `upgrade-insecure-requests` (`src/proxy.ts`), so a browser loading the site
      over plain HTTP upgrades its own subresource requests to HTTPS and the page
      loads broken. **HTTPS is a functional requirement, not a nicety.**
- [ ] **HSTS is sent.** `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
      is set in production (`src/proxy.ts`) and
      `max-age=63072000; …; preload` in `next.config.ts`. Verify the edge is not
      stripping it, and only request preload once the apex and all subdomains are
      permanently HTTPS.
- [ ] **The edge forwards `X-Forwarded-For`.** Rate limiting keys on the first
      `X-Forwarded-For` value (`src/proxy.ts`). If the edge does not set it, every
      visitor shares one bucket and the API rate limit (100 req/min) trips for
      everyone at once. Verify with two different client networks.
- [ ] **The edge does not strip cookies.** The CSRF double-submit cookie is
      `SameSite=Strict`; a proxy that rewrites or drops it turns every POST into a
      403 "Invalid CSRF token" — including the contact form.

## 3. Environment and secrets — BLOCKER

The runtime contract lives in `src/lib/env.ts`; `.env.example` is the template.
**`.env` is git-ignored and must never be committed.**

| Variable | Required | Consequence if missing |
|---|---|---|
| `SITE_URL` | yes | Build fails; there is no production-domain fallback. Set the public HTTPS origin in `.env.production` |
| `SESSION_SECRET` | yes | App warns in production; sessions become forgeable. Generate: `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"` |
| `DATABASE_URL` | yes | Leads are not persisted (the API stores a lead only when a database is configured) |
| `POSTGRES_PASSWORD` | yes | The Compose stack refuses to start without it; the default is for local development only |
| `RESEND_API_KEY` | yes | The contact form accepts submissions but **sends no notification** — leads arrive with nobody alerted |
| `EMAIL_FROM` | recommended | Defaults to `noreply@shribhuti.com`; set a real sending domain |
| `EMAIL_REPLY_TO` | recommended | Defaults to `hello@shribhuti.com`; set a monitored address |
| `AI_DEFAULT_PROVIDER` | recommended | AI career tools fail; the marketing site is unaffected |
| `AI_DEFAULT_MODEL` | recommended | The AI adapter falls back to a provider default |
| `GOOGLE_GENAI_API_KEY` | if Gemini | Gemini requests fail |
| `GEMINI_API_KEY` | if Gemini | Accepted alias for `GOOGLE_GENAI_API_KEY` |
| `OLLAMA_BASE_URL` | if Ollama | The Ollama adapter cannot reach its host |
| `OLLAMA_API_KEY` | if Ollama | Ollama requests fail on a protected instance |
| `OLLAMA_MODEL` | if Ollama | The adapter falls back to a default model |
| `UPSTASH_REDIS_REST_URL` | recommended | Rate limiting and cache fall back to in-process — correct for one instance, wrong for several |
| `UPSTASH_REDIS_REST_TOKEN` | recommended | Same as above |
| `ENABLE_RATE_LIMITING` | optional | Defaults to `true`; do not disable in production |

- [ ] **Secrets live in the platform's secret store**, not in the image, not in the
      repository, not in a shell history.
- [ ] **A staging environment exists** with its own database and its own
      `SESSION_SECRET` — a shared secret between staging and production lets a
      staging cookie authenticate against production.
- [ ] **The AI provider key is server-only.** Never `NEXT_PUBLIC_*`; the browser
      must never receive it (`README.md` §Security).

## 4. Database — BLOCKER

- [ ] **PostgreSQL 15+ is provisioned** and reachable from the deployment.
- [ ] **The schema is applied.** The Prisma schema in `prisma/schema.prisma` is the
      source of truth; apply it with `npx prisma db push` (or a migration pipeline)
      before the first request. The `db/migrations/*.sql` files are the bootstrap
      scripts used by the Docker Compose stack on first volume creation.
- [ ] **The database, user, and password are named for the group.** The Compose
      stack provisions `shribhuti` / `shribhuti` / `shribhuti_dev_password`
      (Phase 14 replaced the pre-rebrand names). **Override the password in
      production** — the default exists for local development only.
- [ ] **The `leads` table is writable** — submit one real lead through the contact
      form and confirm the row appears.
- [ ] **The `analytics_events` table is writable** — confirm a pageview row after
      the first real visit (§8).
- [ ] **Backups are scheduled** and a restore has been tested at least once.

## 5. Build and serve — BLOCKER

- [ ] **The four gates are green on the commit being deployed.**

  ```bash
  npm ci
  npm run typecheck && npm run lint && npm test && npm run build
  ```

  The same four run in CI (`.github/workflows/ci.yml`), so a green CI run on the
  deployed commit is the equivalent proof.

- [ ] **The container image builds**: `docker compose build` (multi-stage
      `Dockerfile`, non-root `nextjs` user, health check against `/api/health`).
- [ ] **`public/` is served.** The standalone output does **not** include `public/`
      — Next does not copy it. A deployment that copies only `.next/static` serves
      a site with a broken theme resolver (`/scripts/theme-init.js`) and missing
      icons. The `Dockerfile` copies both (`public` and `.next/static`); a
      hand-rolled deployment must do the same. This was found by the Phase 13
      browser sweep — see `docs/V10_PHASE13_QA_SWEEP.md` §3.
- [ ] **The server starts**: `PORT=3000 node .next/standalone/server.js`.
      `npm run start` does not work with `output: "standalone"`.
- [ ] **`/api/health` returns 200**, and `/api/health?check=readiness` confirms
      dependency reachability (the container health check uses the first).

## 6. Security — BLOCKER

Implemented in the repository: per-request CSP nonces, CSRF double-submit tokens on
mutating requests, API rate limiting, clickjacking and MIME protections, a strict
Permissions-Policy, no production source maps, `poweredByHeader: false`.

- [ ] **The enforcing CSP is present and permits the site to work.** `script-src`
      is nonce-based; a nonce that is stripped by a caching layer breaks hydration.
      Verify the response carries `Content-Security-Policy` with a `nonce-` value
      and that the page hydrates (the mega menu and mobile drawer must open).
- [ ] **The report-only CSP is separate and valid.** It carries
      `report-uri /api/csp-report` and omits `upgrade-insecure-requests` (Phase 13
      fix). Confirm `/api/csp-report` accepts reports.
- [ ] **Admin access is protected.** `/admin` requires authentication; `/login` is
      `noindex`. Set a strong admin password and confirm the default/seed credential
      is not in use.
- [ ] **No secrets in the repository.** `.env` is git-ignored; confirm it is not
      tracked (`git ls-files .env` must be empty) and that no real key was pasted
      into a doc or a test fixture.
- [ ] **`npm audit --audit-level=high` is reviewed.** Run it; the command exists
      (`npm run audit`). Record the result — zero high findings or a written
      exception per finding.

### A known limit, stated rather than hidden

All API paths share **one rate-limit bucket per client IP** — 100 requests per
minute (`src/proxy.ts`). That bucket includes the telemetry endpoints
(`/api/analytics`, `/api/vitals`), which are sent fire-and-forget, so a `429`
loses the measurement silently rather than showing an error.

In practice this is generous for one visitor. It matters in two situations:

- **Many visitors behind one IP** (a corporate NAT, a campus, a conference
  network). Their requests pool into one bucket.
- **A burst of traffic** — a launch announcement, a press link, a load test.

Neither breaks the marketing site: the pages are statically rendered and the
rate limit applies to API paths only. But it can **lose measurement data** under
load, and it can reject AI-tool requests. If launch-day traffic is expected to
burst, watch the `RateLimit-Limit` headers and the `/api/analytics` row count
during the first hour (§13.4). The fix, if it is needed, is a separate bucket
for telemetry or a per-route limit — a code change, not a configuration one.

## 7. SEO — REQUIRED

- [ ] **`https://<host>/sitemap.xml` lists the 13 public routes** and
      `https://<host>/robots.txt` points to it (`src/app/sitemap.ts`,
      `src/app/robots.ts`).
- [ ] **Every page has its own canonical** — asserted by `seo.test.ts`; re-check
      against the live origin after DNS is live, since canonicals are absolute.
- [ ] **Exactly one `<h1>` per page** and a brand-suffixed title
      (`— SHRIBHUTI GROUP`); verified in the Phase 13 HTTP sweep.
- [ ] **Legacy URLs redirect permanently** (13 route groups → the new IA;
      `next.config.ts` §redirects). Next emits **308** for these, with a relative
      `Location` — that is expected and resolves correctly.
- [ ] **The sitemap is submitted to Google Search Console and Bing Webmaster
      Tools**, and the domain is verified. *Vendor action — cannot be automated
      from this repository.*
- [ ] **Social previews render**: Open Graph and Twitter cards resolve
      (`/og/shribhuti-og.png`). Check with the Facebook Sharing Debugger and the
      LinkedIn Post Inspector. *Vendor action.*
- [ ] **Structured data is valid** — Organization, WebSite, BreadcrumbList, and
      FAQPage on the seven routes that have a visible FAQ. Validate in Google's
      Rich Results Test. *Vendor action.*
- [ ] **A `robots.txt` `host` directive points at the live host** if the live host
      differs from `shribhuti.com`.

## 8. Analytics and measurement — REQUIRED

The measurement pipe is **first-party and cookieless**: `web-vitals` reports to
`/api/vitals` and `/api/analytics`, rows land in `analytics_events`, and the
analytics rows carry **no PII** — no cookies, no IP addresses, no user agents, and
paths are sanitized before insert. That is why no consent banner is required.

- [ ] **The analytics route is reachable** and a pageview row appears in
      `analytics_events` after a real visit.
- [ ] **The `ANALYTICS_FALLBACK` log line is absent** in production logs — it
      means the database write failed. (The same line is *expected* on a machine
      with no local Postgres.)
- [ ] **The lead notification path is verified end to end** — submit the contact
      form and confirm the email arrives. A stored lead with no notification is a
      silently broken funnel (§3).
- [ ] **The AI provider is configured** if the career tools are part of the launch.

## 9. Accessibility and quality — REQUIRED

- [ ] **The Phase 13 browser sweep passes against the live origin** — console
      clean, axe (WCAG 2.0–2.2 AA) clean in both themes, reduced-motion parity,
      keyboard tab order intact. The sweep script is described in
      `docs/V10_PHASE13_QA_SWEEP.md`; re-point it at the deployed URL and run it
      as the launch-day smoke test (§9.1).
- [ ] **A keyboard-only pass on the real domain**: open the mega menu, open the
      mobile drawer, submit the contact form, use the theme toggle.
- [ ] **A reduced-motion pass**: with the OS setting on, no content is hidden and
      no animation runs.
- [ ] **Lighthouse CI is green** against the live origin — all 20 assertions
      assert at `error` level (`lighthouserc.json`, `.github/workflows/lighthouse.yml`).

## 10. Legal and business — REQUIRED

The legal pages are real documents, not placeholders (`/legal/privacy`,
`/legal/terms`, `/legal/dpa`), but they were written from the product record — not
by a lawyer.

- [ ] **A qualified lawyer has reviewed** the privacy policy, terms, and DPA, and
      the legal entity name, registered address, jurisdiction, and data-controller
      identity in them match the real company. *Human action — the single largest
      legal risk in this launch.*
- [ ] **The registered entity matches `site.legalName`** ("Shribhuti Group") in
      every place the name appears.
- [ ] **The privacy policy is accurate about what is actually collected** —
      particularly: no PII in analytics rows, cookies limited to the CSRF and
      theme cookies, and the AI provider's data handling (an external provider is
      in the loop when the AI tools are used).
- [ ] **A contact route exists for privacy requests** and someone owns it.

## 11. Proof and trust surfaces — LATER (by design)

The site's trust system is **data-gated and ships empty**. `CASE_STUDIES`,
`TESTIMONIALS`, and `PARTNER_LOGOS` in `src/data/proof.ts` are empty arrays; the
components return `null` when they are; the suite fails if a proof entry is
structurally incomplete, and a hard tripwire guards the testimonial array.

- [ ] **Do not fill these arrays to "complete" the site.** A fabricated case study
      or testimonial is a worse launch than an absent one. Entries ship only when
      there is written permission and a measured outcome — procedure in
      `docs/PROOF_COLLECTION_SYSTEM.md`.
- [ ] **If real proof arrives after launch**, follow that procedure, re-run the
      four gates, and deploy — the components then render automatically.

## 12. Deliberately deferred — do not launch these by accident

These were explicitly scoped out by the founder during the V10 build. They are
**not** launch blockers and must not be quietly added at launch time.

| Item | Decision | Where |
|---|---|---|
| Careers routes and a `Jobs` nav label | Deferred until real internship routes exist | audit §6.1/§6.2, `docs/V10_PHASE9_CAREERS_DEFERRAL.md` |
| A `Solutions` nav label and outcomes index | Deferred; the shipped nav stands | audit §6.1 |
| A newsletter / secondary conversion path | Declined — stage-aware CTAs only | audit §6.3, `docs/V10_PHASE6_FUNNELS.md` |
| A second locale, `hreflang`, locale routing | English-first accepted for v1 | `docs/V10_PHASE12_GLOBAL.md` |
| Visual-regression snapshots | Stale since Phase 2; not a gate | `docs/SHRIBHUTI_TECH_STACK.md` §4 |

---

## 13. Launch-day procedure

Run in order. Do not skip §13.2 — it is the difference between a launch and a
launch-day incident.

### 13.1 Deploy

```bash
# 1 — the gates, on the exact commit being deployed
npm ci
npm run typecheck && npm run lint && npm test && npm run build

# 2 — apply the schema to the production database
npx prisma db push

# 3 — build and start the image (or run the standalone server directly)
docker compose build
docker compose up -d

# 4 — confirm the process is alive
curl -fsS https://<host>/api/health
```

### 13.2 Smoke test — run before announcing

The Phase 13 sweep is the launch gate. It is not automated here because the
deployed origin and the test credentials are environment-specific, but the checks
it performs are fixed:

| Check | Expected |
|---|---|
| 16 sitemap URLs | `200`, own canonical, brand-suffixed title, parseable JSON-LD, exactly one `h1`, OG image |
| 13 legacy route groups + trailing slash | Permanent redirect (308) to the right destination |
| Unknown path | `404` |
| `/login` | `noindex` |
| `/admin` | Redirects to authentication |
| `/robots.txt`, `/sitemap.xml` | `200`, valid |
| Console on 11 routes | No errors, no warnings |
| axe on 6 routes, both themes | Zero violations (WCAG 2.0–2.2 AA) |
| Reduced motion | Content visible, no animation |
| Keyboard | Tab order intact, focus visible |
| Contact form | Submits, lead stored, notification email arrives |

### 13.3 Announce

- [ ] Smoke test green.
- [ ] DNS live, TLS valid, `https://` loads clean.
- [ ] Contact form tested by hand, on the live domain.
- [ ] Sitemap submitted (§7).
- [ ] Social previews verified (§7).

### 13.4 After announcing

| Window | Action |
|---|---|
| First hour | Watch server logs and the CSP report endpoint. Watch for `ANALYTICS_FALLBACK`. |
| First day | Confirm `analytics_events` and `leads` are receiving rows. Confirm no 5xx. |
| First week | Run Lighthouse CI against the live origin. Check Search Console for crawl and index issues. |
| First month | Review the lead funnel end to end — every lead answered within one business day. |

---

## 14. Rollback

- [ ] **The previous image is tagged and retained.** A rollback is a redeploy of
      the previous tag, not a rebuild.
- [ ] **Database changes are reversible or additive.** If a deploy changes the
      schema, take a backup before `prisma db push` and know how to roll the
      schema back before the application does.
- [ ] **A rollback has been rehearsed** in staging — not just written down.
- [ ] **Redirects are never rolled back.** The 13 legacy route groups point at the
      new information architecture; removing them strands live links. If a
      destination is wrong, change the destination, not the redirect.

---

## 15. Open items at the end of Phase 14

Honest list of what the launch still needs that this repository cannot provide:

1. **A deployed origin.** No URL was supplied; the canonical host is assumed to be
   `shribhuti.com` from `src/lib/site.ts`. If the real domain differs, that
   constant and the SEO metadata must be rebuilt.
2. **Legal review.** The three legal documents are written from the product
   record, not by a lawyer.
3. **Live provider accounts** — Postgres, Resend, an AI provider, optionally
   Upstash Redis, plus DNS and TLS at the edge.
4. **A founder-supplied identity sign-off** on the wordmark, the monogram, the
   founder name, and the contact details — the shipped identity is the only one
   that exists, and this repository cannot approve it.
5. **A real lead-flow test** — the contact form has been exercised in
   development, not against a live mail provider.

Everything else in this document is either implemented in the repository and
verified by a gate, or a task with a named owner and a named command.

---

*Related: `docs/INDEX.md` (documentation index) · `docs/V10_ROADMAP.md` (final
roadmap) · `docs/SHRIBHUTI_TECH_STACK.md` (stack) · `docs/V10_PHASE13_QA_SWEEP.md`
(the sweep this checklist depends on).*
