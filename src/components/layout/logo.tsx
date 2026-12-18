import { type HTMLAttributes, memo } from "react";
import { cn } from "@/lib/cn";

export interface LogoProps extends HTMLAttributes<HTMLSpanElement> {
  /** Width of the monogram in `px`; height follows the 3:2 viewBox. */
  width?: number;
  height?: number;
  /** When `true`, omits the wordmark and renders the monogram alone. */
  markOnly?: boolean;
  /** Draw the stroke once. Disabled automatically under reduced motion. */
  animated?: boolean;
  /** Stroke width in viewBox units; smaller values create the hairline variant. */
  strokeWidth?: number;
  className?: string;
  /** Kept for API compatibility — the monogram is inline SVG, never lazy. */
  priority?: boolean;
}

/** The single continuous-line infinity/S path, mirrored around x=60. */
export const SHRIBHUTI_MARK_PATH =
  "M60 40C60 15 45 8 32 8C16 8 8 20 8 40C8 60 16 72 32 72C45 72 60 65 60 40C60 15 75 8 88 8C104 8 112 20 112 40C112 60 104 72 88 72C75 72 60 65 60 40Z";

/**
 * Optical stroke floor for small renders. The standard stroke (5/120) falls
 * below ~1px under 24px, which breaks the loop apart at favicon sizes; below
 * that threshold the stroke thickens so the mark still reads at 16px.
 */
export function opticalStrokeWidth(size: number, strokeWidth: number): number {
  if (size >= 24) return strokeWidth;
  return Math.max(strokeWidth, Math.ceil((1.6 * 120) / size));
}

/**
 * `Logo` — SHRIBHUTI GROUP's continuous-line infinity mark and wordmark.
 * The decorative SVG inherits currentColor; the words remain real text.
 */
export const Logo = memo(function Logo({
  width = 30,
  height,
  markOnly = false,
  animated = false,
  strokeWidth = 5,
  className,
  priority: _priority,
  ...props
}: LogoProps) {
  const size = width;
  const markHeight = height ?? (size * 2) / 3;

  const mark = (
    <svg
      viewBox="0 0 120 80"
      width={size}
      height={markHeight}
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
      style={{ width: `${String(size)}px`, height: `${String(markHeight)}px` }}
    >
      <path
        d={SHRIBHUTI_MARK_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth={opticalStrokeWidth(size, strokeWidth)}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={320}
        className={animated ? "logo-draw" : undefined}
      />
    </svg>
  );

  if (markOnly) {
    return (
      <span
        className={cn("text-foreground inline-flex shrink-0 items-center justify-center", className)}
        {...props}
      >
        {mark}
      </span>
    );
  }

  return (
    <span
      className={cn("group inline-flex items-center gap-2.5 select-none", className)}
      {...props}
    >
      {mark}
      <span className="flex flex-col gap-[3px] leading-none">
        <span
          className="text-foreground font-serif text-base leading-none font-normal"
          style={{ letterSpacing: "0.12em" }}
        >
          SHRIBHUTI
        </span>
        {/* Keeps the extracted text "SHRIBHUTI GROUP", not one run-together token. */}
        {" "}
        <span
          className="text-foreground-muted font-display text-xs font-light"
          style={{ letterSpacing: "0.28em" }}
        >
          GROUP
        </span>
      </span>
    </span>
  );
});
