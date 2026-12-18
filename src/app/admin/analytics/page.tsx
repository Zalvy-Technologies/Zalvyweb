import Link from "next/link";

import { prisma } from "@/lib/prisma";

/**
 * SITE ANALYTICS — the read half of the measurement pipe.
 *
 * The only admin surface that queries live data: `analytics_events` written
 * by `/api/analytics` and `/api/vitals` (see `src/lib/analytics.ts`). This
 * is where the experimentation framework (GROWTH_PLAYBOOK §3) reads its
 * numbers — pick a window, compare paths, check the named-event funnel.
 *
 * Server component, no client JS: counts are aggregates, not a dashboard
 * toy. Every query is windowed by `?days=` so a 14-day experiment reads the
 * 14-day slice. Storage failures degrade to an explicit empty state — the
 * page never fabricates demo numbers.
 */

const WINDOWS = [
  { days: 7, label: "7 days" },
  { days: 30, label: "30 days" },
  { days: 90, label: "90 days" },
] as const;

interface AnalyticsPageProps {
  searchParams: Promise<{ days?: string }>;
}

function parseDays(raw: string | undefined): number {
  const days = Number(raw);
  return WINDOWS.some((window) => window.days === days) ? days : 30;
}

/**
 * Start of the selected window. Lives outside the component: the React
 * purity rule treats `Date.now()` as impure during render, and this page
 * legitimately needs "now" at request time (server component, per request).
 */
