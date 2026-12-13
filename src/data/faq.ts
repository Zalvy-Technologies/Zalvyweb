/**
 * SHRIBHUTI GROUP FAQs — single source for visible questions and their
 * `FAQPage` schema.
 *
 * The rule is one source per surface: the page renders these items and the
 * same array feeds `faqSchema`, so structured data can never drift from the
 * copy a visitor actually reads (a Google rich-result requirement, and the
 * honest thing besides).
 *
 * Voice rules apply verbatim: every answer must be something the rest of
 * the site already does — no aspirational promises, no banned adjectives.
 */

export interface FaqItem {
  question: string;
  answer: string;
}

/** `/contact` — doubts that form at the point of commitment. */
export const CONTACT_FAQ: FaqItem[] = [
  {
    question: "How quickly will I hear back?",
    answer:
      "Every inquiry receives a response within one business day — from a person who can act on it, not an autoresponder.",
  },
  {
    question: "Who reads my message?",
    answer:
      "Messages are routed to the desk that owns the topic — enterprise deployments, partnerships, talent programs, or ventures — so the reply comes from someone who can decide, not someone who forwards.",
  },
  {
    question: "What should I include to get a useful reply?",
    answer:
      "The outcome you are working toward, your timeline, and what is already in place. A specific brief gets a specific answer.",
  },
  {
    question: "Do you work with institutions as well as enterprises?",
    answer:
      "Yes. Colleges and training institutions engage the education division for program partnerships — through the same form, with the same one-business-day response.",
  },
  {
    question: "Can I verify a credential the group has issued?",
    answer:
      "Yes. Every credential can be checked at the public verification page — no account, and no request to the issuing team.",
  },
];

/** `/internships` — the questions prospective interns actually ask. */
export const INTERNSHIP_FAQ: FaqItem[] = [
  {
    question: "Is this a virtual internship?",
    answer:
      "Yes. The internship is virtual and project-based. You build useful work with mentorship rather than watching a sequence of tutorials.",
  },
  {
    question: "Which tracks are available?",
    answer:
      "AI/ML, Web, Data, and Automation. Each track is centered on a real project and a reviewable outcome.",
  },
  {
    question: "Will I receive mentorship?",
    answer:
      "Yes. Mentorship covers scope, implementation, and review, so you develop judgment as well as working software.",
  },
  {
    question: "What can I show an employer?",
    answer:
      "A real project you can present and defend, plus a credential with a verification QR that anyone can check on the public verification page.",
  },
  {
    question: "How long is the program, and how do I apply?",
    answer:
      "Duration, cohort dates, eligibility, selection criteria, and current openings are marked NEEDS OWNER CONFIRMATION on this page. You can register your interest through the internship application link without being promised a place.",
  },
];

/** Backwards-compatible alias while older documents refer to Education. */
export const EDUCATION_FAQ = INTERNSHIP_FAQ;

/** `/technology` — the questions enterprises ask before a deployment. */
export const TECHNOLOGY_FAQ: FaqItem[] = [
  {
    question: "How does an engagement start?",
    answer:
      "With one system. Engagements begin with a single workflow or an architecture review — scoped, observed, and proven in production before anything scales.",
  },
  {
    question: "What are the three phases of an engagement?",
    answer:
      "Understand, Build, Operate. An architecture review maps every system and failure mode first, the first deploy is minimal and observed, and documentation and handover ship as part of the delivery.",
  },
  {
    question: "Which capabilities does the division deliver?",
    answer:
      "AI systems, workflow automation, enterprise software, data intelligence, cloud solutions, and business integration — each stated with the business outcome it moves.",
  },
  {
    question: "What ships with every system?",
    answer:
      "The same four controls on every build: traces and cost lines on every workflow and model call, least-privilege access with audit trails, infrastructure and model spend attributed to the process that incurred it, and written architecture decisions your team can operate from.",
  },
  {
    question: "How is an engagement judged?",
    answer:
      "By what the system does in production. Demonstrations do not count — production is the proof, and staging is not.",
  },
];

/** `/labs` — what the lab is for and how ideas move through it. */
export const LABS_FAQ: FaqItem[] = [
  {
    question: "What is Labs for?",
    answer:
      "Answering one question honestly: is this worth building? The answer decides whether an idea ships, pivots, or stops.",
  },
  {
    question: "How do ideas move through the lab?",
    answer:
      "Explore, Validate, Spin out. Small teams run cheap experiments first, prototypes meet real users and real constraints next, and only what proves itself becomes product.",
  },
  {
    question: "What does an idea have to prove to graduate?",
    answer:
      "Three tests: repeatability without its inventor in the room, unit economics that make sense at scale, and defensibility — the group is better at it because it exists.",
  },
  {
    question: "Does Labs take outside collaborations?",
    answer:
      "Yes — research collaborations, prototype commissions, and ideas with evidence behind them. Experiment first, capital second.",
  },
];

/** `/ventures` — how ventures form and what they must meet. */
export const VENTURES_FAQ: FaqItem[] = [
  {
    question: "How does a venture begin?",
    answer:
      "Where the group already has an edge — systems it has proven, talent it has trained, and markets it understands from the inside. Ventures source, found, and scale on that base.",
  },
  {
    question: "What does a venture inherit on day one?",
    answer:
      "A working group: engineering standards, operating systems, and people who have built together before. What it earns is its own market, its own team, and its own right to exist.",
  },
  {
    question: "What do you look for?",
    answer:
      "Four filters — operational weight, structural advantage, teams measured by what they have delivered, and economics that compound with capability rather than spend.",
  },
  {
    question: "Do ventures stay independent?",
    answer:
      "Independence is the point. Each venture runs as its own company, with the group as backer, partner, and long-term home.",
  },
];

/** `/companies` — how the four divisions fit together. */
export const COMPANIES_FAQ: FaqItem[] = [
  {
    question: "How many divisions does the group have?",
    answer:
      "Four — Shribhuti Technologies, Shribhuti Internships, Shribhuti Labs, and Shribhuti Ventures — each owning a discipline, all held to one engineering standard.",
  },
  {
    question: "Why does the group exist as a group?",
    answer:
      "The divisions feed each other. Capability built in one becomes advantage for the next — technology, talent, and venture formation compound instead of compete.",
  },
  {
    question: "Where does a conversation start?",
    answer:
      "One place for every engagement type — enterprise partnership, investment, education, or venture collaboration — through the same contact form, with a response within one business day.",
  },
];

/** `/about` — the questions behind the group itself. */
export const ABOUT_FAQ: FaqItem[] = [
  {
    question: "What is Shribhuti Group?",
    answer:
      "A technology-driven business group — four divisions held to one engineering standard: intelligent systems, practical talent, and ventures designed to scale.",
  },
  {
    question: "What governs the group's decisions?",
    answer:
      "Three words: Technology. Talent. Transformation. Every division, every build, and every hire answers to that spine — if it does not serve one of the three, it does not ship.",
  },
  {
    question: "How do businesses and students engage differently?",
    answer:
      "Businesses start a project for AI software or intelligent automation. Students apply for a virtual internship with real projects and mentorship. Both use the same contact form with the topic preselected.",
  },
  {
    question: "How is one standard applied across four divisions?",
    answer:
      "Every engagement runs the same three phases, and every build ships with the same four controls — regardless of size or division.",
  },
];
