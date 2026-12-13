/**
 * SHRIBHUTI GROUP — site-wide metadata & brand facts.
 * Single source of truth for SEO, Open Graph, Schema.org, and footer references.
 */
export const site = {
  name: "SHRIBHUTI GROUP",
  legalName: "Shribhuti Group",
  tagline: "Building What Comes Next.",
  description:
    "Shribhuti Group is a premium technology and education company building AI software and intelligent automation for business, and virtual internships with real projects and mentorship for students.",
  locale: "en_US",
  themeColor: "#0B0B0F",
  themeColorLight: "#F7F3EA",
  founder: "Manikanta Suryasai Sunkara",
  contact: {
    email: "hello@shribhuti.com",
    enterprise: "partners@shribhuti.com",
    education: "talent@shribhuti.com",
    phone: "+91 7893356284",
  },
  social: {
    x: "https://x.com/shribhuti",
    linkedin: "https://www.linkedin.com/company/shribhuti",
    github: "https://github.com/shribhuti",
    youtube: "https://www.youtube.com/@shribhuti",
    instagram: "https://www.instagram.com/shribhuti/",
  },
  ogImage: "/og/shribhuti-og.png",
  twitterHandle: "@shribhuti",
} as const;

export type Site = typeof site;
