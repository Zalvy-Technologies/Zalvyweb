# SHRIBHUTI GROUP — Operating System

**Document:** Complete company operating system, Sections 1–13 + appendices
**Version:** 1.0 · **Status:** Approved for execution
**Stage:** Bootstrapped startup · **Horizon:** Day 1 → 100+ employees
**Founder:** Manikanta Suryasai Sunkara · **Base:** India

**Relationship to other documents:**

| Document | Role |
|---|---|
| `SHRIBHUTI_BRAND_STRATEGY.md` | What the company is — positioning, spine, category |
| `SHRIBHUTI_BRAND_BIBLE.md` | How the company looks and sounds — identity system |
| `GROWTH_PLAYBOOK_2026.md` | How the company grows — cadence, paid, experiments |
| **This document** | How the company runs — metrics, rituals, org, decisions, systems |
| `REDESIGN_AUDIT_2026.md` | What has shipped and what is gated — the verification record |

---

## Naming decision (read first)

The brief for this document names division 2 **Shribhuti Academy**. Every shipped
surface — routes, navigation, sitemap, structured data, copy — uses **Shribhuti
Education**. This manual operates under the shipped name.

**Decision required from the founder:** keep *Education* (recommended: it is live,
indexed, and matches the "Talent" spine word) or rename to *Academy* (requires route,
nav, schema, and sitemap changes in one release). Record the outcome in
`docs/SHRIBHUTI_BRAND_STRATEGY.md` §10. Do not run both names.

---

## Operating principles

These eight principles govern every section that follows. When a rule below conflicts
with a section, the principle wins.

1. **One source of truth.** Every fact has exactly one home. Brand facts live in
   `src/lib/site.ts`. Proof lives in `src/data/proof.ts`. FAQ lives in
   `src/data/faq.ts`. Company facts live in this document. Anything that exists in two
   places will eventually contradict itself.
2. **Written before verbal.** Proposals are memos. Decisions are logged. Meetings
   consume documents; they do not produce them.
3. **One metric that matters per stage.** Everything else is context.
4. **Hire against a trigger, never against a feeling.** The triggers are in §4.
5. **Reversible fast, irreversible slow.** Two-way doors get decided in a day. One-way
   doors get a memo, a cooling period, and a second reader.
6. **Evidence gates ambition.** The same discipline that gated `/solutions` and the
   proof components gates new divisions, new markets, and new headcount.
7. **Automate only what is stable.** A process runs manually for three clean cycles
   before any automation touches it (§12).
8. **The empty state is designed.** No metric, no dashboard, and no claim ships filled
   with placeholder data. This applies to dashboards exactly as it applies to the
   website's proof section.

---

# SECTION 1 — Founder Dashboard

The founder's scarcest resource is not money. It is unbroken blocks of thinking time.
Every dashboard below is designed to be consumed in a fixed, short slot so the rest of
the day stays intact.

## 1.1 The metric hierarchy

```
Daily    →  3 numbers, 5 minutes, never changes shape
Weekly   →  1 page, 8 numbers, one scorecard
Monthly  →  P&L + division health, 1 meeting
Quarterly→  Strategy vs plan, OKR grading, 1 offsite
Yearly   →  Capital plan, org design, market thesis
```

## 1.2 Daily (5 minutes, before 10:00)

| # | Metric | Source | Why daily |
|---|---|---|---|
| 1 | **Cash position** | Bank balance | Bootstrapped survival signal. One number. |
| 2 | **Runway (months)** | Cash ÷ weekly net burn | The only number that forces a decision when it moves |
| 3 | **Blockers** | Founder's own list | Anything red for 2+ days escalates to today |

**Not tracked daily:** site traffic, social followers, email open rates, competitor
news. These are weekly or monthly at best, and daily tracking of them is anxiety, not
management.

**Rule:** if daily review takes more than 10 minutes, the dashboard has grown and must
be cut back to three numbers.

## 1.3 Weekly (one page, 8 numbers, same slot every week)

| Metric | Definition | Cadence note |
|---|---|---|
| Qualified pipeline (₹) | Value of opportunities at Qualified stage or beyond (§8.3) | Movement vs last week |
| Pipeline coverage | Qualified pipeline ÷ next-quarter target | Target ≥3× |
| Revenue booked (₹) | Signed contracts in the week | Cumulative vs plan |
| Delivery load | Active client projects ÷ delivery capacity | >85% = capacity is the constraint |
| Education funnel | Applications → qualified → enrolled (§7.2) | Conversion, not raw volume |
| Cash collected vs invoiced | Collected ÷ invoiced, rolling 30 days | DSO pressure signal |
| Open commitments | Count of promises made to clients, candidates, partners | Aging >14 days is red |
| Founder time split | Actual hours by category (§1.4) | Self-reported, honest |

**Weekly output:** a 10-line written note — what moved, what is stuck, what gets killed
next week. This note is the input to the monthly review; the monthly review never
starts from a blank page.

## 1.4 Founder time budget (the real dashboard)

The founder's calendar is the company's true strategy document. Track it weekly
against this target split:

| Category | Target | Contains |
|---|---|---|
| Customers & delivery | 35% | Client calls, program reviews, on-site where relevant |
| Product & standard | 25% | The engineering standard, the review bar, architecture calls |
| People & hiring | 20% | Interviews, 1:1s, offer decisions, onboarding |
| Capital & partnerships | 15% | Investors, banks, alliances, government/institutional |
| Internal operations | 5% | Finance approvals, admin, systems |

**Trigger:** if internal operations exceeds 10% for three consecutive weeks, that is
the signal to hire the first operations person (§4.2) — not a signal to work weekends.

## 1.5 Monthly (the MBR — one meeting, 90 minutes)

Inputs, due 48 hours before the meeting, written:

1. P&L actual vs plan, with variance explanations for anything >10%
2. Division one-pagers: Technology, Education, Labs, Ventures — each 5 lines
3. The weekly notes from the past 4 weeks, already read
4. One decision item requiring the founder's call

Agenda: 20 min numbers · 30 min division health · 20 min customers · 20 min decisions.
No presentations. The document is the meeting.

## 1.6 Quarterly (the QBR — half day, offsite or blocked room)

| Block | Content | Output |
|---|---|---|
| 1 | Grade last quarter's OKRs — 0.0–1.0 per key result, honestly | Score + retrospective |
| 2 | Strategy check: what changed in the market, what changed in us | Thesis update, written |
| 3 | Next quarter OKRs — three per division, maximum | Committed set |
| 4 | Hiring plan vs triggers (§4.5) | Approved headcount, or explicit no |
| 5 | Kill list: what stops this quarter | Named, dated, communicated |
| 6 | Capital: runway, burn, next raise decision point | One-line status |

**Rule:** three key results per division, maximum. A quarter with nine key results has
no priorities.

## 1.7 Yearly (annual planning, two days)

Outputs, all written:

- **Three-year thesis:** where the group is in three years, in one page
- **Next-year plan:** revenue target, division targets, headcount ceiling, spend ceiling
- **Capital plan:** runway target, raise-or-bootstrap decision, buffer rule
- **Org design for the next stage** (§4) — who leads what at the target headcount
- **Market sequence** for expansion (§13) with the evidence gates that unlock each phase

## 1.8 What the founder never tracks

| Vanity metric | Why not |
|---|---|
| Website visitors without a conversion event | Traffic without intent is cost, not signal |
| Social follower counts | Correlates with nothing that pays |
| "Brand awareness" without a survey | Unfalsifiable, therefore not a metric |
| Competitor funding rounds | Their capital is not your constraint |
| Hours worked | Output per block, not hours, is the measure |
| Number of ideas in the backlog | Count of validated ideas only (§11.2) |

---

# SECTION 2 — Company KPIs

Every metric has four attributes or it does not enter a dashboard: **name, formula,
owner, cadence.** Thresholds are set at baseline after four weeks of collection — they
are not guessed in advance.

## 2.1 Group-level KPIs

| KPI | Formula | Owner | Cadence |
|---|---|---|---|
| Runway | Cash ÷ weekly net burn | Founder | Weekly |
| Net burn | Cash out − cash in, per week | Founder | Weekly |
| Revenue (booked) | Signed contract value in period | Founder | Weekly |
| Revenue (recognized) | Per accounting basis, monthly | Finance | Monthly |
| Gross margin by division | (Revenue − direct cost) ÷ revenue | Division lead | Monthly |
| Pipeline coverage | Qualified pipeline ÷ quarterly target | Sales | Weekly |
| Cash conversion | Days from invoice to cash (DSO) | Finance | Monthly |
| Delivery utilization | Billable/assigned hours ÷ capacity | Technology | Weekly |
| Founder time split | Hours by category (§1.4) | Founder | Weekly |

## 2.2 Technology division KPIs

| KPI | Formula | Why it matters |
|---|---|---|
| Delivery cycle time | Start → production release, median days | The house claim is "we ship to production first" — measure it |
| On-time delivery | Projects shipped by committed date ÷ total | Trust signal for enterprise buyers |
| Defect escape rate | Production bugs ÷ releases | Quality bar, not velocity theatre |
| Review coverage | PRs reviewed by a second person ÷ total | The standard made visible |
| Test gate pass rate | Builds passing typecheck+lint+test+build ÷ total | The four gates that already exist in this repo |
| Client CSAT | Post-delivery score, 1–5, with comment | Leading indicator of renewal |
| Utilization | Assigned hours ÷ capacity hours | Above 85% = hire or decline work |
| Documentation completeness | Runbooks current ÷ systems in production | Institutional memory, not bureaucracy |

**Anti-metrics for this division:** story points, commits per person, lines of code.
They measure motion, not outcome, and they corrupt behaviour the moment they are
published.

## 2.3 Education division KPIs

