import { Cpu, FlaskConical, GraduationCap, Rocket, type LucideIcon } from "lucide-react";

export type DivisionKey = "technology" | "internships" | "labs" | "ventures";

export interface Division {
  key: DivisionKey;
  index: string;
  name: string;
  shortName: string;
  headline: string;
  mandate: string;
  body: string;
  capabilities: string[];
  href: string;
  cta: string;
  icon: LucideIcon;
}

/**
 * The group's division cards and directory. Add a future venture here and the
 * homepage, companies page, division links, and navigation pick it up without
 * a layout or component change.
 */
export const DIVISIONS: Division[] = [
  {
    key: "technology",
    index: "01",
    name: "Shribhuti Technologies",
    shortName: "Technologies",
    headline: "AI software and intelligent automation for business.",
    mandate: "Build intelligent systems that businesses can operate with confidence.",
    body: "AI-powered software, products, and intelligent automation for businesses and individuals — engineered for production, with clear controls and human oversight.",
    capabilities: ["AI Software", "Automation", "Products", "Integration"],
    href: "/technology",
    cta: "Explore Technology",
    icon: Cpu,
  },
  {
    key: "internships",
    index: "02",
    name: "Shribhuti Internships",
    shortName: "Internships",
    headline: "Real projects. Real mentorship. Verifiable experience.",
    mandate: "Turn learning into experience that can be checked.",
    body: "Virtual internships and career-readiness programs for students, built around real projects, mentorship, and credentials that employers can verify.",
    capabilities: ["AI/ML", "Web", "Data", "Automation"],
    href: "/internships",
    cta: "Explore Internships",
    icon: GraduationCap,
  },
  {
    key: "labs",
    index: "03",
    name: "Shribhuti Labs",
    shortName: "Labs",
    headline: "Research that becomes product.",
    mandate: "Turn careful research into useful products.",
    body: "The group's exploration arm — prototypes, experiments, and product research where ideas are pressure-tested before they become ventures.",
    capabilities: ["Research", "Product Experiments", "Prototyping"],
    href: "/labs",
    cta: "Visit Labs",
    icon: FlaskConical,
  },
  {
    key: "ventures",
    index: "04",
    name: "Shribhuti Ventures",
    shortName: "Ventures",
    headline: "Future ventures, built on the same standard.",
    mandate: "Add new companies without adding new complexity.",
    body: "A growing group. Future ventures inherit the same systems, talent, and operating standard — and can be added to this directory without a redesign.",
    capabilities: ["Venture Formation", "Capital & Support", "Ecosystem Scaling"],
    href: "/ventures",
    cta: "Visit Ventures",
    icon: Rocket,
  },
];
