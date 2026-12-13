import { type ReactNode } from "react";

import { footerNav } from "@/config/navigation";
import { isContactHref } from "@/config/funnel";
import { site } from "@/lib/site";
import { Link } from "@/components/ui/link";
import { StageLink } from "@/components/ui/stage-link";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
  YouTubeIcon,
  type BrandIconProps,
} from "@/components/ui/brand-icons";

interface SocialLink {
  label: string;
  href: string;
  Icon: (props: BrandIconProps) => ReactNode;
}

const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
  { label: "X", href: site.social.x, Icon: XIcon },
  { label: "GitHub", href: site.social.github, Icon: GitHubIcon },
  { label: "YouTube", href: site.social.youtube, Icon: YouTubeIcon },
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
];

/**
 * SHRIBHUTI GROUP `Footer` — the group's colophon.
 *
 * Four quiet columns (Group · Divisions · Engage · Legal) over a single
 * structural line of legal + provenance. No newsletter grab, no chat bubble,
 * no urgency — institutions end pages the way annual reports end chapters.
 */
export function Footer() {
  return (
    <footer className="border-border bg-surface/30 relative mt-[var(--section-gap)] border-t">
      {/* Gallery light behind the footer; noninteractive, decorative. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-64 -translate-y-1/2 bg-[radial-gradient(ellipse_50%_100%_at_50%_0%,rgb(255_255_255/0.06),transparent_70%)] opacity-70"
      />

      <Container className="relative">
        {/*
          Mobile-safe gaps: the children span columns (`col-span-12` …), which
          turns this into a 12-column grid. A 48px column gap then needs 528px
          before any content fits, so below `md` the column gap drops to 16px
          (11 × 16 = 176px) and the row gap stays 48px. At `md` and up the
          gap is the original 48px, so the desktop layout is untouched.
        */}
        <div className="grid gap-x-4 gap-y-12 py-16 md:gap-x-12 md:py-20">
          <div className="col-span-12 flex flex-col gap-4 md:col-span-5 lg:col-span-4">
            <Link href="/" aria-label="SHRIBHUTI GROUP — home" silentFocus>
              <Logo />
            </Link>
            <p className="t-body-sm t-muted max-w-xs">
              Intelligent technology. Practical talent. Ventures built to last.
            </p>
            <div className="mt-2 flex items-center gap-1">
              {socialLinks.map((social) => (
                <Link
                  key={social.href}
                  href={social.href}
                  external
                  aria-label={`Shribhuti Group on ${social.label}`}
                  className="text-foreground-muted hover:text-foreground hover:bg-surface-overlay inline-flex size-9 items-center justify-center rounded-md transition-colors"
                >
                  <social.Icon aria-hidden />
                </Link>
              ))}
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="col-span-12 grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-4 lg:col-span-8"
          >
            {footerNav.map((column) => (
              <div key={column.label} className="flex flex-col gap-3">
                <p className="text-overline t-subtle tracking-widest uppercase">{column.label}</p>
                <ul className="flex flex-col gap-2.5">
                  {column.items.map((item) => {
                    /*
                     * Stage-aware routing (Phase 6): footer conversion links
                     * resolve their `?intent=` from the current route, exactly
                     * like the header CTA. Navigation links stay plain.
                     */
                    const ItemLink = isContactHref(item.href) ? StageLink : Link;
                    return (
                      <li key={item.href}>
                        <ItemLink
                          href={item.href}
                          className="t-body-sm t-muted hover:text-foreground transition-colors"
                        >
                          {item.label}
                        </ItemLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <FooterColophon />
      </Container>
    </footer>
  );
}

function FooterColophon(): ReactNode {
  return (
    <div className="border-border flex flex-col gap-4 border-t py-8 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-6">
        <p className="t-caption t-subtle">
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
        <dl className="t-caption t-subtle flex flex-wrap gap-x-4 gap-y-1">
          <dt className="sr-only">Provenance</dt>
          <dd className="inline-flex items-center gap-1.5">
            <span
              aria-hidden
              className="bg-accent inline-flex size-1.5 rounded-full shadow-[0_0_8px_0_rgb(var(--token-accent))]"
            />
            AI software · Automation · Virtual internships
          </dd>
          <dd className="inline-flex items-center gap-1.5">
            <span
              aria-hidden
              className="inline-flex size-1.5 rounded-full bg-[rgb(var(--token-iris))] shadow-[0_0_8px_0_rgb(var(--token-iris))]"
            />
            Technology · Talent · Transformation
          </dd>
        </dl>
      </div>

      <div className="t-caption t-subtle flex flex-wrap gap-x-5 gap-y-1">
        <Link href="/legal/privacy" className="hover:text-foreground transition-colors">
          Privacy
        </Link>
        <Link href="/legal/terms" className="hover:text-foreground transition-colors">
          Terms
        </Link>
        <Link href="/legal/dpa" className="hover:text-foreground transition-colors">
          DPA
        </Link>
        <Link href="/verify" className="hover:text-foreground transition-colors">
          Verification
        </Link>
      </div>
    </div>
  );
}
