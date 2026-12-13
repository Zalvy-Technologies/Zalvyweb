"use client";

import { type ReactNode, forwardRef } from "react";
import { cn } from "@/lib/cn";

export interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  id?: string;
}

/**
 * `MagneticButton` — a bounded pointer pull with no animation-library cost.
 * The effect is decorative only and is inert under reduced motion.
 */
export const MagneticButton = forwardRef<HTMLDivElement, MagneticButtonProps>(
  function MagneticButton({ children, className, onClick, id }, ref) {
    return (
      <div
        ref={ref}
        id={id}
        onMouseMove={(event) => {
          if (
            typeof window.matchMedia === "function" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ) {
            return;
          }
          const element = event.currentTarget;
          const rect = element.getBoundingClientRect();
          const distanceX = event.clientX - (rect.left + rect.width / 2);
          const distanceY = event.clientY - (rect.top + rect.height / 2);
          element.style.transform = `translate(${String(distanceX * 0.12)}px, ${String(distanceY * 0.12)}px)`;
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.transform = "translate(0, 0)";
        }}
        onClick={onClick}
        className={cn(
          "ease-standard relative inline-flex cursor-pointer items-center justify-center transition-transform duration-150 motion-reduce:transition-none",
          className,
        )}
      >
        {children}
      </div>
    );
  },
);
