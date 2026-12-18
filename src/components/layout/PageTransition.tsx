"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useState } from "react";

/**
 * CSS-only route entrance. The initial server/first-client render has no
 * animation, so content and LCP never wait for hydration. Subsequent route
 * changes animate opacity/transform only; reduced motion disables the effect.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [initialPath] = useState(pathname);

  if (pathname === initialPath) return <>{children}</>;
  return (
    <div key={pathname} className="page-transition">
      {children}
    </div>
  );
}
