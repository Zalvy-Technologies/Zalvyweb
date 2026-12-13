import { Building2, Compass, type LucideIcon } from "lucide-react";

import type { NavGroup, NavItem, NavCta } from "@/types/nav";
import { DIVISIONS } from "@/data/divisions";

export interface NavMega {
  label: string;
  href: string;
  groups: {
    label: string;
    items: { label: string; href: string; description: string; icon: LucideIcon }[];
  }[];
}

/**
 * SHRIBHUTI GROUP marketing navigation — a single typed structure shared
 * between the desktop header, the mobile drawer, and the footer.
 *
 * Information architecture mirrors the group itself: "The Group" is the
 * mega-menu directory (divisions + company links), and the bar carries the
 * four division routes at category level (Capabilities, Talent Programs,
 * Labs, Ventures). Every label maps to a real, indexable route — nothing
 * in this file may point at a redirect.
 */
export const megaNav: NavMega[] = [
  {
    label: "The Group",
    href: "/about",
    groups: [
      {
        label: "Divisions",
        items: DIVISIONS.map((division) => ({
          label: division.name,
          href: division.href,
          description: division.headline,
          icon: division.icon,
        })),
      },
      {
        label: "Company",
        items: [
          {
            label: "Who We Are",
            href: "/about",
            description: "Mission, vision, philosophy, and founder.",
            icon: Compass,
          },
          {
            label: "Our Companies",
            href: "/companies",
            description: "The full ecosystem at a glance.",
            icon: Building2,
          },
        ],
      },
    ],
  },
];

/** Top-level paths that appear as simple inline links. */
export const navRoutes: NavItem[] = [
  { label: "Technology", href: "/technology" },
  { label: "Internships", href: "/internships" },
  { label: "Labs", href: "/labs" },
  { label: "Ventures", href: "/ventures" },
  { label: "Insights", href: "/insights" },
];

/** CTA cluster rendered at the header tail. */
export const navCtas: NavCta[] = [
  { label: "Partner With Us", href: "/contact", variant: "primary" },
];

/** Footer navigation grouped by column. */
export const footerNav: NavGroup[] = [
  {
    label: "Group",
    items: [
      { label: "Who We Are", href: "/about" },
      { label: "Our Companies", href: "/companies" },
      { label: "Capabilities", href: "/technology" },
      { label: "Insights", href: "/insights" },
      { label: "Brand", href: "/brand" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    label: "Divisions",
    items: DIVISIONS.map((division) => ({ label: division.name, href: division.href })),
  },
  {
    label: "Engage",
    items: [
      { label: "Partner With Us", href: "/contact" },
      { label: "Apply for an internship", href: "/internships" },
      { label: "Credential Verification", href: "/verify" },
      { label: "Ventures & Investment", href: "/ventures" },
    ],
  },
  {
    label: "Legal",
    items: [
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
      { label: "Data Processing (DPA)", href: "/legal/dpa" },
    ],
  },
];
