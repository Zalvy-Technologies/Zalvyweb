import type { Metadata } from "next";

import { buildPageMetadata } from "@/lib/page-metadata";
import { graphSchema, organizationSchema, websiteSchema } from "@/lib/json-ld";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumb } from "@/components/layout/page-primitives";
import { TrustBand } from "@/components/layout/trust-band";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Data Processing Agreement",
  description: `Data Processing Agreement for ${site.name}. Covers scope, processing terms, subprocessors, technical security measures, data subject rights, breach notification, audit rights, and cross-border data transfers.`,
  path: "/legal/dpa",
});

const dpaJsonLd = graphSchema([organizationSchema(), websiteSchema()]);

export default function DpaPage() {
  return (
    <>
      <JsonLd id="jsonld-dpa" data={dpaJsonLd} />
      <Container>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Data Processing Agreement", href: "/legal/dpa", current: true },
          ]}
        />
      </Container>

      <Section id="content" rhythm="default">
        <div className="t-body t-muted max-w-[42rem] space-y-6 leading-relaxed">
          <h1 className="t-h2 text-foreground">Data Processing Agreement</h1>
          <p className="t-caption t-subtle">Last updated: July 2026</p>

          <h2 className="t-h3 text-foreground mt-10">1. Scope of Agreement</h2>
          <p>
            This Data Processing Agreement (&ldquo;DPA&rdquo;) forms part of the subscription
            agreement or services order (&ldquo;Principal Agreement&rdquo;) between {site.legalName}
            (&ldquo;Shribhuti,&rdquo; &ldquo;us,&rdquo; &ldquo;we,&rdquo; &ldquo;our&rdquo;) and the
            customer (&ldquo;you,&rdquo; &ldquo;your&rdquo;) governing your use of the Shribhuti
            platform. Capitalized terms not defined in this DPA have the meaning ascribed to them in
            the Principal Agreement.
          </p>
          <p>
            This DPA applies where Shribhuti acts as a data processor on behalf of the Customer. The
            Customer acts as a data controller. Both of these roles are as defined under applicable
            data protection law, including the General Data Protection Regulation (GDPR), the UK
            Data Protection Act 2018, and the California Consumer Privacy Act (CCPA).
          </p>

          <h2 className="t-h3 text-foreground mt-10">2. Data Processing Terms</h2>
          <p>
            The subject matter, nature, and purpose of processing, the duration of processing, the
            categories of data subjects, and the types of personal data are as follows:
          </p>
          <div className="my-6 overflow-x-auto">
            <table className="border-border w-full border-collapse overflow-hidden rounded-lg border text-left">
              <thead>
                <tr className="bg-surface">
                  <th className="border-border text-foreground w-[30%] border p-3 text-sm font-medium">
                    Category
                  </th>
                  <th className="border-border text-foreground-muted border p-3 text-sm">Detail</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr>
                  <td className="border-border text-foreground border p-3 font-medium">
                    Subject matter
                  </td>
                  <td className="border-border border p-3">
                    Provision of the Shribhuti platform: AI agents, enterprise automation, chatbots,
                    inference, custom software, and developer tools as subscribed.
                  </td>
                </tr>
                <tr>
                  <td className="border-border text-foreground border p-3 font-medium">Duration</td>
                  <td className="border-border border p-3">
                    Term of the Principal Tier plus the period from termination until deletion; of
                    Customer Data in accordance with section 5 (Data Retention).
                  </td>
                </tr>
                <tr>
                  <td className="border-border text-foreground border p-3 font-medium">
                    Nature & purpose
                  </td>
                  <td className="border-border border p-3">
                    Hosting, managing, inspecting, and operating the Shribhuti platform and the
                    services requested under the Principal Agreement. Includes platform security,
                    resilience, and availability.
                  </td>
                </tr>
                <tr>
                  <td className="border-border text-foreground border p-3 font-medium">
                    Data types
                  </td>
                  <td className="border-border border p-3">
                    Workspace metadata, configuration settings, model prompts, knowledge-business
                    documents, conversation logs, agent tool-call records, trace data, and any other
                    data Customer uploads to or generates on the platform.
                  </td>
                </tr>
                <tr>
                  <td className="border-border text-foreground border p-3 font-medium">
                    Data subjects
                  </td>
                  <td className="border-border border p-3">
                    End users of Customer&rsquo;s Shribhuti-powered services, Customer personnel
                    with platform access, and contacts within Customer&rsquo;s operations team.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="t-h3 text-foreground mt-10">3. Subprocessors</h2>
          <p>
            Shribhuti engages the following processors to operate platform features, depending on
            deployment configuration:
          </p>
          <ul className="space-y-1">
            <li>
              <strong>Google</strong> — Gemini model inference for AI features, where configured.
            </li>
            <li>
              <strong>Ollama</strong> — self-hosted model inference, where the deployment runs a
              local Ollama endpoint.
            </li>
            <li>
              <strong>Resend</strong> — transactional email delivery for application notices and
              account messages.
            </li>
            <li>
              <strong>Upstash</strong> — Redis-backed rate limiting and caching.
            </li>
          </ul>
          <p>
            A current list of subprocessors is maintained with this Agreement and is available on
            request at {site.contact.enterprise}. We notify customers of any intended addition or
            replacement of subprocessors at least 30 days before the change takes effect. Customers
            have the right to object to new subprocessors on reasonable grounds related to data
            protection.
          </p>

          <h2 className="t-h3 text-foreground mt-10">
            4. Technical and Organizational Security Measures
          </h2>
          <p>Shribhuti implements and maintains the following security measures:</p>
          <ul className="space-y-1">
            <li>
              <strong>Access control:</strong> Role-based access and audit logging of all access
              events.
            </li>
            <li>
              <strong>Encryption:</strong> TLS 1.3 for all data in transit. AES-256 for data at
              rest. Customer-managed encryption keys available on Enterprise tier.
            </li>
            <li>
              <strong>Workspace isolation:</strong> Customer data is logically separated per
              workspace. No cross-customer data share. No shared training corpora.
            </li>
            <li>
              <strong>Audit and compliance:</strong> Customer audit rights are governed by Section 7
              (Audit Rights).
            </li>
            <li>
              <strong>Vulnerability management:</strong> Regular vulnerability scans; findings are
              tracked to remediation.
            </li>
            <li>
              <strong>Incident response:</strong> Documented incident response plan with engineering
              on-call rotation. P0 incidents reach a name (not a ticket queue) and begin remedial
              action within 30 minutes of detection.
            </li>
            <li>
              <strong>Personnel security:</strong> All Shribhuti personnel sign confidentiality
              agreements and complete mandatory security training.
            </li>
          </ul>

          <h2 className="t-h3 text-foreground mt-10">5. Data Subject Rights</h2>
          <p>
            If Shribhuti receives a request from a data subject exercising their rights under
            applicable data protection law, Shribhuti will forward the request to the Customer
            within five (5) business days. Shribhuti will provide requested assistance to the
            Customer in responding to such requests, to the extent commercially reasonable and
            within the technical constraints of the platform.
          </p>
          <p>
            To submit a request, contact {site.contact.email}. Where a request requires Shribhuti to
            non-recoverably delete personal data, deletion will be completed within 30 days.
            Regulation-enforced retention periods affecting the requested data will be communicated
            to the Customer in writing.
          </p>

          <h2 className="t-h3 text-foreground mt-10">6. Breach Notification</h2>
          <p>
            Shribhuti will notify the Customer of a personal data breach involving Customer Data
            within 72 hours of becoming aware of the breach. The notification will include:
          </p>
          <ul className="space-y-1">
            <li>
              The nature of the breach, including categories and approximate number of affected data
              subjects and records.
            </li>
            <li>
              The contact details of Shribhuti&rsquo;s Head of Security or incident response lead.
            </li>
            <li>The likely consequences of the breach.</li>
            <li>The measures taken or proposed to address the breach and mitigate its impact.</li>
          </ul>
          <p>
            Shribhuti will document all personal data breaches in an internal incident register,
            including facts, root cause analysis, corrective measures, and recovery timelines. The
            register is available for review by Customer or the Customer&rsquo;s auditor under
            Section 7 (Audit Rights).
          </p>

          <h2 className="t-h3 text-foreground mt-10">7. Audit Rights</h2>
          <p>
            Shribhuti makes available to Enterprise customers, on request, a description of the
            technical and organizational measures set out in Section 4. If a Customer requires a
            performed audit, Shribhuti and the Customer will agree on time, scope and duration prior
            to the audit to minimize operational impact. All costs incurred by Shribhuti in
            connection with the audit shall be borne by the Customer uncovered non-compliance of the
            DPA or applicable law is verified.
          </p>
          <p>
            Customers can conduct non-more-than return one audit every each 12-month period except
            where: (i) a previous audit identified a material inconsistency that Shribhuti committed
            to remediate, and (ii) the Customer wants to verify completion of remediation.
          </p>

          <h2 className="t-h3 text-foreground mt-10">8. Cross-Border Data Transfers</h2>
          <p>
            For international customers requiring additional safeguards for cross-border transfers
            of personal data from the EEA, UK, or Switzerland to the country where the deployment
            hosts its infrastructure, Shribhuti agrees to authorize the amended Standard
            Contractual Clauses
            (SCCs) approved by the European Commission (Commission Implementing Decision (EU)
            2021/914 of 4 June 2021), as well as any relevant UK or Swiss addenda.
          </p>
          <p>
            Shribhuti maintains a technical Transfer Impact Assessment (TIA) for each affected data
            transfer, available to Enterprise customers reviewing the Shribhuti transfer mechanism
            for cross-border compliance.
          </p>
          <p>
            For questions about this DPA or cross-border data flows, contact Shribhuti at{" "}
            {site.contact.enterprise}.
          </p>
        </div>
      </Section>

      <TrustBand />
    </>
  );
}
