# SHRIBHUTI GROUP — Brand & Digital Strategy

**Prepared by:** Agency-level brand transformation team
**Status:** Approved for build
**Scope:** Full public-identity transformation of the existing property into the corporate website of a multi-business group.

---

## 1. Redesign Strategy

### The problem with the current property

The existing site is the website of a **software agency**: it sells services, internships, and pricing tiers. It reads as a capable studio — not as the parent company of a business group. Agency sites optimize for _inbound leads_. Group sites optimize for _belief_: belief that the institution is permanent, disciplined, and larger than any single product.

### The strategic move

We are not restyling an agency. We are changing the **category** the visitor files the company into:

|              | Before                    | After                                 |
| ------------ | ------------------------- | ------------------------------------- |
| Category     | AI software agency        | Diversified technology business group |
| Unit of sale | Projects & internships    | Divisions, capabilities, partnerships |
| Proof        | Client logos, metrics     | Structure, standards, long horizon    |
| Voice        | Enthusiastic, feature-led | Declarative, executive, editorial     |
| Feeling      | "They can build it"       | "They are building something big"     |

### Positioning statement

> **Shribhuti Group** is a technology-driven business group building intelligent solutions, practical talent, and industry innovation.

### The three-word spine

**Technology. Talent. Transformation.**
Every page maps to one of these three words. Technology → Shribhuti Technologies + Labs. Talent → Shribhuti Internships. Transformation → Shribhuti Ventures + the group's industrial platform ambition. Nothing ships that does not serve the spine.

### Strategic principles (non-negotiable)

1. **Restraint is the luxury signal.** One accent. Generous silence. No gradient theatrics.
2. **Structure over claims.** We show the shape of the group (divisions, standards, method) instead of unverifiable superlatives.
3. **Executive language.** Sentences are short, declarative, and survive being read aloud in a board room.
4. **No student, no agency, no internship-selling.** Talent content is framed as an industry-grade development platform.
5. **Every interaction is a proof point.** Motion, spacing, and typography carry the credibility that slogans used to fake.

---

## 2. Updated Sitemap

### Primary (indexable, in navigation)