| KPI | Formula | Stage |
|---|---|---|
| Application volume | Applications received | Top of funnel |
| Qualified rate | Qualified ÷ applications | Screening (§7.2) |
| Enrollment rate | Enrolled ÷ qualified | Offer → join |
| Completion rate | Completed ÷ enrolled | Progress (§7.5) |
| Mentor ratio | Mentees ÷ active mentors | Capacity guardrail — keep ≤8:1 |
| Project ship rate | Projects delivered ÷ projects assigned | The core promise: learning ends in shipped work |
| Evaluation pass rate | First-pass evaluations ÷ submissions | Signal of screening quality |
| Credential verification uses | `/verify` lookups | Proof the credential has value |
| Placement/next-step rate | Documented next step within 90 days of completion | Outcome, not attendance |

**Rule:** completion rate and ship rate are never published as marketing numbers
unless the source data is permissioned into `src/data/proof.ts` with the four required
fields (§11.5 of the Brand Bible).

## 2.4 Marketing KPIs

| KPI | Formula | Cadence |
|---|---|---|
| Qualified leads sourced | Leads reaching Qualified stage attributed to marketing | Monthly |
| Cost per qualified lead | Marketing spend ÷ qualified leads | Monthly |
| Content output | Published pieces vs cadence plan | Weekly |
| Search impressions | Search Console, branded vs non-branded | Monthly |
| Non-branded share | Non-branded impressions ÷ total impressions | Quarterly — the real SEO signal |
| Share of voice | Mentions in target contexts ÷ category mentions | Quarterly, sampled |
| Experiment velocity | Tests shipped per month with a decision recorded | Monthly |
| Assisted pipeline | Pipeline where marketing touched ≥1 touch before qualified | Monthly |

**Attribution honesty:** multi-touch attribution is a guess at this stage. Report
first-touch and self-reported source side by side, and label both as estimates.

## 2.5 Sales KPIs

| KPI | Formula |
|---|---|
| Win rate | Won ÷ (Won + Lost), by stage entered |
| Sales cycle | Days from Qualified to signature, median |
| Average contract value (ACV) | Total won ÷ number of won, per division |
| Pipeline coverage | Qualified pipeline ÷ target — hold ≥3× |
| Stage conversion | Conversion between each pair of stages (§8.3) |
| Proposal acceptance | Proposals accepted ÷ proposals sent |
| Slippage | Deals with close date pushed ≥1 time |
| Loss reasons | Coded, required field on every Lost deal |

**Rule:** loss reasons are mandatory and coded (price, timing, capability, incumbent,
no decision, went dark). An uncoded loss teaches nothing and gets recycled into the
same mistake.

## 2.6 Finance KPIs

| KPI | Formula | Threshold logic |
|---|---|---|
| Runway | Cash ÷ weekly net burn | Green ≥12mo · Amber 6–11 · **Red <6: freeze hiring** |
| Gross margin | (Revenue − direct cost) ÷ revenue, per division | Trend matters more than level at this stage |
| Net margin | After all costs | Track monthly; positivity is a milestone, not a requirement |
| DSO | Average days invoice → cash | Set target after first 8 weeks of data |
| OpEx ratio | Operating expenses ÷ revenue | Rising ratio ahead of revenue = warning |
| Bad debt / overdue | Overdue receivables ÷ total receivables | >15% triggers collections escalation |
| Founder draw vs reinvestment | Personal draw ÷ surplus | Explicit, documented, not accidental |

## 2.7 Growth KPIs

| KPI | Formula | Notes |
|---|---|---|
| Net new revenue | Revenue this period − revenue last period | The one number the QBR opens with |
| Retention (clients) | Clients active this period ÷ active prior | Services and programs both |
| Expansion revenue | Additional value from existing clients ÷ prior ACV | Cheaper than new logo |
| Referral share | Sourced from referral ÷ total new | Quality signal of delivery |
| Experiment win rate | Winning variants ÷ decided experiments | From the playbook's experiment log |
| Time to first value | Client signup → first delivered outcome | Onboarding speed (§6.1) |
| Division cross-sell | Clients using ≥2 divisions ÷ total clients | The group's structural advantage |

## 2.8 Metric governance

- **Owner is named, always.** An unowned metric is deleted within one cycle.
- **Baseline before target.** Four weeks of collection, then set amber/red bands.
- **One dashboard per audience.** Founder daily/weekly, division leads weekly, whole
  company monthly. Nobody reads three dashboards.
- **Definitions are frozen.** Changing a formula creates a new metric with a new name;
  it never silently redefines an old one.
- **Data source is stated on every card.** If the source is "manual spreadsheet", say
  so — and treat the number as provisional.

---

# SECTION 3 — Management System

## 3.1 The operating rhythm

| Ritual | When | Duration | Owner | Output |
|---|---|---|---|---|
| Async standup | Daily, before 10:30 | 5 min each, written | Everyone | Blockers visible by 11:00 |
| Founder daily review | Daily, before 10:00 | 5 min | Founder | 3 numbers (§1.2) |
| Client pulse | Weekly, per active client | 15 min | Account owner | Status in CRM/leads record |
| Division review | Weekly, per division | 45 min | Division lead | One-page division note |
| Leadership sync | Weekly | 45 min | Founder | Decisions logged, nothing else |
| Company all-hands | Monthly | 60 min | Founder | Numbers, wins, kills, asks |
| MBR | Monthly | 90 min | Founder | Decisions (§1.5) |
| QBR | Quarterly | Half day | Founder | OKRs graded + next set (§1.6) |
| Annual planning | Yearly, 2 days | — | Founder | Plan, capital, org (§1.7) |

## 3.2 Meeting rules (all meetings)

1. **No document, no meeting.** The pre-read is due 24 hours before. A meeting without
   a pre-read is cancelled, not deferred.
2. **A decider is named in the invite.** Discussion is open; the decision is one
   person's.
3. **Every meeting ends with a decision log:** decision · owner · date · reversible?
   Written into the shared decisions file within 24 hours.
4. **Attendees are opt-in by relevance, not seniority.** Default is fewer people.
5. **Standing status updates are async.** Meetings exist for decisions and conflicts
   only.
6. **Timeboxes are hard.** The facilitator ends on time; unfinished items move to the
   next agenda with a date.
7. **No meeting repeats without a six-monthly review** of whether it still produces
   its stated output.

## 3.3 Daily reviews

**Async standup (everyone):** three lines — shipped yesterday · shipping today ·
blocked by. Blockers name the person, not the problem.

**Founder daily (§1.2):** cash, runway, blockers. Ten minutes maximum.

**Delivery standup (per active project, 15 min):** only when a project is in an
active build phase. Three questions: what merged, what is next, what is stuck. A
project in maintenance has no standup.

## 3.4 Weekly reviews

**Division review template (one page, same shape every week):**

```
1. Metric movement — 5 numbers vs last week
2. Shipped / completed — facts only
3. Stuck — with named owner and age of the stuck item
4. Next week's three commitments
5. Ask of the founder or another division (max 1)
```

**Leadership sync:** consumes the five division notes as pre-read. Agenda is only the
items marked "decision" or "conflict". Everything else is noted and moves on.

## 3.5 Monthly reviews (MBR)

Structure in §1.5. Additional rules:

- Variance >10% requires a cause and a corrective action, not an explanation.
- Any division red for two consecutive months requires a written turnaround note with
  a kill-or-fix decision.
- The MBR produces decisions, not action-item sprawl. Maximum five decisions.

## 3.6 Quarterly planning (QBR)

Process, run over one week so the quarter does not start late:

| Day | Activity |
|---|---|
| Mon–Tue | Data collection: OKR scores, metric packs, division retrospectives |
| Wed | QBR meeting (§1.6) |
| Thu | OKRs written and circulated for comment |
| Fri | OKRs locked, committed, published internally; kill list communicated |

**OKR quality bar:** every key result is measurable, time-bound, and would be
embarrassing to score 0.3 on. If a key result can be scored 1.0 without changing
anything, it is an activity, not a result.

## 3.7 Annual planning

Two days, offsite, no devices for the thesis block. Outputs in §1.7. The annual plan
is published internally in full — including the parts that are hard — because a plan
nobody can see cannot be executed against.

## 3.8 Escalation paths

| Trigger | Escalates to | Timeframe |
|---|---|---|
| Client deliverable at risk | Division lead → founder | Same day |
| Cash runway drops below 6 months | Founder, immediately | Same day |
| Any compliance, security, or data incident | Founder, immediately | Same hour |
| Candidate offer above band | Founder | Before the offer is spoken |
| Two divisions competing for the same person | Founder | Within 48 hours |
| A project failing its quality gate twice | Division lead + founder | Before re-release |

---

# SECTION 4 — Organization Design

## 4.1 Stage overview

| Stage | Headcount | The constraint | Founder's job |
|---|---|---|---|
| 1 | 0–5 | Founder's time | Do the work, learn the work |
| 2 | 5–20 | Process consistency | Teach the standard, stop doing |
| 3 | 20–50 | Middle management quality | Set direction, hire leads |
| 4 | 50–100 | Systems and coordination | Run the machine, protect focus |
| 5 | 100+ | Culture and capital allocation | Allocate, ensure, succeed |

## 4.2 Stage 1 — 0 to 5 people

```
Founder (CEO — also: sales, product, standard)
├── Engineer / Builder 1 — delivery
├── Engineer / Builder 2 — delivery
├── Program Lead — Education operations
└── Growth Lead — marketing + first sales cycles (IC, not yet a manager)
```

**Characteristics:**
- Everyone ships or sells. No pure-management roles exist.
- Titles are provisional and mostly internal.
- The founder runs sales until a second person has closed two deals independently.
- Weekly all-hands: 60 minutes, everyone in the room, numbers on the wall.

**First hire order (the canonical sequence):**
1. Delivery capacity (engineer or builder) — because revenue needs shipping
2. Program/operations capacity — because delivery without coordination leaks
3. Growth capacity — because founder-led sales does not scale past ~10 deals/quarter
4. Second delivery capacity — before the pipeline demands it, not after

