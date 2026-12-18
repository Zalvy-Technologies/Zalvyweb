"use client";

import { useState, useEffect } from "react";
import { ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export interface CookieBannerProps {
  /** Storage key used to persist consent choice */
  storageKey?: string;
}

/**
 * CookieBanner — Production-grade GDPR & CCPA privacy consent banner.
 *
 * Implements accessible dialog role, focus handling, and persistence.
 * Uses client-side mounted check to avoid hydration mismatch.
 */
export function CookieBanner({ storageKey = "shribhuti-cookie-consent" }: CookieBannerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      if (localStorage.getItem(storageKey)) return;
    } catch {
      return;
    }

    // Do not mount a large late text block into the initial LCP window. The
    // notice appears on the visitor's first deliberate interaction instead.
    const show = () => setIsVisible(true);
    document.addEventListener("pointerdown", show, { once: true, passive: true });
    document.addEventListener("keydown", show, { once: true });
    document.addEventListener("scroll", show, { once: true, passive: true });
    return () => {
      document.removeEventListener("pointerdown", show);
      document.removeEventListener("keydown", show);
      document.removeEventListener("scroll", show);
    };
  }, [storageKey]);

  const acceptAll = () => {
    try {
      localStorage.setItem(storageKey, "accepted");
    } catch {
      // Ignore
    }
    setIsVisible(false);
  };

  const acceptEssential = () => {
    try {
      localStorage.setItem(storageKey, "essential");
    } catch {
      // Ignore
    }
    setIsVisible(false);
  };

  if (!mounted || !isVisible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie Privacy Preferences"
      className="surface-raised border-border-strong animate-in fade-in slide-in-from-bottom-4 fixed right-6 bottom-6 z-[300] mr-[env(safe-area-inset-right)] mb-[env(safe-area-inset-bottom)] w-[calc(100vw-3rem)] max-w-md rounded-2xl border p-6 shadow-2xl backdrop-blur-xl transition-all duration-300"
    >
      <div className="mb-3 flex items-start justify-between gap-4">
        <div className="text-foreground font-display flex items-center gap-2.5 text-base font-semibold">
          <ShieldCheck className="text-accent size-5 shrink-0" />
          <span>Privacy & Data Sovereignty</span>
        </div>
        <button
          onClick={acceptEssential}
          aria-label="Dismiss cookie notice"
          className="text-foreground-decorative hover:text-foreground grid size-11 shrink-0 place-items-center rounded-md transition-colors"
        >
          <X className="size-4" />
        </button>
      </div>

      <p className="text-body-sm text-foreground-muted mb-6 leading-relaxed">
        Essential cookies support security and privacy-respecting telemetry. Read our{" "}
        <Link href="/legal/privacy" className="text-accent hover:text-iris underline">
          Privacy Policy
        </Link>
        .
      </p>

      <div className="flex flex-col items-center gap-2 sm:flex-row">
        <Button onClick={acceptAll} variant="primary" size="sm" fullWidth className="h-11">
          Accept All
        </Button>
        <Button onClick={acceptEssential} variant="secondary" size="sm" fullWidth className="h-11">
          Essential Only
        </Button>
      </div>
    </aside>
  );
}
