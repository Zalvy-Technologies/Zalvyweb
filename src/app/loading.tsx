/**
 * Root route-loading state. Quiet, deterministic, and reduced-motion safe;
 * the skeleton animation is disabled globally when reduced motion is requested.
 */
import { Logo } from "@/components/layout/logo";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[70dvh] items-center justify-center px-6"
    >
      <div className="flex w-full max-w-xs flex-col items-center gap-5">
        <Logo markOnly width={56} animated />
        <span className="t-overline text-foreground-muted">Loading</span>
        <span aria-hidden className="a-skeleton h-px w-full" />
        <span className="sr-only">Loading page content.</span>
      </div>
    </div>
  );
}