**What breaks next:** the founder becomes the bottleneck on every decision. Move to
Stage 2 when the founder's calendar shows >10% on operations for 3 straight weeks
(§1.4) or when delivery queue exceeds 2 weeks.

## 4.3 Stage 2 — 5 to 20 people

```
Founder (CEO)
├── Head of Delivery (Technology)
│   ├── Engineers 1..n
│   └── Delivery/Project coordination
├── Head of Programs (Education)
│   ├── Mentors / evaluators
│   └── Admissions + support
├── Head of Growth (Marketing + Sales)
│   ├── Marketing IC
│   └── Sales IC
└── Operations (finance, admin, people) — first dedicated hire here
```

**Characteristics:**
- Three functional leads appear. The founder stops being the doer in each function.
- Written OKRs begin (three per function).
- First people-process: scorecard-based hiring (§5.3), 1:1s every two weeks,
  onboarding checklist.
- The engineering standard becomes explicit and written — it is what the leads enforce.

**Hiring trigger examples (use these, not vibes):**
- Hire an engineer when utilization >85% for 6 weeks **and** pipeline coverage ≥3×
- Hire a mentor when mentee:mentor would exceed 8:1
- Hire sales when qualified pipeline exceeds 2× the capacity of the current team for
  2 consecutive months
- Hire operations when founder internal-ops time >10% for 3 weeks

**What breaks next:** leads start making inconsistent calls. Move to Stage 3 when a
second layer of leads is needed inside any single function.

## 4.4 Stage 3 — 20 to 50 people

```
Founder (CEO)
├── Chief of Staff / Ops lead (0.5 → 1.0)
├── Technology
│   ├── Head of Delivery
│   ├── Tech leads (by domain: platform, client, data)
│   └── Engineers + QA
├── Education
│   ├── Head of Programs
│   ├── Admissions lead
│   ├── Mentor leads (by cohort/track)
│   └── Evaluators + support
├── Growth
│   ├── Head of Growth
│   ├── Marketing (content, SEO, demand)
│   └── Sales (SDR/AE split once volume justifies)
├── Labs (small, 2–4 people, founder-adjacent)
└── Ventures (small, 1–3 people, founder-adjacent)
```

**Characteristics:**
- Pods of 4–6 with a named pod lead. Pod lead is a working lead, not a pure manager.
- Span of control target: 5–7 direct reports. Above 8 is a design flaw.
- Staff functions emerge: finance (part-time → full-time), people ops.
- Manager training begins — the first time anyone manages full-time.
- Written communication becomes the primary medium: memos over meetings.

**What breaks next:** cross-division coordination fails and the founder becomes the
router for every inter-team decision. Move to Stage 4 when inter-division decisions
routinely exceed 5 per week through the founder.

## 4.5 Stage 4 — 50 to 100 people

```
Founder (CEO)
├── Chief of Staff
├── COO / President (operating leverage for the founder)
├── Technology — CTO / Head of Engineering
│   ├── Platform · Client delivery · QA · Security
│   └── Engineering managers (spans 6–8)
├── Education — Head of Education
│   ├── Admissions · Curriculum · Mentoring · Assessment · Placement
│   └── Program managers by track
├── Growth — CRO / Head of Growth
│   ├── Marketing · Demand gen · Sales (by segment/region)
│   └── Customer success
├── Finance — Head of Finance
│   ├── Accounting · FP&A · Payables/receivables
├── People — Head of People
│   ├── Recruiting · People ops · Learning
├── Labs — Director (research + spinouts)
└── Ventures — Director (deal flow + portfolio)
```

**Characteristics:**
- Division GMs own P&L for their division (§2.1 margin tracking becomes real).
- Staff functions: Finance, People, Security/Compliance, Legal (counsel on retainer).
- Enablement/platform team exists to stop every team rebuilding the same tools.
- Performance management: twice-yearly review, quarterly check-ins, written feedback.
- The founder's calendar is now mostly capital, culture, and the standard.

**What breaks next:** bureaucracy appears before the market requires it. Move to
Stage 5 only on evidence — sustained multi-division demand, international pipeline, or
a board/investor requirement — never on headcount ambition.

## 4.6 Stage 5 — 100+ people

```
Founder (CEO)
├── Executive team: COO · CTO · CFO · CRO/CPO · Head of People
├── Divisions run as P&L businesses with GMs
├── Regional leads (Asia, then global — §13)
├── Center of excellence: engineering standard, design system, data, security
├── Internal platform team (tooling, AI, automation — §12)
└── Board / investor reporting cadence (§10.6)
```

**Characteristics:**
- The founder transitions from operator to architect: capital allocation, standard,
  culture, key relationships.
- Succession: every executive role has a named successor-in-development.
- Governance: audit cadence, security review, compliance program, incident response.
- The group's "one standard" (Brand Strategy) is now a governed artifact with owners.

## 4.7 Cross-stage rules

| Rule | Detail |
|---|---|
| Hire the role before the pain is acute | A role filled 3 months late costs a quarter |
| Never hire a manager without a team | First managers are promoted from strong ICs with a mandate |
| One hire = one trigger | Documented against §4.2–4.5 triggers; exceptions need founder sign-off |
| Contractor before employee | For uncertain, bounded work: contract first, convert on proof |
| No role without a scorecard | §5.3 — if you cannot write the scorecard, you do not understand the role |
| Backfill rule | A departure triggers a 2-week review: backfill, restructure, or absorb deliberately |
| Founder-proofing | Any process that requires the founder daily is not yet a process; it is a dependency |

---

# SECTION 5 — Decision-Making Framework

## 5.1 Decision classes

| Class | Definition | Process | Examples |
|---|---|---|---|
| **One-way door** | Irreversible or expensive to reverse | Written memo · 48h cooling · second reader · founder approval | Entity formation, equity, brand rename, multi-year commitments, pricing floor |
| **Two-way door** | Reversible within 30 days | Decide fast · log · review outcome | New tool, campaign, pilot, hire within band, pricing experiment |
| **Standing** | Recurring, already decided | Encoded in a rule or doc; no meeting | Expense approval, deployment gates, voice rules |
| **Escalated** | Triggers §3.8 | Same-day path | Incident, runway breach, delivery-at-risk |

**The default is two-way.** Most decisions that feel large are reversible; treating
them as one-way is how a small company becomes slow.

## 5.2 DRI model

Every decision has exactly one **Directly Responsible Individual** — a name, not a
committee.

| Situation | DRI |
|---|---|
| Client proposal | Sales lead for that account |
| Engineering architecture choice | Tech lead, ratified by Head of Delivery |
| Hiring within band | Hiring manager |
| Offer above band | Founder |
| Budget within approved plan | Division lead |
| New spend outside plan | Founder |
| Brand/voice change | Founder (Brand Bible is the reference) |
| Kill a project | Division lead, with founder informed |
| Kill a division | Founder |

**Rule:** the DRI decides after hearing the strongest counter-argument, in writing,
from someone who disagrees. Unchallenged decisions are the ones that fail quietly.

## 5.3 Hiring system

Hiring is the highest-leverage and least repeatable process in the company. It gets a
system.

**Pipeline:**

```
Requisition (scorecard written) → Sourced/Applied → Screen (30 min, structured)
→ Work sample or paid trial task → Structured interview loop (2–3 people)
→ Scorecard debrief (independent scores before discussion) → Offer → Onboarding
```

**Scorecard (required before a role is posted):**

| Field | Content |
|---|---|
| Mission of the role | One sentence: what this role exists to change |
| Outcomes (3–6) | What is true in 12 months if this hire succeeds |
| Competencies | 4–6, each with observable behaviours |
| Must-haves vs nice-to-haves | Separated, honestly |
| Interview plan | Who asks what; no overlapping questions |
| Band | Compensation range, approved before interviews start |

**Interview rules:**
- Structured: same questions, same order, same scale for every candidate.
- Independent scoring **before** the debrief discussion — no anchoring on the first
  opinion voiced.
- Every interviewer writes a hire/no-hire with evidence, not a feeling.
- Work samples are paid and bounded (2–4 hours). Unpaid "test projects" are not used.
- Culture add, not culture fit: what does this person add that we lack?
- Founder interviews the final candidate for every Stage 1–3 hire; for Stage 4+, the
  founder interviews only leads and above.

**Offer rules:**
- One band per level, published internally. No negotiated exceptions outside band.
- Above-band offers require founder approval and a written justification.
- Written offer within 48 hours of the decision. Speed is a competitive advantage in
  the India talent market.

## 5.4 Project prioritization

Every candidate project is scored on four axes, quarterly, in one table:

| Axis | Weight | Question |
|---|---|---|
| **Value** | 40% | Does it move a company KPI (§2)? Which one, by how much? |
| **Confidence** | 25% | What evidence do we have? (Data > customer statement > intuition) |
| **Effort** | 20% | Person-weeks, all-in, including review and documentation |
| **Strategic fit** | 15% | Does it serve the spine — Technology, Talent, Transformation? |

**Rules:**
- Projects scoring below the kill line do not start. The kill line is set quarterly
  from the capacity available — never from ambition.
- A project must name its **one** KPI before it starts. Two KPIs means it serves none.
- Every active project has a kill date: the date by which it must show its metric
  moving or it stops.
- WIP limit: no division runs more than 3 major projects concurrently at Stage 2–3.
  Excess work-in-progress is the most common silent killer of small companies.

## 5.5 New idea evaluation

Ideas enter one funnel and leave one of four states:

| Stage | Requirement to pass | Owner |
|---|---|---|
| **Captured** | One-line description + who asked for it | Anyone |
| **Validated** | Evidence: ≥3 customer statements, or a data signal, or a paid pilot | Division lead |
| **Sized** | KPI impact estimate + effort estimate + kill date | Division lead + founder |
| **Committed** | Enters the prioritization table (§5.4) and gets a DRI | Founder |

**Rules:**
- Ideas are free; validation costs time. The funnel exists to make validation cheap
  and commitment expensive.
