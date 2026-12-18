import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/page-metadata";
import { CertificateVerificationTool } from "./verify-tool";

export const metadata: Metadata = buildPageMetadata({
  title: "Credential Verification",
  description:
    "Look up a Shribhuti credential by certificate ID. Sample registry: records shown are demonstration data, not issued credentials.",
  path: "/verify",
});

/**
 * VERIFY — server shell.
 *
 * The lookup tool is interactive, so this route file exists to carry the
 * page's metadata (the tool component is a client module and cannot export
 * `metadata`). The `?id=` query is resolved here and handed over as a plain
 * initial value, so the client component stays a pure state holder.
 */
export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  return <CertificateVerificationTool initialId={id} />;
}
