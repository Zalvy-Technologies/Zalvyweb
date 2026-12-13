"use client";

import { useState } from "react";
import { X, Copy, Check, FileJson } from "lucide-react";

interface JsonDiffModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  data: Record<string, unknown>;
}

export function JsonDiffModal({ isOpen, onClose, title, data }: JsonDiffModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const jsonText = JSON.stringify(data, null, 2);

  const copyToClipboard = () => {
    void navigator.clipboard.writeText(jsonText);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="animate-in fade-in fixed inset-0 z-50 flex items-center justify-center bg-surface-overlay/80 p-4 backdrop-blur-sm">
      <div className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-surface-overlay/50 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-iris/10 p-2 text-iris">
              <FileJson className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-foreground">{title}</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-1.5 rounded-xl bg-surface-overlay px-3 py-1.5 text-xs font-semibold text-foreground-muted transition-colors hover:bg-border"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-success" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? "Copied!" : "Copy JSON"}</span>
            </button>
            <button
              onClick={onClose}
              className="rounded-xl p-1.5 text-foreground-decorative transition-colors hover:bg-surface-overlay hover:text-foreground-muted"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="custom-scrollbar flex-1 overflow-y-auto bg-surface-raised p-6 font-mono text-xs leading-relaxed text-success">
          <pre>{jsonText}</pre>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-border bg-surface-overlay/50 px-6 py-3">
          <button
            onClick={onClose}
            className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground shadow-md shadow-accent/20 transition-all hover:brightness-105"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
}