| Route         | Page                    | Role in the narrative                                                  |
| ------------- | ----------------------- | ---------------------------------------------------------------------- |
| `/`           | **Home**                | Cinematic statement of intent — _Building What Comes Next._            |
| `/about`      | **Who We Are**          | Mission · Vision · Philosophy · founder · group principles             |
| `/companies`  | **Our Companies**       | Interactive ecosystem of the four divisions + future platform          |
| `/technology` | **Technology Services** | Six enterprise capabilities presented as products, not agency services |
| `/internships`  | **Education**           | Talent development platform — projects, readiness, portfolios, careers |
| `/labs`       | **Labs**                | Research, experiments, and ideas becoming businesses                   |
| `/ventures**  | **Ventures**            | Venture ecosystem, investment philosophy, industrial platform horizon  |
| `/contact`    | **Contact**             | Enterprise-first, luxury minimal inquiry surface                       |

### Utility (kept, unlinked from primary nav)

`/verify` (credential verification) · `/login` (internal) · `/legal/privacy` · `/legal/terms` · `/legal/dpa` · `/admin/*` · `/api/*`

### Retired (301 redirected to preserve search equity)

| Old route                                                                       | Destination               |
| ------------------------------------------------------------------------------- | ------------------------- |
| `/solutions`, `/agents`, `/automation`, `/platform/*`, `/security`, `/services` | `/technology`             |
| `/studio*`, `/blog`, `/changelog`                                               | `/labs`                   |
| `/projects`, `/pricing`                                                         | `/companies` → `/contact` |
| `/careers*`, `/careers/internship`, `/careers/bench`                            | `/internships`              |
| `/search`                                                                       | `/`                       |

---

## 3. Premium Copywriting (final voice)

**Hero**

> **Building What Comes Next.**
> Shribhuti Group creates intelligent technology, develops practical talent, and builds scalable ventures that solve real-world problems.
> `Start a project` · `Apply for an internship`

**Spine statement (home + about)**

> Technology. Talent. Transformation.
> Four divisions. One standard. A group built to compound capability across decades, not quarters.

**Divisions**

> **Shribhuti Technologies** — Intelligent systems for enterprises: AI, automation, software, integration.
> **Shribhuti Internships** — An industry-grade development platform where learning ends in shipped work.
> **Shribhuti Labs** — Research and product invention: the group's long-horizon exploration arm.
> **Shribhuti Ventures** — Founding and backing ventures that turn group capability into new enterprises.

**Voice rules enforced across every page**

- No "passionate", "cutting-edge", "revolutionize", "synergy", "world-class", "disrupt".
- No exclamation marks. No emoji. No first-person plural emotional claims ("we're excited").
- Claims are structural ("four divisions", "one engineering standard") or methodological ("we ship to production first").
- Every section headline is a complete, confident thought — never a label.

---

## 4. UI Improvements

- **Editorial grid over card soup.** Home and division pages use a numbered index (01–04) with hairline rules — the language of annual reports and Porsche configurators, not SaaS templates.
- **Type as the hero.** Display headlines run to `clamp(3.25rem → 8rem)` with −0.045em tracking; a single italic serif word (Instrument Serif) provides the editorial accent.
- **Restrained surfaces.** Cards drop the glass/glow treatment for graphite panels with 1px hairlines and a single inset highlight.
- **Primary CTA inversion.** Platinum button on deep black (dark mode) / ink button on gallery white (light mode) — the Apple and Maybach pattern.
- **Quiet chrome.** Header collapses to a hairline + blur; mega menu becomes a two-column index with descriptions instead of icon tiles.
- **Numbers set in tabular figures** everywhere metrics appear.
- **One accent at a time.** Electric blue appears only on: focus states, active indicators, links on hover, and status dots.

## 5. UX Improvements

- **Narrative sequencing:** Hero → spine statement → division index → capability grid → operating principles → founder vision → CTA. Trust is built structurally before any ask.
- **Two clear paths** on every page: _explore the group_ (Companies) and _engage the group_ (Start a project).
- **Mega menu as orientation device:** visitors instantly see the group shape without scrolling.
- **Division cross-linking:** every division page links sideways (Technology ↔ Education ↔ Labs ↔ Ventures) so the ecosystem is felt, not just claimed.
- **Form as qualification:** contact form asks for organization and intent (enterprise / talent) so inquiries route correctly on first touch.
- **Reduced-motion parity, keyboard parity, AA contrast** preserved from the existing accessibility foundation.

## 6. Brand Improvements

- **Name architecture clarified:** parent = **SHRIBHUTI GROUP**; divisions = Shribhuti Technologies / Education / Labs / Ventures. The wordmark always carries the `GROUP` descriptor in tracked small caps.
- **Infinity mark:** a single continuous-line lemniscate that also reads as an S — mathematically mirrored, legible at 24px, and rendered with `currentColor`. Source lockups and usage rules live at `/brand`.
- **Domain of voice:** from vendor language to institution language ("the group", "the standard", "the horizon").
- **Founder presence:** Manikanta Suryasai Sunkara appears once, on Who We Are, as author of the vision — not as a team photo caption.
- **Naming discipline:** no product codenames, no "v4" badges, no release-note theater on the homepage.

## 7. Visual Direction

**Palette (restrained, three neutrals + two accents)**

| Role                                  | Token                                   | Value                                |
| ------------------------------------- | --------------------------------------- | ------------------------------------ |
| Ink Black (canvas)                    | `--token-canvas`                        | `#0B0B0F`                            |
| Midnight (surface)                    | `--token-surface`                       | `#0F1016`                            |
| Graphite (raised)                     | `--token-surface-raised`                | `#16171E`                            |
| Warm Ivory (foreground / accent)      | `--token-foreground` / `--token-accent` | `#F7F3EA`                            |
| Champagne (single accent)             | `--token-iris`                          | `#C9A96E` (dark) · `#7A5A24` (light) |
| Warm Ivory (light canvas)             | `--token-canvas`                        | `#F7F3EA`                            |

Functional colors (success/warning/danger) remain for status only — never decoration.

**Typography**

- **Inter** (variable, self-hosted via `next/font`) — all UI, headlines, body. Weight 300–700, optical tracking.
- **Instrument Serif Italic** — exactly one editorial accent per display headline ("Comes _Next_.", "Technology. Talent. _Transformation._").
- **JetBrains Mono / ui-monospace** — indices (`01`), labels, data.
- Scale: fluid `clamp()` ramp already in tokens; headlines balance-wrap; body never exceeds 68 characters per line.

**Composition**

- Full-bleed hairline rules as section separators (annual-report language).
- Numbered index rows with hover wash instead of icon-card grids.
- Vertical rhythm `--section-gap: clamp(5.5rem → 11rem)` — luxury is mostly whitespace.

## 8. Motion Direction

- **LCP-first hero:** no first-load entrance work. The identity mark draws once over 1.6s in the hero/loader and never loops.
- **Parallax:** hero content and plate drift subtly on scroll, disabled under reduced motion.
- **Scroll reveals:** `blur-in → rise` below the fold through one idle-initialized IntersectionObserver; initial-viewport content is never hidden and replayed.
- **Hover grammar:** rows wash left→right, arrows translate 4px, borders brighten one step, cards lift 2px — all `140–320ms`, all disabled under `prefers-reduced-motion`.
- **Page transitions:** existing blur/opacity crossfade retained (0.35s) — continuity without spectacle.
- **What we removed:** particle fields, ping loops, gradient text sweeps, bouncing badges. Nothing blinks. Nothing loops in the periphery.

## 9. Component Architecture

```
src/
├── lib/site.ts                  # Single source of truth: brand facts, contacts, socials
├── config/navigation.ts         # Header mega menu + footer columns (typed)
├── components/
│   ├── layout/
│   │   ├── logo.tsx             # SVG monogram + stacked wordmark (no image asset)
│   │   ├── header.tsx           # Sticky hairline header, mega index, mobile drawer
│   │   └── footer.tsx           # Group / Divisions / Connect / Legal columns
│   ├── sections/                # Page compositions
│   │   ├── hero.tsx             # Cinematic home hero (client, framer-motion)
│   │   ├── divisions-index.tsx  # Numbered editorial division rows
│   │   ├── capability-grid.tsx  # Enterprise capability tiles
│   │   ├── group-cta.tsx        # Closing CTA band
│   │   └── ...                  # statement, principles, vision, contact form
│   └── ui/                      # Design system primitives (Section, Reveal,
│                                # Container, Badge, Button, Input, JsonLd…)
├── app/(marketing)/             # One folder per page in the sitemap
└── styles/tokens.css            # Palette, type, motion, elevation tokens
```

**Rules:** pages compose; they never invent tokens. All copy lives in the page (no CMS yet). All motion respects `useReducedMotion`. All sections are server components except where interaction is required.

## 10. Implementation Roadmap

| Phase  | Work                                                                                                                                               | Status     |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| **P0** | Brand foundation: tokens, palette, typography, `site.ts`, logo, navigation, header, footer, metadata, favicon                                      | This build |
| **P1** | Home rebuild — cinematic hero, spine statement, division index, capabilities, principles, vision, CTA                                              | This build |
| **P2** | Core pages: Who We Are, Our Companies, Technology, Education, Labs, Ventures, Contact                                                              | This build |
| **P3** | Sitemap/robots/manifest, 301 retirement of agency routes, removal of chat widget & WebGL background (Lighthouse)                                   | This build |
| **P4** | Test suite alignment (e2e, visual baselines), lint/typecheck/build green                                                                           | This build |
| **P5** | Post-launch: OG image art direction, division sub-brands, Careers/Press pages, structured data for `Organization` + `Corporation`, A/B on hero CTA | Next       |
| **P6** | Content ops: case-study format for Labs/Ventures, investor one-pager, newsletter/insights spine                                                    | Next       |

### Success criteria

- Lighthouse 100/100 performance & accessibility on Home, Companies, Technology.
- Zero references to agency positioning (pricing, internship selling, service menu) in the primary navigation.
- A first-time visitor can name the four divisions and the group's purpose within 8 seconds of landing.
