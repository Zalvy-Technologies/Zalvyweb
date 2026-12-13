"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

function noop() {
  // SSR external store subscription noop.
}

function emptySubscribe() {
  return noop;
}

/** Native, rAF-throttled scroll progress — no animation library on every route. */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || !mounted) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const available = document.documentElement.scrollHeight - window.innerHeight;
        const progress = available > 0 ? Math.min(window.scrollY / available, 1) : 0;
        bar.style.transform = `scaleX(${String(progress)})`;
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={barRef}
      aria-hidden
      className="fixed top-0 right-0 left-0 z-[var(--z-header)] h-px origin-left bg-gradient-to-r from-[rgb(var(--token-accent))] via-[rgb(var(--token-iris))] to-[rgb(var(--token-accent))] opacity-80"
    />
  );
}
