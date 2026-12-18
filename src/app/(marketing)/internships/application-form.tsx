"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Link } from "@/components/ui/link";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { csrfHeaders } from "@/lib/security/csrf-client";

interface ApplicationFormData {
  name: string;
  email: string;
  institution: string;
  interest: string;
  statement: string;
}

const INTEREST_OPTIONS = [
  { value: "", label: "Select a track…" },
  { value: "ai-ml", label: "AI/ML" },
  { value: "web", label: "Web" },
  { value: "data", label: "Data" },
  { value: "automation", label: "Automation" },
  { value: "undecided", label: "Not sure yet" },
];

const initialFormData: ApplicationFormData = {
  name: "",
  email: "",
  institution: "",
  interest: "",
  statement: "",
};

/**
 * INTERNSHIPS — application form (G5.3).
 *
 * Reuses the contact-form architecture wholesale: client-side validation,
 * the double-submit CSRF header, one POST to a rate-limited route
 * (`/api/applications`), and a success state that promises only what the
 * system does — receipt. No duration, cohort, fee, or selection claims:
 * those facts remain behind the G2.4 fail-closed gate until the program
 * team confirms them.
 */
export function ApplicationForm() {
  const [formData, setFormData] = useState<ApplicationFormData>(initialFormData);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Partial<ApplicationFormData>>({});

  const validateForm = (): boolean => {
    const next: Partial<ApplicationFormData> = {};
    if (!formData.name.trim()) next.name = "Name is required.";
    if (!formData.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      next.email = "Enter a valid email address.";
    if (!formData.interest) next.interest = "Select an area of interest.";
    if (!formData.statement.trim()) next.statement = "Statement is required.";
    else if (formData.statement.trim().length < 20)
      next.statement = "Tell us a little more (20 characters minimum).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateForm()) return;

    setStatus("submitting");
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        // The proxy rejects any POST without the double-submit CSRF header.
        headers: { "Content-Type": "application/json", ...csrfHeaders() },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          institution: formData.institution || undefined,
          interest: formData.interest,
          statement: formData.statement,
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

  const handleChange = (field: keyof ApplicationFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  if (status === "success") {
    return (
      <div className="border-border bg-surface-raised/60 relative overflow-hidden rounded-3xl border p-7 md:p-10">
        <div className="flex min-h-[22rem] flex-col items-center justify-center gap-5 py-8 text-center">
          <span
            aria-hidden
            className="bg-accent-subtle ring-accent/15 text-foreground inline-flex size-14 items-center justify-center rounded-full ring-1 ring-inset"
          >
            <Icon icon={CheckCircle2} size="lg" aria-hidden />
          </span>
          <h3 className="t-h3 text-foreground">Application received.</h3>
          <p className="t-body t-muted max-w-sm">
            Your statement is with the program team. We will write to you if there is a next step.
          </p>
          <Button
            variant="secondary"
            onClick={() => {
              setStatus("idle");
            }}
          >
            Submit another application
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="border-border bg-surface-raised/60 relative overflow-hidden rounded-3xl border p-7 md:p-10">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(to_right,transparent,var(--token-inset-hi),transparent)]"
      />

      <form
        onSubmit={(e) => {
          void handleSubmit(e);
        }}
        noValidate
        // First interaction with the form counts as `apply_start` in the
        // measurement pipe (pageview → start → application).
        data-analytics-event="apply_start"
        className="flex flex-col gap-6"
      >
        <div>
          <h3 className="t-h3 text-foreground">Send your application.</h3>
          <p className="t-body-sm t-muted mt-2">
            A few details and a short statement about the work you want to do. It registers your
            interest — it does not promise a place.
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
            label="Email"
            type="email"
            placeholder="you@institution.edu"
            value={formData.email}
            onChange={(v) => {
              handleChange("email", v);
            }}
            error={errors.email}
            autoComplete="email"
          />
        </div>

        <Field
          id="institution"
          label="School or institution"
          placeholder="Where you study (optional)"
          value={formData.institution}
          onChange={(v) => {
            handleChange("institution", v);
          }}
          error={errors.institution}
          autoComplete="organization"
        />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="interest" className="t-body-sm text-foreground font-medium">
            Area of interest
            <span aria-hidden className="text-foreground-muted ml-0.5">
              *
            </span>
          </label>
          <Select
            id="interest"
            name="interest"
            options={INTEREST_OPTIONS}
            value={formData.interest}
            onChange={(e) => {
              handleChange("interest", e.target.value);
            }}
            error={errors.interest}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="statement" className="t-body-sm text-foreground font-medium">
            Statement
            <span aria-hidden className="text-foreground-muted ml-0.5">
              *
            </span>
          </label>
          <Textarea
            id="statement"
            name="statement"
            rows={6}
            placeholder="What do you want to build, and what have you worked on so far?"
            value={formData.statement}
            onChange={(e) => {
              handleChange("statement", e.target.value);
            }}
            error={errors.statement}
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
                Submit application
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
            Something went wrong. Please try again, or use the contact form.
          </p>
        ) : null}
      </form>
    </div>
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