- The backlog holds *validated* ideas only. Raw ideas live in a capture inbox that is
  triaged monthly, not a board that grows forever.
- A rejected idea is recorded with its reason, so it is not re-proposed in six months
  without new evidence.
- Labs (§11) is where validated-but-not-committed ideas go to be built small.

---

# SECTION 6 — Technology Operations

## 6.1 Client onboarding (the first 10 days)

| Day | Step | Output | Owner |
|---|---|---|---|
| 0 | Contract signed, kickoff scheduled | Signed agreement, kickoff invite | Sales |
| 0 | Internal handoff | Handoff note: scope, price, risks, contacts | Sales → Delivery |
| 1 | Kickoff call | Shared understanding of scope, milestones, comms | Delivery lead |
| 1–2 | Access & environment | Repos, environments, credentials, channels provisioned | Delivery |
| 2–3 | Success criteria written | Measurable definition of "done" for phase 1, signed | Delivery + client |
| 3–5 | Technical discovery | Constraints, integrations, data, risks register | Tech lead |
| 5–7 | Delivery plan | Milestones, dates, review gates, RACI | Delivery lead |
| 7–10 | First visible increment | Something working the client can see | Delivery |

**Rules:** no project starts without a written success criterion. Time-to-first-value
(§2.7) is measured from day 0; a project with no visible increment by day 10 is
flagged at the weekly review.

## 6.2 Project delivery

**Cadence:** one-week or two-week iterations. Never longer — short cycles are how a
small team stays honest.

**Definition of Done (every task):**
1. Code merged to main through review (second-person review, no exceptions)
2. Four gates green: typecheck · lint (zero warnings) · tests · build
3. Documentation updated if behaviour changed
4. No new warnings, no disabled checks to make a gate pass
5. Deployed to staging, verified, then production with a rollback path

**Status reporting:** one page per project, same shape as the weekly division note —
milestones, risks, next, ask. Clients receive this weekly; no status meetings by
default (a call is scheduled only when the page raises a conflict).

**Escalation:** any milestone at risk >3 days escalates per §3.8.

## 6.3 Quality assurance

| Layer | What it catches | Gate |
|---|---|---|
| Author self-check | Obvious defects | Before review |
| Peer review | Design, correctness, style | Required for all changes |
| Automated gates | Types, lint, tests, build | Required, blocking (already in this repo) |
| Staging verification | Integration, visual, a11y | Before production |
| Post-release watch | Regressions in the wild | 48h attention window |
| Client acceptance | Fit to success criterion | Per milestone |

**Quality rules:**
- The four automated gates run on every change. A gate cannot be skipped to hit a date.
- Accessibility checks (keyboard path, reduced motion, contrast) are part of the
  definition of done for any user-facing change.
- Defects found in production get a root-cause note: what allowed it past the gates?
- Velocity is never traded against the gates. A date missed is recoverable; a broken
  standard compounds.

## 6.4 Documentation

**Documentation is a deliverable, not an afterthought.** A project is not done until
its docs exist.

| Document | Lives | Update trigger |
|---|---|---|
| Runbook | `docs/runbooks/` | On every system change |
| Architecture decision record (ADR) | `docs/adr/` | On every non-reversible technical choice |
| API contract | Code + `docs/api/` | On every endpoint change |
| Onboarding guide | `docs/` | On every process change |
| Meeting decisions log | `docs/decisions/` | Within 24h of every decision |

**Rule of one:** every fact has one home (principle 1). Documentation that duplicates
another document is deleted, not maintained in parallel.

## 6.5 Knowledge base

Structure (mirrors the existing `docs/` convention in this repo):

```
docs/
├── SHRIBHUTI_BRAND_STRATEGY.md      # what we are
├── SHRIBHUTI_BRAND_BIBLE.md         # how we look and sound
├── SHRIBHUTI_OPERATING_SYSTEM.md    # how we run (this document)
├── GROWTH_PLAYBOOK_2026.md          # how we grow
├── REDESIGN_AUDIT_2026.md           # what shipped, what is gated
├── decisions/                       # dated decision log
├── adr/                             # architecture decisions
├── runbooks/                        # operational procedures
├── playbooks/                       # repeatable workflows (onboarding, escalation)
└── templates/                       # memos, scorecards, reports
```

**Rules:** new hire reads five documents in week 1 (strategy, bible, this document,
growth, audit). Every process change updates its document the same day. A process that
is not written down does not exist and cannot be delegated.

## 6.6 Internal systems

**What exists today (build on it, do not duplicate it):**

| System | Purpose | Location |
|---|---|---|
| Marketing site + admin | Public surface and operations console | `src/app/(marketing)`, `src/app/admin` |
| Leads pipeline | Intake for every inquiry, intent-routed | `/api/leads` + `Lead` model |
| Analytics pipe | Pageviews, events, Web Vitals — cookieless | `/api/analytics`, `/api/vitals`, `analytics_events` |
| Founder read surface | Top paths, named events, CWV averages | `/admin/analytics?days=7\|30\|90` |
| Credential verification | Public proof of certificates | `/verify` |
| Audit log | Who changed what, when | `AuditLog` model + `/admin/audit-logs` |
| Notification + email log | Comms history with delivery record | `Notification`, `EmailLog` models |
| AI endpoints | Chat, knowledge, resume, verify, recommend, assess, interview | `/api/v1/ai/*` |
| Insights hub | Published thinking with schema | `/insights` |

**Rules for new internal systems:**
1. Check whether an existing system already solves it before building.
2. Every system writes an audit event for mutations (the pattern already exists).
3. Every system has an owner and a runbook before it goes live.
4. Data entry points are intent-routed — no free-text-only intake.
5. Demo/placeholder data must be visibly labelled as such, or absent. Real data and
   demo data never share a surface silently (the `/admin/analytics` page sets this
   standard: it shows an explicit empty state rather than fabricated numbers).

---

# SECTION 7 — Education Operations

The education division runs on the same standard as delivery: written stages, defined
exit criteria, measurable outcomes. The promise being kept is *learning ends in
shipped work*.

## 7.1 Workflow overview

```
Apply → Screen → Offer → Enroll → Assign project → Track progress
      → Evaluate → Certify → Verify → Next step
```

Every arrow has an owner, an exit criterion, and a maximum time in stage.

## 7.2 Application workflow

| Step | Action | Exit criterion | SLA |
|---|---|---|---|
| 1 | Application received (intent `education`, routed via `/api/leads`) | Record created with intent and timestamp | Immediate |
| 2 | Auto-acknowledgement | Confirmation email sent | Same day |
| 3 | Completeness check | All required fields present; incomplete returned once | 48h |
| 4 | Eligibility screen | Meets published criteria | 3 days |
| 5 | Outcome communicated | Accepted to next stage or declined with reason | 5 days total |

**Rules:** every applicant receives a decision — accept or decline — within the stated
SLA. Silent rejection is prohibited. Declines carry a reason from a coded list.

## 7.3 Screening workflow

Structured, not impressionistic:

| Stage | Instrument | Pass threshold |
|---|---|---|
| Application review | Scorecard on motivation, clarity, relevant exposure | Score ≥ band, set from first 50 applications |
| Work sample | Bounded task, 2–4 hours, paid where legally required | Completeness + reasoning quality, rubric-scored |
| Structured interview | Same questions, same scale, two interviewers | Both above bar; disagreement escalates |
| Final decision | Independent scores, then debrief | Documented outcome before any offer |

**Rules:** interviewers score independently before discussing. Every screening decision
is recorded with its evidence. Screening quality is measured by downstream completion
rate (§2.3) — a cohort with low completion means the screen was wrong, not that the
students were.

## 7.4 Project assignment

| Rule | Detail |
|---|---|
| Real scope | Projects come from Labs backlog, Ventures portfolio, or real internal needs — never invented make-work |
| Matched by skill | Assignment matches demonstrated skill + stretch, documented rationale |
| Team size | 1–3 people; solo unless collaboration is itself the learning goal |
| Mentor named | One mentor per project, ratio ≤8:1 (§2.3) |
| Success criteria | Written before start, same standard as client projects (§6.1) |
| Ship requirement | Every project has a definition of done and a real end date |

## 7.5 Progress tracking

- **Cadence:** weekly written update from each participant — shipped, next, blocked.
- **Mentor touchpoint:** minimum fortnightly, logged with a one-line observation.
- **Dashboard:** cohort view of completion, ship rate, mentor load (§2.3).
- **Intervention triggers:** no update for 14 days, or two consecutive missed
  milestones → mentor + program lead contact within 48 hours.
- **Data hygiene:** progress data is the source for certification and for any future
  publication into `proof.ts` — it must be accurate at entry, not cleaned later.

## 7.6 Evaluation system

| Component | Weight | Method |
|---|---|---|
| Project outcome | 50% | Against written success criteria, rubric-scored |
| Process quality | 25% | Code/docs/communication quality, reviewed by a second evaluator |
| Technical understanding | 15% | Structured viva or written explanation of their own work |
| Professional conduct | 10% | Reliability, communication, collaboration — observed, not self-reported |

**Rules:**
- Two evaluators for any borderline result; disagreement escalates to program lead.
- Rubrics are published to participants in advance — no hidden criteria.
- First-pass pass rate (§2.3) is monitored as a *screening* signal, not a curve to
  engineer. Artificial pass rates are treated as a defect in the program.
- Re-assessment is allowed once, with a documented plan.

## 7.7 Certification process

| Step | Requirement |
|---|---|
| Eligibility | All evaluation components complete; ship requirement met |
| Verification | Work sample inspected by a second reviewer; project link valid |
| Approval | Program lead signs; two-person rule for issuance |
| Issuance | Certificate generated with unique credential ID |
| Registration | Credential written to the verification store, resolving at `/verify` |
| Communication | Certificate + verification link issued; record written to `Certificate` model |
| Audit | Every issuance appears in the audit log with actor and timestamp |

