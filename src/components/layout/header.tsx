"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

import { megaNav, navCtasFor, navRoutes } from "@/config/navigation";
import { stageForPath, withIntent } from "@/config/funnel";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Container } from "@/components/ui/container";
import { MagneticButton } from "@/components/ui/magnetic-button";

/**
 * True when `pathname` is `href` itself or a route nested beneath it, so
 * `/insights/<slug>` still marks the `Insights` nav entry as current.
 */
function isCurrentPath(pathname: string, href: string): boolean {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

/** Active-route indicator: a 1px rule under the label. */
const activeRule =
  "relative after:absolute after:bottom-1 after:left-3 after:right-3 after:h-px after:content-[''] after:bg-foreground";

/**
 * The trigger button that controls a mega panel, addressed through the panel's
 * `aria-controls` — the disclosure pattern's own wiring (F-P3-2, Phase 10).
 */
function megaTriggerFor(id: string): HTMLButtonElement | null {
  return document.querySelector<HTMLButtonElement>(`button[aria-controls="${id}-panel"]`);
}

/** First focusable link inside a mega panel — where ArrowDown lands focus. */
function firstPanelLink(panel: HTMLElement): HTMLAnchorElement | null {
  return panel.querySelector<HTMLAnchorElement>("a[href]");
}

/**
 * Focus the first link of a mega panel once React has committed it.
 *
 * No `requestAnimationFrame`: background tabs and headless renderers throttle
 * frame production indefinitely, which would strand keyboard focus on the
 * trigger. A microtask runs right after React's synchronous discrete-event
 * flush; the bounded timeout retries cover schedulers that defer the commit.
 */
function focusFirstPanelLink(id: string, attempt: number): void {
  const panel = document.getElementById(`${id}-panel`);
  const link = panel ? firstPanelLink(panel) : null;
  if (link) {
    link.focus();
    return;
  }
  if (attempt < 10) {
    setTimeout(() => {
      focusFirstPanelLink(id, attempt + 1);
    }, 10 * (attempt + 1));
  }
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  /**
   * Stage-aware CTA routing (Phase 6): the header button keeps its shipped
   * label on every page, but carries the current stage's lead intent so the
   * contact form opens with the right topic already selected.
   */
  const stage = stageForPath(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const leaveTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  /** The hamburger that opened the drawer — closing restores focus here (F-P3-2). */
  const drawerTriggerRef = useRef<HTMLElement | null>(null);

  /** Close the drawer and hand focus back to the control that opened it. */
  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    drawerTriggerRef.current?.focus();
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [mobileOpen]);

  /**
   * Escape closes the open layer and returns focus to the control that opened
   * it (F-P3-2): the drawer always restores its opener; a mega panel restores
   * its trigger only when focus had actually moved into the panel, so a
   * hover-opened panel never steals focus from where the pointer left it.
   */
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mobileOpen) {
        closeMobile();
        return;
      }
      if (activeMega) {
        setActiveMega(null);
        const active = document.activeElement;
        const panel = document.getElementById(`${activeMega}-panel`);
        if (panel && active instanceof Node && panel.contains(active)) {
          megaTriggerFor(activeMega)?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen, activeMega, closeMobile]);

  const handleMegaEnter = useCallback((id: string) => {
    if (leaveTimeout.current) clearTimeout(leaveTimeout.current);
    setActiveMega(id);
  }, []);

  const handleMegaLeave = useCallback(() => {
    if (leaveTimeout.current) clearTimeout(leaveTimeout.current);
    leaveTimeout.current = setTimeout(() => {
      setActiveMega(null);
    }, 120);
  }, []);

  const onTriggerKey = (e: React.KeyboardEvent<HTMLButtonElement>, id: string) => {
    if (e.key === "Enter" || e.key === " ") {
      // Disclosure toggle: Enter/Space flips the panel and focus stays on the
      // trigger — Tab then continues naturally into or past the panel.
      e.preventDefault();
      if (activeMega === id) setActiveMega(null);
      else handleMegaEnter(id);
      return;
    }
    if (e.key === "ArrowDown") {
      // Keyboard affordance: open the panel and land focus on its first link,
      // so Escape later has somewhere to return from (F-P3-2).
      e.preventDefault();
      handleMegaEnter(id);
      queueMicrotask(() => {
        focusFirstPanelLink(id, 0);
      });
    }
  };

  /** Arrow keys roam the open panel's links; Escape is handled globally. */
  const onPanelKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const panel = e.currentTarget;
    const links = Array.from(panel.querySelectorAll<HTMLAnchorElement>("a[href]"));
    if (links.length === 0) return;
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      links[(index + 1) % links.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      links[(index - 1 + links.length) % links.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      links[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      links[links.length - 1]?.focus();
    }
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-[var(--z-header)]",
        "ease-standard transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300",
        scrolled
          ? "border-hairline border-b bg-[rgb(var(--token-canvas)/0.88)] shadow-[0_1px_0_0_var(--token-hairline)_inset,0_8px_32px_rgb(var(--token-shadow-rgb)/0.35)] backdrop-blur-xl supports-[backdrop-filter]:bg-[rgb(var(--token-canvas)/0.68)]"
          : "border-b border-transparent bg-transparent",
      )}
      data-scrolled={scrolled}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-300",
          scrolled
            ? "opacity-0"
            : "bg-gradient-to-r from-transparent via-[rgb(var(--token-accent)/0.5)] to-transparent opacity-100",
        )}
      />

      <Container
        width="default"
        flush={false}
        className="h-[var(--header-h)] md:h-[var(--header-h)]"
      >
        <div className="flex h-full items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link href="/" aria-label="SHRIBHUTI GROUP — home" silentFocus className="inline-flex min-h-11 min-w-11 items-center justify-center">
              {/*
                * G5.5 density trade: below `sm` the wordmark yields to the
                * header CTA — the monogram keeps the home affordance, the
                * link's aria-label keeps the name, and the full lockup
                * returns at `sm` and up. Both instances stay in the DOM, so
                * the extracted wordmark text is unchanged.
                */}
              <Logo markOnly className="sm:hidden" />
              <Logo className="hidden sm:inline-flex" />
            </Link>
            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {megaNav.map((entry) => {
                // DOM ids cannot contain whitespace — slugify the label.
                const id = `mega-${entry.label.toLowerCase().replace(/\s+/g, "-")}`;
                const isOpen = activeMega === id;
                const isCurrent = isCurrentPath(pathname, entry.href);
                return (
                  <div
                    key={id}
                    className="relative"
                    onMouseEnter={() => {
                      handleMegaEnter(id);
                    }}
                    onMouseLeave={handleMegaLeave}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${id}-panel`}
                      aria-current={isCurrent ? "page" : undefined}
                      onKeyDown={(e) => {
                        onTriggerKey(e, id);
                      }}
                      onClick={() => {
                        if (isOpen) setActiveMega(null);
                        else handleMegaEnter(id);
                      }}
                      className={cn(
                        "group inline-flex h-9 items-center gap-1 rounded-md px-3 py-2 text-sm font-medium",
                        "text-foreground-muted hover:text-foreground hover:bg-surface-overlay",
                        "duration-quick transition-colors",
                        isOpen && "text-foreground bg-surface-overlay",
                        isCurrent && cn("text-foreground", activeRule),
                      )}
                    >
                      {entry.label}
                      <Icon
                        icon={ChevronDown}
                        aria-hidden
                        size="sm"
                        className={cn("transition-transform duration-200", isOpen && "rotate-180")}
                      />
                    </button>

                    {isOpen ? (
                        <div
                          id={`${id}-panel`}
                          onKeyDown={onPanelKeyDown}
                          className={cn(
                            "mega-panel",
                            "absolute top-full left-0 mt-2",
                            "w-[560px] max-w-[calc(100vw-2rem)]",
                            "rounded-2xl",
                            "bg-surface-raised/95 backdrop-blur-xl",
                            "border-hairline border",
                            "shadow-2xl",
                            "z-50 overflow-hidden",
                          )}
                        >
                          <div className="grid grid-cols-1 gap-x-2 gap-y-1 p-3 sm:grid-cols-2">
                            {entry.groups.map((group) => (
                              <div key={group.label} className="p-1">
                                <p className="text-overline t-subtle px-2 pt-1 pb-2 text-xs tracking-widest uppercase">
                                  {group.label}
                                </p>
                                <ul role="none" className="flex flex-col gap-0.5">
                                  {group.items.map((item) => {
                                    const itemCurrent = isCurrentPath(pathname, item.href);
                                    return (
                                      <li key={item.href} role="none">
                                        <Link
                                          href={item.href}
                                          aria-current={itemCurrent ? "page" : undefined}
                                          onClick={() => {
                                            setActiveMega(null);
                                          }}
                                          className={cn(
                                            "group flex items-start gap-3 rounded-lg px-2.5 py-2.5",
                                            "hover:bg-surface-overlay duration-quick transition-colors",
                                            itemCurrent && "bg-surface-overlay",
                                          )}
                                        >
                                          <span className="bg-accent-subtle text-accent ring-accent/15 mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-md ring-1 ring-inset">
                                            <item.icon size={16} strokeWidth={1.75} aria-hidden />
                                          </span>
                                          <span className="flex min-w-0 flex-1 flex-col">
                                            <span className="text-foreground text-sm leading-snug font-medium">
                                              {item.label}
                                            </span>
                                            <span className="t-muted mt-0.5 text-sm leading-snug">
                                              {item.description}
                                            </span>
                                          </span>
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null}
                  </div>
                );
              })}

              {navRoutes.map((route) => {
                const isCurrent = isCurrentPath(pathname, route.href);
                return (
                  <Link
                    key={route.href}
                    href={route.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={cn(
                      "inline-flex h-9 items-center rounded-md px-3 py-2 text-sm font-medium",
                      "text-foreground-muted hover:text-foreground hover:bg-surface-overlay",
                      "duration-quick transition-colors",
                      isCurrent && cn("text-foreground", activeRule),
                    )}
                    external={route.external}
                  >
                    {route.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle className="hidden sm:inline-flex" />
            {navCtasFor(pathname).map((cta) => {
              const btn = (
                <Button
                  key={cta.href}
                  asChild
                  variant={cta.variant}
                  size="sm"
                  /* G7.2: 44px (h-11) through every touch range — mobile and
                   * tablet — with the compact h-8 only from lg up, where the
                   * pointer-precise desktop nav takes over. */
                  className="h-11 lg:h-8"
                >
                  <Link
                    href={withIntent(cta.href, stage.intent)}
                    aria-current={isCurrentPath(pathname, cta.href) ? "page" : undefined}
                    external={!cta.href.startsWith("/") && !cta.href.startsWith("#")}
                  >
                    {cta.label}
                  </Link>
                </Button>
              );
              return cta.variant === "primary" ? (
                <MagneticButton key={cta.href}>{btn}</MagneticButton>
              ) : (
                btn
              );            })}

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="size-11 sm:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="shribhuti-mobile-menu"
              onClick={(e) => {
                drawerTriggerRef.current = e.currentTarget;
                if (mobileOpen) closeMobile();
                else setMobileOpen(true);
              }}
            >
              <Icon icon={mobileOpen ? X : Menu} size="sm" aria-hidden />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="hidden size-11 sm:inline-flex lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="shribhuti-mobile-menu"
              onClick={(e) => {
                drawerTriggerRef.current = e.currentTarget;
                if (mobileOpen) closeMobile();
                else setMobileOpen(true);
              }}
            >
              <Icon icon={mobileOpen ? X : Menu} aria-hidden />
            </Button>
          </div>
        </div>
      </Container>

      {mobileOpen ? <MobileDrawer onClose={closeMobile} /> : null}
    </header>
  );
}

interface MobileDrawerProps {
  onClose: () => void;
}

function MobileDrawer({ onClose }: MobileDrawerProps) {
  const pathname = usePathname();
  /** Same stage-aware CTA routing as the desktop header (Phase 6). */
  const stage = stageForPath(pathname);
  /**
   * F-P3-2 (Phase 10): `aria-modal` must be true in behavior, not just in
   * markup. The dialog takes initial focus on mount, Tab cycles through the
   * drawer's own focusables, and closing restores focus to the opener — which
   * `onClose` in the header already does.
   */
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current?.focus();
  }, []);

  const trapFocus = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const dialog = e.currentTarget;
    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([tabindex="-1"]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => !el.hasAttribute("disabled"));
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!first || !last) return;
    const active = document.activeElement;
    const inside = active instanceof Node && dialog.contains(active);
    if (e.shiftKey) {
      if (!inside || active === dialog || active === first) {
        e.preventDefault();
        last.focus();
      }
    } else if (!inside || active === dialog || active === last) {
      e.preventDefault();
      first.focus();
    }
  };
  return (
    <div
      id="shribhuti-mobile-menu"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      tabIndex={-1}
      onKeyDown={trapFocus}
      className="mobile-drawer fixed inset-0 z-[var(--z-modal)] lg:hidden"
    >
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-[rgb(var(--token-canvas)/0.6)] backdrop-blur-sm"
        tabIndex={-1}
      />
      <div
        className="mobile-drawer-panel bg-surface border-border absolute top-0 right-0 h-[100dvh] w-[min(22rem,100vw)] border-l shadow-2xl"
      >
        <div className="relative z-10 flex h-[var(--header-h)] items-center justify-between px-4">
          <Logo markOnly />
          <Button variant="ghost" size="icon-sm" className="size-11" aria-label="Close menu" onClick={onClose}>
            <Icon icon={X} size="sm" aria-hidden />
          </Button>
        </div>
        <div className="h-[calc(100dvh-var(--header-h))] overflow-y-auto px-3 py-4">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {megaNav.map((entry, ei) => (
              <div
                key={entry.href}
                className="mobile-drawer-stagger flex flex-col gap-1"
                style={{ animationDelay: `${String(80 + ei * 60)}ms` }}
              >
                <p className="text-overline t-subtle px-3 pt-1 pb-1 tracking-widest uppercase">
                  {entry.label}
                </p>
                {entry.groups
                  .flatMap((group) => group.items)
                  .map((item, ii) => (
                    <div
                      key={item.href}
                      className="mobile-drawer-stagger"
                      style={{ animationDelay: `${String(140 + ei * 60 + ii * 30)}ms` }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
                        className={cn(
                          "hover:bg-surface-overlay flex items-start gap-3 rounded-lg px-3 py-2.5",
                          isCurrentPath(pathname, item.href) && "bg-surface-overlay",
                        )}
                      >
                        <span className="bg-accent-subtle text-accent mt-0.5 inline-flex size-8 items-center justify-center rounded-md">
                          <item.icon size={16} strokeWidth={1.75} aria-hidden />
                        </span>
                        <span className="flex flex-col">
                          <span className="text-foreground text-sm font-medium">{item.label}</span>
                          <span className="t-muted text-sm leading-snug">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    </div>
                  ))}
              </div>
            ))}
            {navRoutes.map((route, i) => (
              <div
                key={route.href}
                className="mobile-drawer-stagger"
                style={{ animationDelay: `${String(220 + i * 40)}ms` }}
              >
                <Link
                  href={route.href}
                  onClick={onClose}
                  external={route.external}
                  aria-current={isCurrentPath(pathname, route.href) ? "page" : undefined}
                  className={cn(
                    "text-foreground hover:bg-surface-overlay block min-h-11 rounded-lg px-3 py-2.5 text-sm font-medium",
                    isCurrentPath(pathname, route.href) && "bg-surface-overlay",
                  )}
                >
                  {route.label}
                </Link>
              </div>
            ))}
          </nav>
          <div
            className="mobile-drawer-stagger mt-6 flex flex-col gap-2 px-3"
            style={{ animationDelay: "320ms" }}
          >
            {navCtasFor(pathname).map((cta) => (
              <Button key={cta.href} asChild variant={cta.variant} size="lg" fullWidth>
                <Link href={withIntent(cta.href, stage.intent)} external={!cta.href.startsWith("/") && !cta.href.startsWith("#")} onClick={onClose}>
                  {cta.label}
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
