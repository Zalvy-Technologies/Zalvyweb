import { Cpu, GraduationCap, Workflow } from "lucide-react";

import { FeatureGrid } from "@/components/layout/page-primitives";
import { Section } from "@/components/ui/section";

const PILLARS = [
  {
    title: "AI Software",
    description:
      "AI-powered software and products for businesses and individuals, engineered for real operations.",
    icon: Cpu,
  },
  {
    title: "Automation",
    description:
      "Intelligent automation that removes repetitive work while keeping people in control.",
    icon: Workflow,
  },
  {
    title: "Virtual Internships",
    description:
      "Real projects and mentorship for students, with experience employers can verify.",
    icon: GraduationCap,
    action: { label: "Apply for an internship", href: "/internships" },
  },
];

/** The three things the group does, using the existing section/grid primitives. */
export function Pillars() {
  return (
    <Section
      id="what-we-do"
      eyebrow="What We Do"
      title="Intelligence, applied with precision."
      description="Three offerings for two audiences: software for business, and verifiable experience for students."
      rhythm="compact"
    >
      <FeatureGrid items={PILLARS} />
    </Section>
  );
}
