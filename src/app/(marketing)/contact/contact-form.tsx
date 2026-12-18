"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Link } from "@/components/ui/link";
import { Reveal } from "@/components/ui/reveal";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Breadcrumb } from "@/components/layout/page-primitives";
import { csrfHeaders } from "@/lib/security/csrf-client";
import { site } from "@/lib/site";

const REASONS = [
  {
    value: "enterprise",
    label: "Enterprise deployment",
    hint: "AI systems, software, automation, integration",
  },
  {
    value: "partnership",
    label: "Partnership & alliances",
    hint: "Institutional, strategic, and channel partners",
  },
  {
    value: "education",
    label: "Talent & education",
    hint: "Programs, applications, college partnerships, hiring graduates",
  },
  {
    value: "ventures",
    label: "Ventures & investment",
    hint: "Founding, funding, and venture collaboration",
  },
  { value: "media", label: "Media & general", hint: "Press, speaking, and everything else" },
];

const CHANNELS = [
  {
    icon: Mail,
    label: "Partnerships",
    value: site.contact.enterprise,
    href: `mailto:${site.contact.enterprise}`,
  },
  { icon: Mail, label: "General", value: site.contact.email, href: `mailto:${site.contact.email}` },
  {
    icon: Mail,
    label: "Talent & Education",
    value: site.contact.education,
    href: `mailto:${site.contact.education}`,
  },
  {
    icon: Phone,
    label: "Direct",
    value: site.contact.phone,
    href: `tel:${site.contact.phone.replace(/\s/g, "")}`,
  },
];

interface FormData {
  name: string;
  email: string;
  company: string;
  reason: string;
  message: string;
}

const initialFormData: FormData = { name: "", email: "", company: "", reason: "", message: "" };

/**
 * CONTACT — luxury minimal, enterprise-first.
 *
 * One page, two columns: direct channels on the left, a single qualification
 * form on the right. Every inquiry carries an intent so it reaches the right
 * desk on the first hop — the group answers from the right division, not a
 * shared inbox.
 */
