import { env } from "@/lib/env";

/**
 * The canonical public origin, validated when the configuration loads.
 *
 * This is the only source for absolute first-party URLs. Do not read
 * `NEXT_PUBLIC_SITE_URL`, hardcode a production host, or reconstruct the origin
 * from request headers: metadata, sitemap, robots, JSON-LD, email, and
 * certificates must all agree regardless of where a request came from.
 */
export const SITE_URL = env.SITE_URL;

/** Public host used for human-readable references such as certificate text. */
export const SITE_HOST = new URL(SITE_URL).host;

/** Build an absolute first-party URL from a root-relative path. */
export function absoluteUrl(path = "/"): string {
  if (!path.startsWith("/")) {
    throw new Error(`[SITE_URL] Expected a root-relative path, received: ${path}`);
  }
  return new URL(path, `${SITE_URL}/`).toString();
}