**Rules:** a certificate that cannot be verified at `/verify` is not issued. No
certificate is issued on attendance alone — the ship requirement is absolute, because
it is the division's core claim. Revocation (misrepresentation, plagiarism) follows a
documented process with the participant informed in writing.

## 7.8 Data and consent

- Participant data is collected only for the stated purpose and retained per the
  privacy policy.
- Nothing a participant produces is published (showcase, marketing, proof) without
  written consent.
- The proof gate (§11.5 of the Brand Bible) applies to every education number that
  leaves the system.

---

# SECTION 8 — Sales System

## 8.1 Lead capture

**Every lead enters through one door:** the `/api/leads` endpoint with a typed intent
(`enterprise`, `partnership`, `education`, `ventures`, `media`), rate-limited,
CSRF-protected, audited, and sanitized on write. No lead lives in an inbox, a DM, or a
spreadsheet.

| Intent | Routes to | First response SLA |
|---|---|---|
| `enterprise` | Sales lead → `partners@shribhuti.com` | Within 1 business day (published on `/contact`) |
| `partnership` | Founder | Within 2 business days |
| `education` | Admissions → `talent@shribhuti.com` | Within 2 business days |
| `ventures` | Founder | Within 3 business days |
| `media` | Founder | Within 3 business days |

**Rules:** response SLA is published on the contact page, so it is a commitment, not
an aspiration. Missing an SLA is logged and reviewed at the weekly leadership sync.

## 8.2 Lead nurturing

Not every lead is ready. Nurture is a system, not a hope:

| Segment | Cadence | Content |
|---|---|---|
| Enterprise, not ready | Monthly | Insights essays (`/insights`), relevant capability notes |
| Enterprise, in cycle | Weekly | Specific answers to their specific questions |
| Education, declined | One-time + quarterly | Program updates, next cohort dates |
| Partner, exploring | Monthly | Division updates, co-build ideas |
| Gone dark (no reply ×3) | Move to quarterly | Low-cost, high-signal only |

**Rules:** nurture content is the existing insights engine — never purchased lists,
never purchased sends. Every nurture touch has a reason to exist; "checking in" is
not a reason.

## 8.3 Pipeline stages

Each stage has a **binary exit criterion**. A deal is in a stage only while the
criterion is unmet.

| # | Stage | Exit criterion (all must be true to advance) |
|---|---|---|
| 1 | **New** | Contacted within SLA; intent classified |
| 2 | **Qualified** | Need confirmed · authority identified · budget range known or absent-but-funded · timeline known |
| 3 | **Scoping** | Written scope draft shared with the client |
| 4 | **Proposal** | Proposal sent · decision date agreed · decision-maker confirmed |
| 5 | **Negotiation** | Commercial terms discussed in writing · legal/procurement path known |
| 6 | **Won** | Contract signed · handoff to delivery (§6.1) initiated |
| 7 | **Lost** | Loss reason coded (required field) · learning recorded |

**Rules:**
- Stage is set by the exit criterion, not by optimism. "They seemed interested" is not
  a stage.
- Deals may only move backward, never skip forward. Skipping stages is the fastest way
  to a fake pipeline.
- Deals idle in a stage for >14 days are flagged at the weekly review.
- Every deal has a next step with a date. No next date = the deal is not real.

## 8.4 Proposal generation

**Template structure (one template, three lengths):**

1. **Understanding** — their situation, in their words (60–90 words)
2. **Approach** — three movements: what we will do, in order (§2.5 of Brand Bible)
3. **Scope & success criteria** — deliverables, milestones, definition of done
4. **Commercials** — price, payment schedule, what is out of scope (explicitly)
5. **Terms** — validity, start conditions, next step with a date

**Rules:**
- Proposals are generated from templates in `docs/templates/` — never from scratch.
- Every proposal names one success criterion the client can verify.
- Out-of-scope is always written down; scope creep is a contract problem, not a
  relationship problem.
- Price is stated once, cleanly. No anchoring games, no fake discounts.
- Proposal validity is 14–30 days and stated.
- A proposal is sent within 3 business days of the scoping call — speed signals
  competence.

## 8.5 Closing process

| Step | Action | Owner |
|---|---|---|
| 1 | Confirm decision-maker and process (who signs, how, when) | Sales |
| 2 | Send final proposal + commercial summary | Sales |
| 3 | Handle objections in writing where possible | Sales |
| 4 | Verbal confirm of intent | Sales |
| 5 | Contract / PO issued | Founder or authorized signatory |
| 6 | Signature and payment terms confirmed | Finance |
| 7 | Handoff to delivery within 48h with the handoff note (§6.1) | Sales → Delivery |

**Rules:** no verbal-only commitments are treated as closed. A deal is Won only on
signature. The handoff note is mandatory — a deal closed without it re-enters the
weekly review as a process failure.

## 8.6 Follow-up system

| Timing | Action |
|---|---|
| Same day | Acknowledge receipt of inquiry |
| Day 1 (enterprise) | First substantive response within published SLA |
| Day 2 | Discovery call scheduled or politely closed |
| Day 7 | Scope/proposal touch |
| Day 14 | Decision follow-up with a specific question |
| Day 30 | Final touch; if no response, move to nurture (§8.2) |
| Day 90 | Re-engage only with a reason (new capability, new insight, new cohort) |

**Rules:** every follow-up has a reason beyond "following up". Cadence is tracked in
the leads record; a lead without a next date is invisible at the weekly review. Lost
deals with "no decision" are re-qualified at 90 days, not re-pitched.

## 8.7 Sales–marketing handoff

- Marketing's job ends at **Qualified** (§8.3 stage 2). Sales owns from there.
- The handoff is a record, not a meeting: intent, source, notes, and evidence of
  qualification are written into the lead record.
- Sourced vs influenced is tracked separately (§2.4), and both are labelled estimates.
- Closed-loop feedback: every loss reason returns to marketing as a content signal.

---

# SECTION 9 — Marketing Engine

Marketing at this stage is a **publishing system with a measurement pipe**, not a
campaign factory. The assets already exist: the insights hub, the analytics pipe, the
experiment framework in the Growth Playbook. This section sequences them.

## 9.1 LinkedIn strategy (primary channel)

| Element | Rule |
|---|---|
| Owner | Head of Growth; founder posts personally for group-level narratives |
| Cadence | 3 posts/week company page · 2 personal posts/week from founder |
| Mix | 50% insight (structural, from insights essays) · 30% proof (shipped work, verified) · 20% people (program outcomes, hiring) |
| Format | One idea per post, paragraph breaks, no hashtags in body (≤3 at end), no emoji (Brand Bible §8.1) |
| Engagement | Reply within 4 hours during working days; replies are written, never reacted-only |
| Measurement | Qualified leads sourced with `linkedin` attribution (§2.4); profile → website → `/contact` is the funnel |
| Prohibited | Engagement bait, threads that promise more than they deliver, unsourced claims |

**Why LinkedIn first:** the buyer for enterprise work and the participant for the
program both evaluate on LinkedIn, in English, in India and globally. It is the
highest-signal-per-hour channel for a bootstrapped group.

## 9.2 SEO strategy

The site is already technically sound (schema, sitemap, anchors, internal linking).
The work now is content and evidence.

| Layer | Action |
|---|---|
| Technical | Already in place: structured data, sitemap, canonical, anchors, `/solutions` 301 held until evidence (audit §10.4) |
| Non-branded demand | Target queries where the group has a structural claim: capability terms, education outcomes, verification, venture building |
| Hub | `/insights` is the hub; each essay targets one query cluster with one thesis |
| Internal links | Every essay links to division pages and capability anchors (the linking rule from P2) |
| Measurement | Search Console impressions → non-branded share (§2.4); impressions before positions |
| Cadence | 2 essays/month minimum, 3 when capacity allows — the playbook's cadence |
| Gate | New page types ship only on search-volume evidence, same gate as `/solutions` and capability pages |

**Rule:** SEO does not get a separate voice or a separate design. Essays use the
shipped essay format, the shipped voice, and the shipped proof gate.

## 9.3 Content strategy

**Pillars (map to the spine):**

