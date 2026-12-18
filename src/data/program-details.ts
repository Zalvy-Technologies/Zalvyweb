/**
 * SHRIBHUTI GROUP — confirmed program details for `/internships`.
 *
 * This file is deliberately empty. It follows the same fail-closed rule as
 * `src/data/proof.ts`: the page renders only what is here, and the details
 * section does not exist at all while this array is empty. Unconfirmed
 * operational facts — duration, cohort dates, eligibility, selection
 * criteria, mentor assignments, fees, stipends, openings — are never
 * published as "pending" labels on a public surface, because a page that
 * lists what it does not know reads as unfinished, and a placeholder is
 * not a service.
 *
 * Qualification rule before anything enters this array: the program team
 * has confirmed the value, in writing, and it will still be true on the
 * day it ships. Estimated dates, ranges, and "to be announced" values do
 * not qualify — the value must survive an applicant asking where it
 * came from.
 */

/** One confirmed operational fact, stated exactly as the program team confirmed it. */
export interface ProgramDetail {
  /** What the value describes — e.g. "Program duration". */
  label: string;
  /** The confirmed value — a date, a rule, a figure. */
  value: string;
}

/** Confirmed program details — empty until the program team confirms them. */
export const PROGRAM_DETAILS: ProgramDetail[] = [];