export function ContactForm() {
  /**
   * Stage-aware preselect (Phase 6): CTAs across the site append
   * `?intent=<stage>` to their `/contact` link, and the form opens with that
   * topic already chosen. The parameter is validated against the reason
   * allow-list — an unknown value leaves the field empty rather than
   * injecting an arbitrary string into the select. Read once on mount:
   * navigating between CTAs afterwards never overwrites what the visitor
   * has already typed.
   */
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState<FormData>(() => {
    const intent = searchParams.get("intent");
    const match = REASONS.find((option) => option.value === intent);
    return { ...initialFormData, reason: match ? match.value : "" };
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateForm = (): boolean => {
    const next: Partial<FormData> = {};
    if (!formData.name.trim()) next.name = "Name is required.";
    if (!formData.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      next.email = "Enter a valid email address.";
    if (!formData.reason) next.reason = "Select a topic.";
    if (!formData.message.trim()) next.message = "Message is required.";
    else if (formData.message.trim().length < 20)
      next.message = "Tell us a little more (20 characters minimum).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateForm()) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        // The proxy rejects any POST without the double-submit CSRF header.
        headers: { "Content-Type": "application/json", ...csrfHeaders() },
        body: JSON.stringify({
          intent: formData.reason,
          name: formData.name,
          email: formData.email,
          company: formData.company || undefined,
          message: formData.message,
        }),
      });
      if (response.ok) {
        setStatus("success");
        setFormData(initialFormData);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <>
      <Container className="pt-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Contact", href: "/contact", current: true },
          ]}
        />
      </Container>

      {/* ─── Minimal hero ─── */}
      <Container className="pt-14 pb-16 md:pt-20 md:pb-20">
        <div className="max-w-[44rem]">
          <Reveal animation="fade">
            <span className="t-eyebrow">Contact</span>
          </Reveal>
          <Reveal as="h1" delay={60} className="t-display-2 text-foreground is-balanced mt-5">
            Start the <em className="font-serif text-[1.06em] font-normal italic">conversation.</em>
          </Reveal>
          <Reveal
            as="p"
            delay={130}
            className="t-body-lg t-muted mt-6 max-w-[36rem] leading-[1.65]"
          >
            Enterprise partnerships, investment, education, or ventures — one form, routed to the
            right desk. A member of the group responds within one business day.
          </Reveal>
        </div>
      </Container>

      {/* ─── Channels + form ─── */}
      <Container className="pb-[var(--section-gap)]">
        <div className="grid grid-cols-12 gap-x-0 gap-y-8 lg:gap-12">
          {/* Left — direct channels */}
          <div className="col-span-12 lg:col-span-4">
            <Reveal animation="rise">
              <p className="t-overline text-foreground-muted mb-5">Direct Channels</p>
              <ul className="flex list-none flex-col p-0">
                {CHANNELS.map((channel) => (
                  <li key={channel.label} className="border-border border-t last:border-b">
                    <Link
                      href={channel.href}
                      className="group flex items-center gap-4 py-4 transition-colors duration-200"
                    >
                      <span className="text-foreground-muted group-hover:text-foreground transition-colors">
                        <Icon icon={channel.icon} size="sm" aria-hidden />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="t-caption t-subtle">{channel.label}</span>
                        <span className="t-body-sm text-foreground truncate">{channel.value}</span>
                      </span>
                      <Icon
                        icon={ArrowRight}
                        size="xs"
                        aria-hidden
                        className="text-foreground-decorative -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={90} animation="rise">
              <div className="border-border mt-10 border-t pt-6">
                <p className="t-overline text-foreground-muted mb-4">What Happens Next</p>
                <ol className="flex list-none flex-col gap-3 p-0">
                  {[
                    "Your note is routed to the division that owns it.",
                    "A person — not a bot — replies within one business day.",
                  ].map((step, i) => (
                    <li
                      key={step}
                      className="t-body-sm t-muted flex items-start gap-3 leading-snug"
                    >
                      <span className="t-num-tabular text-foreground-subtle font-mono text-xs tracking-widest">
                        0{i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border-border mt-8 flex items-start gap-3 border-t pt-6">
                <span className="text-foreground-muted mt-0.5">
                  <Icon icon={MapPin} size="sm" aria-hidden />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="t-caption t-subtle">Headquarters</span>
                  <span className="t-body-sm text-foreground">
                    India — building for global scale
                  </span>
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right — form */}
          <div className="col-span-12 lg:col-span-8">
            <Reveal delay={60} animation="rise">
              <div className="border-border bg-surface-raised/60 relative overflow-hidden rounded-3xl border p-7 md:p-10">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
                />

                {status === "success" ? (
                  <div className="flex min-h-[26rem] flex-col items-center justify-center gap-5 py-8 text-center">
                    <span
                      aria-hidden
                      className="bg-accent-subtle ring-accent/15 text-foreground inline-flex size-14 items-center justify-center rounded-full ring-1 ring-inset"
                    >
                      <Icon icon={CheckCircle2} size="lg" aria-hidden />
                    </span>
                    <h2 className="t-h3 text-foreground">We received your note.</h2>
                    <p className="t-body t-muted max-w-sm">
                      A member of the group will respond within one business day — from the desk
                      that owns your inquiry.
                    </p>
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setStatus("idle");
                      }}
                    >
                      Send another message
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      void handleSubmit(e);
                    }}
                    noValidate
                    // First interaction with the form counts as `contact_start`
                    // in the measurement pipe (pageview → start → lead).
                    data-analytics-event="contact_start"
                    className="flex flex-col gap-6"
                  >
                    <div>
                      <h2 className="t-h3 text-foreground">Tell us what you&rsquo;re building.</h2>
                      <p className="t-body-sm t-muted mt-2">
                        The more specific the brief, the sharper the first reply.
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        id="name"
                        label="Full name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(v) => {
                          handleChange("name", v);
                        }}
                        error={errors.name}
                        autoComplete="name"
                      />
                      <Field
                        id="email"
                        label="Work email"
                        type="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(v) => {
                          handleChange("email", v);
                        }}
                        error={errors.email}
                        autoComplete="email"
                      />
                    </div>

                    <Field
                      id="company"
                      label="Organization"
                      placeholder="Company, institution, or fund"
                      value={formData.company}
                      onChange={(v) => {
                        handleChange("company", v);
                      }}
                      autoComplete="organization"
                    />

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="reason" className="t-body-sm text-foreground font-medium">
                        Nature of inquiry
                        <span aria-hidden className="text-foreground-muted ml-0.5">
                          *
                        </span>
                      </label>
                      <Select
                        id="reason"
                        name="reason"
                        options={[
                          { value: "", label: "Select a topic…" },
                          ...REASONS.map((reason) => ({
                            value: reason.value,
                            label: reason.label,
                          })),
                        ]}
                        value={formData.reason}
                        onChange={(e) => {
                          handleChange("reason", e.target.value);
                        }}
                        error={errors.reason}
                        helperText={
                          formData.reason
                            ? REASONS.find((r) => r.value === formData.reason)?.hint
                            : undefined
                        }
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="t-body-sm text-foreground font-medium">
                        Message
                        <span aria-hidden className="text-foreground-muted ml-0.5">
                          *
                        </span>
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={6}
                        placeholder="Context, scope, timeline — whatever helps us route you correctly."
                        value={formData.message}
                        onChange={(e) => {
                          handleChange("message", e.target.value);
                        }}
                        error={errors.message}
                      />
                    </div>

                    <div className="border-border flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <p className="t-caption t-subtle max-w-[22rem] leading-snug">
                        By submitting, you agree to our{" "}
                        <Link
                          href="/legal/privacy"
                          className="text-foreground-muted hover:text-foreground underline underline-offset-2"
                        >
                          Privacy Policy
                        </Link>
                        . No lists, no newsletters.
                      </p>
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="group w-full sm:w-auto"
                        disabled={status === "submitting"}
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2 className="size-4 animate-spin" aria-hidden />
                            Sending…
                          </>
                        ) : (
                          <>
                            Send to the Group
                            <Icon
                              icon={ArrowRight}
                              size="xs"
                              aria-hidden
                              className="transition-transform duration-200 group-hover:translate-x-0.5"
                            />
                          </>
                        )}
                      </Button>
                    </div>

                    {status === "error" ? (
                      <p className="t-caption text-danger" role="alert">
                        Something went wrong. Please email {site.contact.email} directly.
                      </p>
                    ) : null}
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </>
  );
}

interface FieldProps {
  id: string;
  label: string;
  type?: "text" | "email";
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoComplete?: string;
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  autoComplete,
}: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="t-body-sm text-foreground font-medium">
        {label}
      </label>
      <Input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
        }}
        error={error}
        autoComplete={autoComplete}
      />
    </div>
  );
}