function windowStart(days: number): Date {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

function formatCount(count: number): string {
  return new Intl.NumberFormat("en-US").format(count);
}

export default async function AdminAnalyticsPage({ searchParams }: AnalyticsPageProps) {
  const days = parseDays((await searchParams).days);
  const since = windowStart(days);

  let stats: {
    byType: { type: string; count: number }[];
    topPaths: { path: string; count: number }[];
    events: { name: string; count: number }[];
    vitals: { name: string; count: number; avg: number | null }[];
    recent: { id: string; type: string; path: string; name: string | null; createdAt: Date }[];
    failure: string | null;
  } | null = null;

  try {
    const [byType, topPaths, events, vitals, recent] = await Promise.all([
      prisma.analyticsEvent.groupBy({
        by: ["type"],
        where: { createdAt: { gte: since } },
        _count: { _all: true },
      }),
      prisma.analyticsEvent.groupBy({
        by: ["path"],
        where: { createdAt: { gte: since }, type: "pageview" },
        _count: { _all: true },
      }),
      prisma.analyticsEvent.groupBy({
        by: ["name"],
        where: { createdAt: { gte: since }, type: "event" },
        _count: { _all: true },
      }),
      prisma.analyticsEvent.groupBy({
        by: ["name"],
        where: { createdAt: { gte: since }, type: "web_vital" },
        _count: { _all: true },
        _avg: { value: true },
      }),
      prisma.analyticsEvent.findMany({
        where: { createdAt: { gte: since } },
        orderBy: { createdAt: "desc" },
        take: 15,
        select: { id: true, type: true, path: true, name: true, createdAt: true },
      }),
    ]);

    stats = {
      byType: byType
        .map((row) => ({ type: row.type, count: row._count._all }))
        .sort((a, b) => b.count - a.count),
      topPaths: topPaths
        .map((row) => ({ path: row.path, count: row._count._all }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 20),
      events: events
        .map((row) => ({ name: row.name ?? "(unnamed)", count: row._count._all }))
        .sort((a, b) => b.count - a.count),
      vitals: vitals
        .map((row) => ({ name: row.name ?? "unknown", count: row._count._all, avg: row._avg.value }))
        .sort((a, b) => b.count - a.count),
      recent: recent.map((row) => ({
        id: row.id,
        type: row.type,
        path: row.path,
        name: row.name,
        createdAt: row.createdAt,
      })),
      failure: null,
    };
  } catch {
    stats = null;
  }

  const countFor = (type: string): number =>
    stats?.byType.find((row) => row.type === type)?.count ?? 0;

  return (
    <div className="flex max-w-5xl flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-foreground text-2xl font-bold tracking-tight">Site Analytics</h1>
          <p className="text-foreground-muted mt-1 text-xs">
            First-party, cookieless measurement — pageviews, named events, and Web Vitals from the
            last {days} days. No IPs, no cookies, no identifiers stored.
          </p>
        </div>
        <nav aria-label="Time window" className="flex gap-1.5">
          {WINDOWS.map((window) => (
            <Link
              key={window.days}
              href={`/admin/analytics?days=${String(window.days)}`}
              className={
                window.days === days
                  ? "bg-accent text-on-accent rounded-lg px-3 py-1.5 text-xs font-semibold"
                  : "border-border text-foreground-muted hover:text-foreground rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
              }
            >
              {window.label}
            </Link>
          ))}
        </nav>
      </div>

      {stats === null ? (
        <div className="border-border rounded-2xl border border-dashed p-8">
          <h2 className="text-foreground text-sm font-semibold">Analytics storage unreachable</h2>
          <p className="text-foreground-muted mt-2 max-w-xl text-xs leading-relaxed">
            The <code className="font-mono">analytics_events</code> table could not be read. Start
            PostgreSQL and apply the schema with <code className="font-mono">npx prisma db push</code>{" "}
            — events are never fabricated, and any written while storage was down are preserved in
            the server log as <code className="font-mono">[ANALYTICS_FALLBACK]</code> lines.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: "Pageviews", value: countFor("pageview") },
              { label: "Named events", value: countFor("event") },
              { label: "Web Vitals samples", value: countFor("web_vital") },
            ].map((card) => (
              <div key={card.label} className="border-border bg-surface rounded-2xl border p-5">
                <p className="text-foreground-subtle t-overline">{card.label}</p>
                <p className="text-foreground mt-2 text-3xl font-semibold tracking-tight">
                  {formatCount(card.value)}
                </p>
              </div>
            ))}
          </div>

          <section className="border-border bg-surface rounded-2xl border">
            <h2 className="text-foreground border-border border-b px-5 py-4 text-sm font-semibold">
              Top paths — pageviews
            </h2>
            {stats.topPaths.length === 0 ? (
              <p className="text-foreground-subtle px-5 py-6 text-xs">
                No pageviews recorded in this window.
              </p>
            ) : (
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-foreground-subtle border-border border-b text-left">
                    <th className="px-5 py-2.5 font-medium">Path</th>
                    <th className="px-5 py-2.5 text-right font-medium">Pageviews</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.topPaths.map((row) => (
                    <tr key={row.path} className="border-border/50 border-b last:border-0">
                      <td className="text-foreground px-5 py-2.5 font-mono">{row.path}</td>
                      <td className="text-foreground-muted px-5 py-2.5 text-right font-mono">
                        {formatCount(row.count)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <section className="border-border bg-surface rounded-2xl border">
              <h2 className="text-foreground border-border border-b px-5 py-4 text-sm font-semibold">
                Named events
              </h2>
              {stats.events.length === 0 ? (
                <p className="text-foreground-subtle px-5 py-6 text-xs">No events in this window.</p>
              ) : (
                <ul className="divide-border divide-y">
                  {stats.events.map((row) => (
                    <li key={row.name} className="flex items-center justify-between px-5 py-2.5">
                      <span className="text-foreground font-mono text-xs">{row.name}</span>
                      <span className="text-foreground-muted font-mono text-xs">
                        {formatCount(row.count)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="border-border bg-surface rounded-2xl border">
              <h2 className="text-foreground border-border border-b px-5 py-4 text-sm font-semibold">
                Core Web Vitals
              </h2>
              {stats.vitals.length === 0 ? (
                <p className="text-foreground-subtle px-5 py-6 text-xs">No vitals in this window.</p>
              ) : (
                <ul className="divide-border divide-y">
                  {stats.vitals.map((row) => (
                    <li key={row.name} className="flex items-center justify-between px-5 py-2.5">
                      <span className="text-foreground font-mono text-xs">{row.name}</span>
                      <span className="text-foreground-muted font-mono text-xs">
                        avg {row.avg === null ? "—" : row.name === "CLS" ? (row.avg / 1000).toFixed(3) : Math.round(row.avg)}
                        {" · "}
                        n={formatCount(row.count)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          <section className="border-border bg-surface rounded-2xl border">
            <h2 className="text-foreground border-border border-b px-5 py-4 text-sm font-semibold">
              Recent ingestion
            </h2>
            {stats.recent.length === 0 ? (
              <p className="text-foreground-subtle px-5 py-6 text-xs">
                Nothing recorded yet — pageviews appear here as soon as the reporter runs.
              </p>
            ) : (
              <ul className="divide-border divide-y">
                {stats.recent.map((row) => (
                  <li key={row.id} className="flex items-center gap-4 px-5 py-2.5 text-xs">
                    <span className="text-foreground-subtle w-16 shrink-0 font-mono">
                      {row.createdAt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                    <span className="text-accent w-16 shrink-0 font-mono">{row.type}</span>
                    <span className="text-foreground truncate font-mono">{row.path}</span>
                    {row.name ? (
                      <span className="text-foreground-muted ml-auto shrink-0 font-mono">
                        {row.name}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <p className="text-foreground-subtle text-[0.75rem] leading-relaxed">
            Source: <code className="font-mono">analytics_events</code> · writer:{" "}
            <code className="font-mono">src/lib/analytics.ts</code> · experiment readout:{" "}
            <code className="font-mono">docs/GROWTH_PLAYBOOK_2026.md §3</code>
          </p>
        </>
      )}
    </div>
  );
}
