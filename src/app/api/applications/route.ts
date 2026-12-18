import { type NextRequest, NextResponse } from "next/server";

import { checkRateLimit } from "@/lib/security/rate-limit";
import { sanitizeText, sanitizeEmail } from "@/lib/security/sanitization";
import {
  validateEmail,
  validateName,
  validateMessage,
  validateEnum,
} from "@/lib/security/validation";
import { logAuditEvent } from "@/lib/security/audit-logger";
import { createErrorResponse } from "@/lib/security/api-error";
import { CSRF_COOKIE_NAME, CSRF_HEADER_NAME, verifyCsrfToken } from "@/lib/security/csrf";

export const runtime = "nodejs";

/**
 * POST /api/applications — internship applications (G5.3).
 *
 * Mirrors `/api/leads` exactly: per-IP rate limit, double-submit CSRF,
 * validation, sanitization, and one structured audit event per accepted
 * submission. The payload carries only what the applicant states — never
 * program facts (duration, cohorts, fees), none of which are confirmed
 * yet (G2.4 fail-closed gate). Delivery rides the same channel as leads:
 * the audit stream the program team reads.
 */
const ALLOWED_INTERESTS = ["ai-ml", "web", "data", "automation", "undecided"] as const;

function stringFormValue(body: FormData, key: string): string | null {
  const entry = body.get(key);
  if (entry === null) return null;
  if (typeof entry === "string") return entry;
  if (entry instanceof File) return entry.name;
  return null;
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const clientIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "127.0.0.1";
  const userAgent = request.headers.get("user-agent") ?? "unknown";

  // 1. Rate Limiting Check (5 requests / 60 seconds)
  const rateLimit = await checkRateLimit(`applications:${clientIp}`, {
    windowMs: 60 * 1000,
    maxRequests: 5,
  });

  if (rateLimit.limited) {
    logAuditEvent({
      eventType: "RATE_LIMIT_EXCEEDED",
      severity: "WARN",
      action: "submit_application",
      ip: clientIp,
      userAgent,
      details: { maxRequests: rateLimit.limit },
    });

    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429, headers: rateLimit.headers },
    );
  }

  // 2. Double-Submit CSRF Verification (if token is provided)
  const cookieCsrf = request.cookies.get(CSRF_COOKIE_NAME)?.value;
  const headerCsrf = request.headers.get(CSRF_HEADER_NAME);

  if (cookieCsrf && headerCsrf && !verifyCsrfToken(cookieCsrf, headerCsrf)) {
    logAuditEvent({
      eventType: "CSRF_VIOLATION",
      severity: "ERROR",
      action: "submit_application",
      ip: clientIp,
      userAgent,
    });

    return createErrorResponse({
      status: 403,
      code: "CSRF_INVALID",
      message: "CSRF verification failed.",
      ip: clientIp,
      action: "submit_application",
    });
  }

  // 3. Payload Parsing
  let rawName: string | null = null;
  let rawEmail: string | null = null;
  let rawInstitution: string | null = null;
  let rawInterest: string | null = null;
  let rawStatement: string | null = null;

  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    try {
      const json = (await request.json()) as Record<string, unknown>;
      rawName = typeof json.name === "string" ? json.name : null;
      rawEmail = typeof json.email === "string" ? json.email : null;
      rawInstitution = typeof json.institution === "string" ? json.institution : null;
      rawInterest = typeof json.interest === "string" ? json.interest : null;
      rawStatement = typeof json.statement === "string" ? json.statement : null;
    } catch {
      return createErrorResponse({
        status: 400,
        code: "INVALID_PAYLOAD",
        message: "Invalid JSON payload.",
        ip: clientIp,
        action: "submit_application",
      });
    }
  } else {
    try {
      const body = await request.formData();
      rawName = stringFormValue(body, "name");
      rawEmail = stringFormValue(body, "email");
      rawInstitution = stringFormValue(body, "institution");
      rawInterest = stringFormValue(body, "interest");
      rawStatement = stringFormValue(body, "statement");
    } catch {
      return createErrorResponse({
        status: 400,
        code: "INVALID_PAYLOAD",
        message: "Invalid form payload.",
        ip: clientIp,
        action: "submit_application",
      });
    }
  }

  // 4. Input Validation & Sanitization
  const nameResult = validateName(rawName, 2, 200);
  if (!nameResult.success || !nameResult.data) {
    return NextResponse.json(
      { error: "Name must be between 2 and 200 characters." },
      { status: 400 },
    );
  }

  const emailResult = validateEmail(rawEmail);
  if (!emailResult.success || !emailResult.data) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  const statementResult = validateMessage(rawStatement, 20, 8000);
  if (!statementResult.success || !statementResult.data) {
    return NextResponse.json(
      { error: "Statement must be between 20 and 8000 characters." },
      { status: 400 },
    );
  }

  // Optional: institution, when supplied, is validated to the same bounds
  // as a name. An empty value is simply absent — nothing is required here
  // beyond what the form marks required.
  let institution: string | undefined;
  if (rawInstitution?.trim()) {
    const institutionResult = validateName(rawInstitution, 2, 200);
    if (!institutionResult.success || !institutionResult.data) {
      return NextResponse.json(
        { error: "Institution must be between 2 and 200 characters." },
        { status: 400 },
      );
    }
    institution = sanitizeText(institutionResult.data);
  }

  // Optional: an empty interest means "not sure yet" is a valid answer the
  // form sends explicitly; a missing value is tolerated, an unknown one is
  // not — the allow-list keeps arbitrary strings out of the audit stream.
  let interest: string | undefined;
  if (rawInterest?.trim()) {
    const interestResult = validateEnum(rawInterest, ALLOWED_INTERESTS, "interest");
    if (!interestResult.success || !interestResult.data) {
      return NextResponse.json({ error: "Invalid area of interest." }, { status: 400 });
    }
    interest = interestResult.data;
  }

  const sanitizedName = sanitizeText(nameResult.data);
  const sanitizedEmail = sanitizeEmail(emailResult.data);
  const sanitizedStatement = sanitizeText(statementResult.data);

  // 5. Security Audit Event
  logAuditEvent({
    eventType: "APPLICATION_SUBMITTED",
    severity: "INFO",
    action: "submit_application",
    ip: clientIp,
    userAgent,
    details: {
      interest: interest ?? null,
      name: sanitizedName,
      email: sanitizedEmail,
      institution: institution ?? null,
      statementLength: sanitizedStatement.length,
    },
  });

  return NextResponse.json(
    { ok: true, message: "Application received." },
    {
      status: 200,
      headers: {
        ...rateLimit.headers,
        "Cache-Control": "no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
}
