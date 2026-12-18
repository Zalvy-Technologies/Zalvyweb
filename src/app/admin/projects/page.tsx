"use client";

import { useState } from "react";
import { ExternalLink, Star, Code2 } from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  userName: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  isFeatured: boolean;
  status: "APPROVED" | "PENDING" | "FLAGGED";
}

const mockProjects: ProjectItem[] = [
  {
    id: "PRJ-1",
    title: "Autonomous Neural Agent Framework",
    userName: "Marcus Vance",
    description:
      "High-throughput agent orchestration engine built with TypeScript, Rust, and WebSockets.",
    techStack: ["Next.js", "Rust", "WebSockets", "Tailwind"],
    githubUrl: "https://github.com/marcusv/neural-agent",
    demoUrl: "https://neural-agent.dev",
    isFeatured: true,
    status: "APPROVED",
  },
  {
    id: "PRJ-2",
    title: "DeFi Portfolio Analytics Engine",
    userName: "Elena Rostova",
    description:
      "Real-time order book analytics and multi-chain swap route optimization dashboard.",
    techStack: ["React", "Python", "FastAPI", "PostgreSQL"],
    githubUrl: "https://github.com/elena-r/defi-analytics",
    demoUrl: "https://defi-analytics.io",
    isFeatured: false,
    status: "APPROVED",
  },
  {
    id: "PRJ-3",
    title: "Generative UI Component Copilot",
    userName: "Aisha Patel",
    description: "Figma-to-Code compiler using fine-tuned vision models and glassmorphic styling.",
    techStack: ["TypeScript", "PyTorch", "TailwindCSS"],
    githubUrl: "https://github.com/aisha-p/gen-ui-copilot",
    demoUrl: "https://gen-ui.design",
    isFeatured: true,
    status: "PENDING",
  },
];

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>(mockProjects);

  const toggleFeatured = (id: string) => {
    setProjects(projects.map((p) => (p.id === id ? { ...p, isFeatured: !p.isFeatured } : p)));
  };

  const updateStatus = (id: string, status: ProjectItem["status"]) => {
    setProjects(projects.map((p) => (p.id === id ? { ...p, status } : p)));
  };

  return (
    <div className="animate-in fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Showcase Projects Moderation
        </h1>
        <p className="mt-1 text-xs text-foreground-subtle">
          Review student portfolio projects, feature highlight entries, and verify repository URLs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((prj) => (
          <div
            key={prj.id}
            className={`flex flex-col justify-between space-y-4 rounded-2xl border bg-surface p-5 shadow-sm transition-all bg-surface-raised ${
              prj.isFeatured
                ? "border-warning/40 ring-1 ring-warning/20"
                : "border-border"
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-foreground-subtle">{prj.userName}</span>
                <button
                  onClick={() => {
                    toggleFeatured(prj.id);
                  }}
                  className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold transition-colors ${
                    prj.isFeatured
                      ? "border-warning/30 bg-warning/10 text-warning"
                      : "border-border bg-surface-overlay text-foreground-subtle"
                  }`}
                >
                  <Star
                    className={`h-3 w-3 ${prj.isFeatured ? "fill-warning text-warning" : ""}`}
                  />
                  <span>{prj.isFeatured ? "Featured" : "Standard"}</span>
                </button>
              </div>

              <h3 className="text-base font-bold text-foreground">{prj.title}</h3>
              <p className="line-clamp-3 text-xs leading-relaxed text-foreground-subtle">
                {prj.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {prj.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="rounded-md bg-surface-overlay px-2 py-0.5 text-[10px] font-semibold text-foreground-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-border pt-3">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <a
                    href={prj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-foreground-subtle hover:text-foreground"
                  >
                    <Code2 className="h-4 w-4" />
                    <span>Repo</span>
                  </a>
                  <a
                    href={prj.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-foreground-subtle hover:text-iris"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Demo</span>
                  </a>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    prj.status === "APPROVED"
                      ? "bg-success/10 text-success"
                      : prj.status === "PENDING"
                        ? "bg-warning/10 text-warning"
                        : "bg-danger/10 text-danger"
                  }`}
                >
                  {prj.status}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    updateStatus(prj.id, "APPROVED");
                  }}
                  className="flex-1 rounded-xl bg-success py-1.5 text-xs font-semibold text-on-accent transition-colors hover:brightness-105"
                >
                  Approve
                </button>
                <button
                  onClick={() => {
                    updateStatus(prj.id, "FLAGGED");
                  }}
                  className="flex-1 rounded-xl bg-surface-overlay py-1.5 text-xs font-semibold text-danger transition-colors hover:bg-danger/10"
                >
                  Flag
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