| Pillar | Spine word | Content type | Division |
|---|---|---|---|
| How we build | Technology | Capability notes, technical essays, delivery method | Technologies + Labs |
| How talent is made | Talent | Program outcomes, evaluation method, credential verification | Education |
| How ventures form | Transformation | Venture theses, portfolio notes, market structure | Ventures |
| How the group runs | All | Operating essays (this document's ideas, published selectively) | Group |

**Production system:**
1. **Capture** — ideas from delivery retro, sales objections, program evaluations
2. **Validate** — one thesis sentence, one target query, one KPI (§5.5 discipline)
3. **Draft** — voice-checked against Brand Bible §2 (banned list enforced by test)
4. **Review** — accuracy check: every claim sourced or structural (§11.4 of the Bible)
5. **Publish** — with schema, sitemap, internal links
6. **Measure** — impressions, assisted pipeline, essay → `/contact` conversions

**Rules:** no content without a thesis sentence. No number without a source. Volume
never beats accuracy — one wrong published number costs more than six good essays.

## 9.4 Case studies

Follow the fixed structure from Brand Bible §10.3: title as fact · context · approach
(three movements) · result (permissioned numbers only) · stack · attribution.

**System:**
- A case study is written at project close, as part of delivery — not retrofitted.
- Client permission is obtained in writing before any name, logo, or number is used.
- Logo walls and proof components render only from `proof.ts` with all four fields
  (§11.5 of the Bible).
- If permission is refused, the study ships anonymized ("a financial services client")
  or not at all — never with a fabricated stand-in.
- Target: one case study per quarter per division, starting with the division with
  the strongest shipped evidence.

## 9.5 Video strategy

Video is expensive; at this stage it must earn its cost. Start narrow.

| Phase | Format | Cadence | Purpose |
|---|---|---|---|
| Now | Founder talking-head, 60–90s, one idea, recorded on a good phone with a lapel mic | 2/month | Human proof, LinkedIn distribution |
| Next | Program walkthrough: one cohort, one project, real screen recording | 1/month | Education trust |
| Later | Capability demo: one system, one outcome, 3 minutes | 1/month | Enterprise evaluation |
| Later | Essay-to-video: one insights essay adapted, captions-first | 2/month | SEO + LinkedIn reach |

**Rules:** captions on everything (most viewing is silent). One idea per video. No
motion-graphics hype reels — the Brand Bible's motion bans apply to video too
(§6.4 of the Bible). Publish where the audience already is: LinkedIn first, YouTube
as the archive.

## 9.6 Community strategy

Community is a long game with a clear purpose: **make the group's standard legible to
the people who will join, buy, or build with it.**

| Community | Members | Purpose | Cadence |
|---|---|---|---|
| Program alumni | Completed participants | Referral, proof, curriculum feedback | Monthly note + annual gathering |
| Builder circle | Engineers and designers who follow the work | Talent pipeline, technical reputation | Monthly technical post + occasional open session |
| Partner network | Agencies, institutions, accelerators | Co-build and referral | Quarterly touch, specific asks only |
| Enterprise readers | Insights subscribers | Nurture into pipeline | Per publishing cadence (§9.3) |

**Rules:** community exists to give, not to extract — every touch must offer something
useful without a pitch attached. No engagement pods, no bought members, no vanity
counts. A community of 50 relevant people beats 5,000 inert ones, and the metric that
matters is replies and referrals, not members.

---

# SECTION 10 — Finance Operating System

## 10.1 Cash flow tracking (the non-negotiable weekly ritual)

**The 13-week cash forecast.** For a bootstrapped group, this is the single most
important document in the company.

| Element | Detail |
|---|---|
| Structure | 13 weekly columns; rows for opening cash, receipts, payroll, rent, vendors, taxes, other, closing cash |
| Cadence | Updated every Monday by finance/ops; reviewed by founder same day |
| Sources of receipts | Weighted by probability from the pipeline (§8.3): Won 100% · Negotiation 70% · Proposal 40% · Qualified 15% · New 0% |
| Rules | No optimistic timing. Receivables enter at expected date, not invoice date, adjusted for DSO reality |
| Triggers | Closing cash <6 weeks of payroll → founder alert same day; <3 weeks → survival plan within 48h |

**Companion views:**
- **Cash position:** actual bank balance, daily, one number (§1.2).
- **Runway:** cash ÷ weekly net burn, weekly, with trend arrow.
- **Collections:** ageing of receivables weekly; anything >30 days overdue gets a
  named owner and a call, not an email.

## 10.2 Revenue forecasting

**Method: pipeline-weighted, bottom-up, three horizons.**

| Horizon | Basis | Refresh |
|---|---|---|
| Next 30 days | Won deals + committed program enrollments | Weekly |
| Next quarter | Pipeline by stage with the weights in §10.1 | Weekly |
| Next 12 months | Divisions' capacity × expected utilization + expansion | Monthly |

**Rules:**
- Forecast = capacity-aware. A forecast that assumes unlimited delivery capacity is a
  wish, not a forecast.
- Three numbers are always shown: **committed · best case · plan.** Never one number.
- Every forecast states its assumptions in the same document (Brand Bible §11.4).
- Accuracy is measured: forecast vs actual at 30/60/90 days. A forecast that is
  consistently wrong in one direction gets its weighting corrected, not its optimism.

## 10.3 Expense management

| Tier | Approval | Requirement |
|---|---|---|
| Within approved plan, routine | Division lead | Logged with category |
| Outside plan, recurring | Founder | One-line written justification: what it replaces or unlocks |
| Capital / annual commitments | Founder | Comparison of ≥2 options, in writing |
| Anything touching brand, legal, or compliance | Founder | Always |

**Rules:**
- Every expense has a category that maps to a P&L line from day one — no clean-up
  project later.
- Subscriptions are reviewed quarterly: owner, last used, renewal date. Unused
  subscriptions are cancelled, not "kept just in case".
- Founder personal draw is explicit and documented (§2.6), never implicit.
- The expense policy is one page. A longer policy gets ignored.

## 10.4 Profitability analysis

**Per division (monthly):**

```
Revenue
− Direct costs (people assigned, tools, contractors)
= Contribution margin
− Allocated overhead (shared functions, office, admin)
= Division net contribution
```

**Per project / cohort (at close):**
- Actual hours vs planned hours
- Actual cost vs contracted price
- Margin at close, with the variance cause

**Rules:** margin data informs pricing, not blame. A project that lost money is a
pricing or scoping lesson, recorded in the template library — not a person's failure.
Contribution margin by division is reviewed at every MBR; a division below target for
two consecutive months triggers a write-up (§3.5).

## 10.5 Investment planning

| Question | Framework |
|---|---|
| How much buffer? | Minimum 6 months of fixed costs held outside operating cash, from the first profitable quarter |
| Raise or bootstrap? | Bootstrap while revenue covers growth; raise when a specific, sized opportunity requires capital ahead of revenue (§13 phases, §11 MVPs) |
| What does capital buy? | Named: hiring against triggers (§4), market entry costs (§13), product build (§11) — never "runway for runway's sake" |
| Dilution discipline | Every round modeled at 3 scenarios; the founder's control threshold is stated before conversations begin |
| Investor readiness | Metrics pack from §2, this document as evidence of operating discipline, brand system as evidence of standards |

**Rules:** no raise conversation starts without a use-of-funds table and a 24-month
model. No raise happens in panic — the 13-week cash forecast exists precisely so
panic never sets the agenda.

## 10.6 Financial reporting cadence

| Report | Cadence | Audience | Contents |
|---|---|---|---|
| Cash position + runway | Daily / weekly | Founder | 2 numbers |
| 13-week cash forecast | Weekly | Founder + finance | Forecast vs actual |
| P&L + variance | Monthly | Founder, leads | Actual vs plan, >10% variance explained |
| Division P&L | Monthly | Division leads | Contribution and net contribution |
| Balance sheet + ageing | Monthly | Founder | Receivables, payables, obligations |
| Forecast vs actual | Quarterly | Founder, board if exists | Accuracy and corrections |
| Annual accounts | Yearly | Statutory, founder | Prepared by qualified accountant `[VERIFY engagement]` |

**Rule:** financial statements are prepared by a qualified accountant; the founder
reads and understands them but does not build them alone. Statutory obligations in
India (registration, filing, tax) are tracked on a compliance calendar with named
dates and owners `[VERIFY current obligations with counsel]`.

---

# SECTION 11 — Product Development System

Product work serves two masters: **client delivery** (build what is contracted) and
**Labs** (build what might become the next thing). Both use this system; Labs simply
starts further upstream.

## 11.1 Idea capture

**One inbox, open to everyone, triaged monthly.**

| Field | Content |
|---|---|
| One-liner | What it is, in one sentence |
| Source | Client request · program evaluation · market signal · internal need · founder |
| Evidence | Link to the customer statement, data point, or ticket |
| Suspected KPI | Which §2 metric it would move |
| Suggested owner | Division or individual |

**Rules:** capture is cheap and uncensored; validation is gated (§5.5). The inbox is
triaged on a fixed date monthly — ideas do not rot in limbo. Every idea receives one
of four outcomes: validate · reject (with reason) · park (with re-look date) · merge
into an existing project.

## 11.2 Validation

Before anything is built, the idea passes a validation gate with written evidence:

| Evidence tier | Weight | Example |
|---|---|---|
| Paid signal | Strongest | A client committed money to the outcome |
| Behavioral data | Strong | Measured usage from an existing surface |
| Customer statement (specific) | Medium | "We would pay X to solve Y" from a named buyer |
| Customer statement (general) | Weak | "That would be nice" |
| Internal intuition | Weakest | Belief, untested — requires a cheap test |

**Validation outputs:** one-page brief — problem, evidence, proposed solution,
estimated effort, KPI impact, kill date. A brief without a kill date is not approved
for build.

## 11.3 MVP building

**Rules for every MVP:**

1. **One KPI.** The MVP exists to move exactly one number (§5.4).
2. **Time-boxed.** Maximum 4 weeks for a first MVP at Stage 1–3; exceptions need
   founder approval.
3. **Smallest surface.** One route, one flow, one integration — not a platform.
4. **Built on existing rails.** Use the existing design system, tokens, components,
   and patterns (Brand Bible §6). No new token, no new component style, unless the
   MVP's whole point is the new pattern.
5. **Ship behind a flag** where risk exists; the flag has an expiry date.
6. **Quality gates still apply** — the four gates (§6.3) are not relaxed for MVPs.

**What "MVP" means here:** the smallest thing that can produce real evidence. A
landing page with a working checkout is an MVP. A six-week build with no measurement
is not.

## 11.4 Testing

| Layer | When | Requirement |
|---|---|---|
| Automated | Every change | Typecheck, lint (zero warnings), tests, build — all four green |
| Functional | Before staging | Flows work end-to-end on real data shapes |
| Accessibility | Before production | Keyboard path, reduced motion, contrast ≥4.5:1 |
| Security | Before production | Auth, input handling, rate limits, CSRF — reviewed for any new endpoint |
| Performance | Before production | Page weight and Core Web Vitals within budget (`PERF_BUDGET`) |
| UAT (when client-facing) | Before acceptance | Written against the success criteria from §6.1 |
| Post-release | 48h | Watch vitals via `/admin/analytics`; regressions get root-cause notes |

## 11.5 Launch process

**Checklist (every launch):**

- [ ] Success criteria written and agreed
- [ ] Four gates green; no warnings suppressed
- [ ] Accessibility checks passed
- [ ] Schema, sitemap, metadata updated if routes changed
- [ ] Internal links and navigation updated together
- [ ] Analytics/events instrumented so the KPI is measurable (§12.3)
- [ ] Rollback path identified and tested
- [ ] Support/onboarding notes updated (runbook + docs)
- [ ] Voice and proof review: banned list clear, no unsourced numbers
- [ ] Named DRI on call for 48 hours post-launch

**Launch is a moment, not an event.** No countdown timers, no launch-day hype — the
Brand Bible's restraint applies to product launches exactly as it applies to campaigns.

## 11.6 Iteration process

```
Launch → Measure against the one KPI (2–4 weeks) → Decide
       → Ship (KPI moved) | Iterate (directionally right) | Kill (no signal)
       → Record in the decision log with evidence
```

**Rules:**
- Every MVP has a **decision date** set at launch. Without it, "iterate forever" wins
  by default.
- Kill decisions are celebrated as discipline, not mourned as failure — and recorded
  with the same prominence as wins (Playbook §3.1 rule).
- Learnings from kills feed the idea inbox with better evidence next time.
- Nothing iterates past three cycles without a founder-level rethink: three cycles
  with no KPI movement means the problem framing is wrong, not the execution.

## 11.7 Where product work lives

| Type | Home | Governance |
|---|---|---|
| Client build | Delivery projects (§6) | Contract scope + success criteria |
| Internal tooling | Internal systems (§6.6) | Owner + runbook required |
| Labs experiment | Labs | Validation brief + kill date + small team |
| Platform product | Labs → Ventures when validated | Full §11.1–11.6 gate, then venture case (§12.5) |

---

# SECTION 12 — AI-Powered Company

An AI-first company is not one with AI bolted onto every workflow. It is one where **the
standard work is automated and the judgment work is protected.** This section designs
that architecture on the systems that already exist.

## 12.1 Principles

1. **AI drafts, humans decide.** No AI output reaches a client, a candidate, the public,
   or a legal document without a named human approving it.
2. **Ground everything.** Answers come from the company's own documents and data —
   the knowledge base (§6.5) is the source, not the open internet.
3. **Automate stable processes only** (principle 7): three clean manual cycles first.
4. **Every AI action is auditable.** Prompts, outputs, and approvals where material are
   logged, following the existing `AuditLog` pattern.
5. **Data boundaries are explicit.** Client data never enters a model or tool that has
   not been approved for it; participant data is never used for training.
6. **Measure the automation.** Time saved, errors avoided, and cycle time are tracked —
   an automation that saves nothing is removed.

## 12.2 Existing AI assets (build on, do not rebuild)

| Asset | Location | Role in the OS |
|---|---|---|
| Chat endpoint | `/api/v1/ai/chat` | Internal assistant entry point |
| Knowledge endpoint | `/api/v1/ai/knowledge` | Retrieval over company documents |
| Resume endpoint | `/api/v1/ai/resume` | Screening support (§7.3) — assistive only |
| Verify endpoint | `/api/v1/ai/verify` | Credential/claim verification support |
| Recommend endpoint | `/api/v1/ai/recommend` | Project matching (§7.4) — assistive only |
| Assess endpoint | `/api/v1/ai/assess` | Evaluation support (§7.6) — assistive only |
| Interview endpoint | `/api/v1/ai/interview` | Structured interview support (§5.3) — assistive only |
| Agents endpoint | `/api/v1/agents` | Agent registry and orchestration |
| Provider adapters | Gemini / Ollama adapters | Model flexibility; Ollama for data-sensitive local runs |

**Rule:** every AI endpoint used in hiring or evaluation is **assistive, never
decisive.** Scores inform a human; a human decides. This is a fairness requirement and
a legal-risk requirement, not a preference.

## 12.3 Automation opportunities (ranked by frequency × time × error risk)

| # | Workflow | Current state | Automation | Human gate |
|---|---|---|---|---|
| 1 | Lead triage & routing | Manual intent read | Classify intent, draft first response, log to leads | Human sends (or auto-send after 4 weeks of zero-error rate) |
| 2 | Meeting decision logs | Manual writing | Extract decisions/owners/dates from transcript | DRI confirms within 24h |
| 3 | Weekly metric pack | Manual assembly | Pull from analytics pipe + DB, draft the note | Founder reads and edits |
| 4 | Proposal first draft | From scratch | Generate from template + discovery notes | Sales rewrites commercially |
| 5 | Screening pre-score | Manual read | Score application against scorecard | Interviewer overrides with evidence |
| 6 | Document Q&A | Searching docs | Answer from knowledge base with citations | Cited source required; no citation = no answer |
| 7 | Test generation | Manual | Suggest cases from changed code | Author reviews; gates unchanged |
| 8 | Invoice/expense coding | Manual | Suggest category from history | Finance approves |
| 9 | Status report drafting | Manual | Draft from commits/tickets | Lead approves |
| 10 | Support first response | Manual | Draft from knowledge base | Human sends |

**Selection rule:** automate top-down the list, one at a time, measuring time saved
before and after. Never automate more than one workflow per month at Stage 1–3 —
change capacity is finite.

## 12.4 Internal workflows (AI-assisted)

| Workflow | AI role | Human role |
|---|---|---|
| Onboarding (§6.1) | Draft handoff note from contract + discovery notes | Delivery lead verifies and sends |
| Code review | Flag risk, suggest tests, check style against standard | Reviewer decides merge |
| QA (§6.3) | Generate edge cases, spot regressions | Author + gates decide |
| Content production (§9.3) | Draft from thesis + sources, check banned vocabulary | Editor owns accuracy, voice, and final call |
| Financial analysis | Variance explanation drafts, anomaly flags | Finance confirms; numbers never invented |
| Knowledge search | Answer with citations from `docs/` | Cited, or the answer is "not in our documents" |
| Program operations | Cohort risk flags from progress data | Program lead contacts participants |

**The rule that protects the brand:** any AI-drafted external copy runs through the
voice check (banned list, no exclamation marks, no emoji, structural claims only) —
the same test suite that guards the website guards AI output.

## 12.5 Knowledge management (the AI company's real moat)

AI quality is a function of knowledge quality. The knowledge base is therefore a
first-class operational asset:

| Requirement | Detail |
|---|---|
| Single source of truth | Principle 1 — one home per fact, indexed |
| Freshness | Every document has an owner and a review date; stale docs are archived, not trusted |
| Structure | Strategy · Bible · OS · Playbook · Audit · decisions · adr · runbooks · playbooks · templates (§6.5) |
| Retrieval | Knowledge endpoint retrieves with citations; no citation, no answer |
| Access control | Client-confidential material is scoped; the model never sees data outside the requester's clearance |
| Capture | Every decision, retro, and post-mortem written the same day (§3.2 rule 3) |

**Rule:** if a fact exists only in someone's head, it is a single point of failure.
The knowledge base is how a 5-person company behaves like a 50-person one.

## 12.6 Agent ecosystem

**Design:** a small number of bounded agents with clear charters, not an unbounded
swarm.

| Agent | Charter | May do autonomously | May never do |
|---|---|---|---|
| **Triage** | Classify and route every inbound lead | Classify, tag, draft response, write to leads record | Send externally without approval |
| **Research** | Assemble briefs from internal + approved external sources | Draft briefs with citations | Publish, assert unsourced claims |
| **Delivery assist** | Draft tests, docs, status notes from repo state | Draft into review | Merge to main, deploy |
| **Program assist** | Flag at-risk participants, draft mentor notes | Flag + draft | Contact participants, change evaluations |
| **Finance assist** | Draft variance notes, flag anomalies | Draft + flag | Move money, issue invoices |
| **Knowledge** | Answer internal questions with citations | Answer with citations | Answer without citations, improvise |
| **Growth assist** | Draft content, check voice, suggest experiments | Draft into review | Publish, change live experiments |

**Orchestration rules:**
- One DRI per agent (§5.2): a named human who owns its outputs.
- Agents escalate by default when confidence is low or stakes are high.
- Every agent action that touches external parties requires approval until a measured
  zero-error run justifies a change — and that change is a one-way door (§5.1).
- Agent registry (`/api/v1/agents`) is the inventory: charter, owner, model, tools,
  permissions, review date. An unregistered agent does not run.

## 12.7 AI governance checklist

- [ ] Data classification done before any tool connects to a data source
- [ ] Approved model/tool list maintained; nothing connects ad hoc
- [ ] Human approval gate defined for every external-facing output
- [ ] Audit logging on for every agent mutation
- [ ] Cost per workflow tracked; an automation costing more than the manual work is cut
- [ ] Bias/fairness review for anything touching hiring or evaluation
- [ ] Off-boarding: access revoked when a person or agent is retired
- [ ] Quarterly review of every agent's charter and error rate

---

# SECTION 13 — Global Expansion System

Expansion is **evidence-gated**, exactly like `/solutions` and capability pages in the
brand audit: a market is entered when demand is demonstrated, not when ambition
demands it. The sequence is India → Asia → Global, and each phase has a locked
condition.

## 13.1 Phase 0 — India (now)

**Objective:** make the home market so obviously worked that expansion is a
distribution question, not a product question.

| Workstream | Action |
|---|---|
| Delivery standard | One engineering standard, documented and enforced (already the group's claim) |
| Proof | Permissioned case studies and credentials via `/verify` (§11.5 of the Bible) |
| Pipeline | Enterprise + education demand in India, tracked through the single leads door (§8.1) |
| Operations | Compliance calendar, statutory obligations, accountant engaged (§10.6) `[VERIFY]` |
| Brand | One identity, one voice, already shipped |
| Team | Hired against triggers (§4), not ahead of them |

**Exit condition for Phase 1:** sustained demand signals — consecutive quarters of
pipeline that delivery cannot absorb alone, **or** explicit inbound from an
international client, **or** a partner channel in another market. All three are
measurable in the existing pipeline data.

## 13.2 Phase 1 — Asia

**First move: serve international demand from India before establishing anything
overseas.** Delivery is location-flexible; offices are not required to sell abroad.

| Step | Detail | Gate |
|---|---|---|
| 1 | Internationalize the commercial surface: pricing display, timezone-aware comms, English-first contracts | Inbound international inquiry exists |
| 2 | Timezone operating rhythm: overlap hours, async-first standups, written decisions (already the culture) | Team size supports it (§4) |
| 3 | Legal/tax structure for foreign invoicing, transfer pricing, and contracts | Counsel engagement `[VERIFY]` |
| 4 | Reference customers in target market, via delivery from India | ≥2 delivered engagements with permissioned proof |
| 5 | Only then: partner office, representative, or entity — cheapest structure first | Sustained regional pipeline, not a single deal |
| 6 | Regional lead hire when a region carries its own P&L | §4.6 triggers |

**Asia sequence logic:** start where the language, contract style, and buyer behaviour
are closest to what already works — then expand adjacency by adjacency, not by map
distance.

**Prohibited at this phase:** hiring ahead of signed regional revenue; building a
local product variant before local demand is proven; entering a market on a single
deal's promise.

## 13.3 Phase 2 — Global

**Objective:** become multi-market with one standard — not four local brands.

| Workstream | Action |
|---|---|
| Legal entities | Entity structure per jurisdiction on counsel advice `[VERIFY]`; substance matches form |
| Compliance | GDPR-equivalent obligations for any EU/UK data, security review, incident response (§3.8) |
| People | Regional leads with P&L; employment law per jurisdiction; one global band structure with regional indices |
| Delivery | Follow-the-sun only when quality holds; otherwise follow-the-client — quality first, always |
| Brand | One identity system globally (Brand Bible §12.5 "what never changes"); no regional logo variants |
| Finance | Multi-currency treasury, hedging policy, consolidated reporting (§10.6) |
| Culture | The standard travels with documents and people, not with slogans — onboarding in every region teaches the same five documents (§6.5) |

**Exit condition to call it "global":** operations in ≥3 regions, each with a named
lead, a local compliance owner, and permissioned proof of work — measured, not claimed.

## 13.4 What must be true before any phase unlocks

| Prerequisite | Phase 1 | Phase 2 |
|---|---|---|
| Home market profitable or credibly funded | Required | Required |
| Delivery standard documented and enforced | Required | Required |
| Proof assets permissioned and published | Required | Required |
| Compliance calendar current | Required | Required |
| Pipeline evidence of cross-border demand | Required | Required |
| Regional lead identified (not yet hired) | Required | Required |
| Legal/tax structure counsel-approved | Required | Required |
| Local entity established | Not required | Required |
| Local language capability | Not required | Required for the region |

**The rule:** no phase begins on enthusiasm. Every unlock has a number or a document
attached, reviewed at the QBR (§1.6) alongside everything else.

## 13.5 Expansion risk register

| Risk | Mitigation |
|---|---|
| Quality dilution while scaling | The standard is a governed artifact with owners (§4.6); gates never relax for geography |
| Cash burn from premature offices | Remote-first until a local P&L justifies a lease; lease is a one-way door (§5.1) |
| Founder time collapse across timezones | Async-first by design (§3.2); regional leads own their region's clock |
| Compliance failure in a new jurisdiction | Counsel before commitment, compliance calendar per region, no exceptions |
| Brand fragmentation | One identity system; regional variants prohibited (Brand Bible §12.5) |
| Cultural misread in messaging | Local review of any market-specific copy against the voice rules; no translation without voice review |

---

# Appendix A — Meeting templates

**Weekly division note (one page):**

```
DIVISION: ______   WEEK OF: ______   OWNER: ______

1. MOVEMENT (5 numbers vs last week)
   - ______  - ______  - ______  - ______  - ______

2. SHIPPED / COMPLETED (facts)
   -

3. STUCK (item · owner · age)
   - ______ · ______ · ____ days

4. NEXT WEEK — THREE COMMITMENTS
   1.
   2.
   3.

5. ASK (max 1)
   -
```

**Decision log entry:**

```
DATE: ______   DRI: ______   CLASS: one-way / two-way / standing
DECISION:
CONTEXT (2 lines):
COUNTER-ARGUMENT CONSIDERED (1 line, who):
REVERSIBLE UNTIL: ______
OWNER OF EXECUTION: ______   REVIEW DATE: ______
```

---

# Appendix B — Hiring scorecard template

```
ROLE: ______________________   TEAM: ____________   BAND: ______
HIRING MANAGER: ____________   OPENED: ____________

MISSION OF THE ROLE (one sentence — what this role exists to change)
-

OUTCOMES IN 12 MONTHS (3–6, measurable)
1.
2.
3.

COMPETENCIES (4–6, with observable behaviours)
| Competency | Looks like | Looks like NOT |
|-----------|------------|-----------------|
|           |            |                |

MUST-HAVES vs NICE-TO-HAVES
Must:
Nice:

INTERVIEW PLAN (who asks what; no overlap)
| Round | Interviewer | Questions | Scale |
|-------|------------|-----------|-------|
|       |            |           |       |

SCORECARD RETURNED BY (independent, before debrief)
| Interviewer | Score 1–5 | Evidence | Hire/No-hire |
|-------------|-----------|----------|--------------|

DECISION: ______   DATE: ______   OFFER APPROVED BY: ______
```

---

# Appendix C — Decision memo template (one-way doors)

```
TITLE: ______________________   DATE: ______   DRI: ______

1. THE DECISION (one sentence)
2. WHY NOW (what changes if we wait a quarter)
3. OPTIONS (≥2, with trade-offs)
4. RECOMMENDATION + REASONING
5. WHAT WOULD MAKE THIS WRONG (the strongest counter-argument, in writing)
6. IRREVERSIBILITY: what exactly cannot be undone, and the cost
7. FINANCIAL IMPACT: one-time / recurring / sizing
8. SECOND READER: ______   COOLING PERIOD ENDS: ______
9. APPROVAL: ______
```

---

# Appendix D — Metric dictionary (starter set)

| Metric | Formula | Owner | Cadence | Source |
|---|---|---|---|---|
| Runway | Cash ÷ weekly net burn | Founder | Weekly | Bank + forecast |
| Net burn | Out − in, weekly | Founder | Weekly | 13-week forecast |
| Pipeline coverage | Qualified pipeline ÷ quarterly target | Sales | Weekly | Leads records |
| Win rate | Won ÷ (Won + Lost) | Sales | Monthly | Leads records |
| Sales cycle | Qualified → signature, median days | Sales | Monthly | Leads records |
| ACV | Won value ÷ won count | Sales | Monthly | Contracts |
| DSO | Avg days invoice → cash | Finance | Monthly | Accounting |
| Gross margin | (Rev − direct cost) ÷ rev | Finance | Monthly | P&L |
| Utilization | Assigned ÷ capacity hours | Technology | Weekly | Delivery tracking |
| Delivery cycle | Start → production, median days | Technology | Weekly | Release log |
| On-time delivery | On-date ÷ total | Technology | Monthly | Project records |
| Defect escape | Prod bugs ÷ releases | Technology | Monthly | Issue tracker |
| Completion rate | Completed ÷ enrolled | Education | Monthly | Program records |
| Ship rate | Projects shipped ÷ assigned | Education | Monthly | Program records |
| Mentor ratio | Mentees ÷ mentors | Education | Weekly | Program records |
| Qualified leads sourced | Leads reaching Qualified by source | Marketing | Monthly | Leads records |
| Non-branded share | Non-branded ÷ total impressions | Marketing | Monthly | Search Console |
| Experiment velocity | Decided experiments ÷ month | Marketing | Monthly | Experiment log |
| Time to first value | Day 0 → first visible increment | Delivery | Per project | Onboarding log |
| Founder time split | Hours by category (§1.4) | Founder | Weekly | Calendar review |

---

# Appendix E — 90-day activation plan

Nothing in this document should be switched on at once. Sequence it.

**Days 1–30 — Survive and see**

| Week | Switch on |
|---|---|
| 1 | Daily founder review (3 numbers) · 13-week cash forecast · weekly note format |
| 2 | Leads as the single intake door with intent routing and SLA · decision log |
| 3 | Weekly division note (start with one division) · metric dictionary baseline collection |
| 4 | Founder time split tracking · first MBR with the numbers that exist |

**Days 31–60 — Standardize**

| Week | Switch on |
|---|---|
| 5 | Hiring scorecard + structured interviews for any open role · proposal template |
| 6 | Delivery definition of done and four-gate enforcement if not already running · client onboarding checklist |
| 7 | Project prioritization table with kill dates · idea inbox with monthly triage |
| 8 | Second MBR · first forecast-vs-actual review · first automation candidate picked (§12.3 #1) |

**Days 61–90 — Compound**

| Week | Switch on |
|---|---|
| 9 | First QBR: OKRs graded, next set locked, kill list published |
| 10 | Education workflow stages with SLAs · screening scorecards live |
| 11 | Marketing publishing system live: cadence, pillars, measurement on `/admin/analytics` |
| 12 | First case study attempt (permission-first) · automation #1 measured for time saved |

**Day 90 review:** what produced its stated output, what did not, what gets killed.
This document is corrected the same week — an operating system that is not revised
from evidence becomes a ceremony.

---

## Governance of this document

| Field | Rule |
|---|---|
| Owner | Founder |
| Review cadence | Quarterly, at the QBR |
| Change process | Written proposal, founder approval, same-day update |
| Conflict rule | This document vs the Brand Bible: brand rules win on voice/identity; this document wins on process. Neither overrides the law |
| Source of truth | If this document and the systems disagree, the systems win and this document is corrected |
| Unresolved items | `[VERIFY]` markers — statutory obligations, accountant engagement, legal entity structure — require counsel and are closed with a date recorded here |

**Standing decisions recorded:** division 2 operates as **Shribhuti Internships**
(shipped name; the Academy rename is a founder decision noted at the top of this
document). The proof gate, the banned vocabulary, and the four quality gates carry
from the brand system into every process here without exception.
