"use client";

import { useEffect, useState } from "react";

import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

export interface SectionIndexItem {
  /** Target section `id` — must exist on the page. */
  id: string;
  /** Short label shown in the bar. */
  label: string;
}

interface SectionIndexProps {
  items: SectionIndexItem[];
  /** Accessible name for the nav landmark. */
  label?: string;
}

/**
 * `SectionIndex` — the sticky in-page wayfinding bar for long pages.
 *
 * Sits directly under the fixed header (`--z-sticky` < `--z-header`), tracks
 * the active section with an IntersectionObserver, and marks it with the one
 * signal the brand allows: an electric-blue dot plus foreground weight.
 * Motion is color-only, so `prefers-reduced-motion` needs no special case;
 * the bar itself is static — nothing slides, nothing morphs.
 */
export function SectionIndex({ items, label = "On this page" }: SectionIndexProps) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id);

  useEffect(() => {
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting);
        }
        // First section (in declared order) currently in the reading band wins.
        const current = items.find((item) => visible.get(item.id));
        if (current) setActive(current.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );

    for (const item of items) {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    }
    return () => {
      observer.disconnect();
    };
  }, [items]);

  return (
    <nav
      aria-label={label}
      className="border-border bg-canvas/80 sticky top-[var(--header-h)] z-[var(--z-sticky)] border-b backdrop-blur-xl"
    >
      <Container>
        <ul className="flex list-none items-center gap-1 overflow-x-auto p-0 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-pill px-3 py-1.5 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "text-foreground bg-surface-overlay"
                      : "text-foreground-muted hover:text-foreground hover:bg-surface-overlay",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "size-1.5 rounded-full bg-[rgb(var(--token-iris))] transition-opacity duration-200",
                      isActive ? "opacity-100" : "opacity-0",
                    )}
                  />
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}
