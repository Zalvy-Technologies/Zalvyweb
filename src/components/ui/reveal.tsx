import React, { type CSSProperties, type ElementType, type ReactNode } from "react";

export interface RevealProps {
  as?: ElementType;
  children: ReactNode;
  delay?: number;
  animation?: "blur-in" | "rise" | "fade" | "scale-in";
  once?: boolean;
  rootMargin?: string;
  className?: string;
  id?: string;
}

/**
 * `Reveal` — a hook-free shared component. `RevealController` owns the single
 * IntersectionObserver for all instances, so a page with sixty reveals hydrates
 * one controller rather than sixty independent client boundaries.
 *
 * Server HTML uses `pending`, which is visible to crawlers and no-JS users.
 * The controller applies the hidden `out` state only after hydration.
 */
export function Reveal({
  as,
  children,
  delay = 0,
  animation = "blur-in",
  once = true,
  rootMargin = "0px 0px -64px 0px",
  className,
  id,
}: RevealProps) {
  const Comp = as ?? "div";
  const style: CSSProperties = {
    ["--reveal-delay" as string]: `${String(delay)}ms`,
  };

  return React.createElement(
    Comp,
    {
      id,
      className,
      style,
      "data-reveal": "pending",
      "data-reveal-animation": animation,
      "data-reveal-once": once ? "true" : "false",
      "data-reveal-root-margin": rootMargin,
    },
    children,
  );
}
