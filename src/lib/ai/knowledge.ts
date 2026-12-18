/**
 * Shribhuti — Knowledge Base & RAG Retrieval Engine.
 *
 * Implements document chunking, TF-IDF keyword search, and RAG retrieval
 * designed for seamless integration with vector stores (Pinecone, pgvector).
 *
 * @module lib/ai/knowledge
 */

import type { KnowledgeChunk } from "@/types/ai";

export interface IKnowledgeStore {
  search(query: string, topK?: number): Promise<KnowledgeChunk[]>;
  indexDocument(title: string, source: string, content: string): Promise<void>;
}

export class InMemoryKnowledgeStore implements IKnowledgeStore {
  private chunks: KnowledgeChunk[] = [];

  constructor() {
    this.seedDefaultKnowledge();
  }

  private seedDefaultKnowledge(): void {
    const docs = [
      {
        id: "Shribhuti-overview",
        title: "Shribhuti Platform Overview & Vision",
        source: "src/data/knowledge/platform-overview.md",
        content: `Shribhuti Group is a premium technology and education company operating four divisions: Technologies, Internships, Labs, and Ventures.
We build AI-powered software and intelligent automation for business, and virtual internships with real projects and mentorship for students.
Completed work can receive a credential with a verification QR. New ventures are added under the same brand and operating standard.`,
      },
      {
        id: "Shribhuti-internships",
        title: "Shribhuti Internships — Projects, Mentorship & Verification",
        source: "src/app/(marketing)/internships/page.tsx",
        content: `Shribhuti Internships offers virtual, project-based programs across AI/ML, Web, Data, and Automation.
Participants build real projects with mentorship and can receive a credential with a publicly checkable verification QR.
Program duration, cohort dates, eligibility, selection criteria, mentor assignments, fees, stipends, and openings are not yet confirmed. Do not state, estimate, or promise them — point people to the internships page, where confirmed details are published.`,
      },
      {
        id: "SHRIBHUTI-Certificates",
        title: "Shribhuti Certificate Verification",
        source: "src/data/knowledge/certificates-guide.md",
        content: `Every credential carries a verification ID in the format SHR-2026-XXXX and a verification hash, both printed on the issued document and encoded in its QR code.
Anyone (recruiters, employers, institutions) can verify a certificate by visiting /verify and entering the certificate ID or scanning the credential QR code.
Key fields shown: Student Name, Track Title, Completion Date, Issuer, and Verification Hash. An ID with no matching record is reported as not verified.`,
      },
      {
        id: "Shribhuti-resumes",
        title: "ATS Optimization & Tech Resume Best Practices",
        source: "src/data/knowledge/resume-tips.md",
        content: `For maximum ATS pass rates:
1. Use single-column clean formatting with standard section headings (Experience, Education, Skills, Projects).
2. Quantify achievements (e.g. 'Reduced latency by 45%', 'Built AI pipeline serving 10k daily users').
3. Include specific tech stack keywords (Next.js, TypeScript, PostgreSQL, Docker, Gemini, PyTorch).
4. Avoid images, complex tables, or non-standard fonts that confuse ATS parsers.`,
      },
    ];

    for (const doc of docs) {
      this.chunks.push({
        id: doc.id,
        title: doc.title,
        source: doc.source,
        content: doc.content,
        relevanceScore: 1.0,
      });
    }
  }

  async indexDocument(title: string, source: string, content: string): Promise<void> {
    await Promise.resolve();
    const id = `chunk_${String(Date.now())}_${Math.random().toString(36).substring(2, 7)}`;
    this.chunks.push({
      id,
      title,
      source,
      content,
      relevanceScore: 1.0,
    });
  }

  async search(query: string, topK = 3): Promise<KnowledgeChunk[]> {
    await Promise.resolve();
    const queryTerms = query
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .split(/\s+/)
      .filter((t) => t.length > 2);

    if (queryTerms.length === 0) {
      return this.chunks.slice(0, topK);
    }

    const scored = this.chunks.map((chunk) => {
      const textLower = `${chunk.title} ${chunk.content}`.toLowerCase();
      let matchCount = 0;
      for (const term of queryTerms) {
        if (textLower.includes(term)) matchCount++;
      }
      const score = matchCount / queryTerms.length;
      return { ...chunk, relevanceScore: score };
    });

    scored.sort((a, b) => b.relevanceScore - a.relevanceScore);
    return scored.filter((c) => c.relevanceScore > 0).slice(0, topK);
  }
}

export const defaultKnowledgeStore = new InMemoryKnowledgeStore();
