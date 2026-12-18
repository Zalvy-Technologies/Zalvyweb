"use client";

import { useState } from "react";
import { Settings, Shield, AlertTriangle, Save, CheckCircle2 } from "lucide-react";

export default function AdminSettingsPage() {
  const [platformName, setPlatformName] = useState("Shribhuti Platform");
  const [supportEmail, setSupportEmail] = useState("support@shribhuti.com");
  const [rateLimit, setRateLimit] = useState(100);
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSaveSettings = (e: React.SyntheticEvent) => {
    e.preventDefault();
    setSavedBanner(true);
    setTimeout(() => {
      setSavedBanner(false);
    }, 3000);
  };

  return (
    <div className="animate-in fade-in max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Platform Global Settings
        </h1>
        <p className="mt-1 text-xs text-foreground-subtle">
          Configure general metadata, rate limiting, security parameters, and maintenance modes.
        </p>
      </div>

      {savedBanner && (
        <div className="animate-in fade-in flex items-center gap-2 rounded-2xl border border-success/20 bg-success/10 p-4 text-xs font-semibold text-success">
          <CheckCircle2 className="h-4 w-4" />
          <span>Global platform configuration updated successfully!</span>
        </div>
      )}

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* General Settings Card */}
        <div className="space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
            <Settings className="h-4 w-4 text-iris" />
            <span>General Platform Parameters</span>
          </h3>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="platform-brand-name"
                className="text-xs font-semibold text-foreground-subtle"
              >
                Platform Brand Name
              </label>
              <input
                id="platform-brand-name"
                type="text"
                value={platformName}
                onChange={(e) => {
                  setPlatformName(e.target.value);
                }}
                className="mt-1 w-full rounded-xl border border-border bg-surface-overlay px-3.5 py-2 text-xs text-foreground focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="support-email"
                className="text-xs font-semibold text-foreground-subtle"
              >
                Official Support Email
              </label>
              <input
                id="support-email"
                type="email"
                value={supportEmail}
                onChange={(e) => {
                  setSupportEmail(e.target.value);
                }}
                className="mt-1 w-full rounded-xl border border-border bg-surface-overlay px-3.5 py-2 text-xs text-foreground focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Security & Rate Limiting Card */}
        <div className="space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
            <Shield className="h-4 w-4 text-iris" />
            <span>Security & API Threshold Controls</span>
          </h3>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold text-foreground-subtle">
                <span>Global API Rate Limit (Requests per minute per IP)</span>
                <span className="font-bold text-iris">
                  {rateLimit} req/min
                </span>
              </div>
              <input
                type="range"
                aria-label="Global API Rate Limit (Requests per minute per IP)"
                min="30"
                max="500"
                step="10"
                value={rateLimit}
                onChange={(e) => {
                  setRateLimit(Number(e.target.value));
                }}
                className="accent-accent mt-2 w-full cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Maintenance Mode Card */}
        <div className="space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-foreground">
                <AlertTriangle className="h-4 w-4 text-warning" />
                <span>Scheduled Maintenance Mode</span>
              </h3>
              <p className="mt-0.5 text-xs text-foreground-subtle">
                When active, non-admin users will see a maintenance notice page.
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={maintenanceMode}
              aria-label="Maintenance mode"
              onClick={() => {
                setMaintenanceMode(!maintenanceMode);
              }}
              className={`relative h-6 w-12 rounded-full p-0.5 transition-colors ${
                maintenanceMode ? "bg-warning" : "bg-border"
              }`}
            >
              <div
                className={`h-5 w-5 rounded-full bg-surface transition-transform ${
                  maintenanceMode ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-xl bg-accent px-6 py-2.5 text-xs font-semibold text-accent-foreground shadow-md shadow-accent/20 transition-all hover:brightness-105"
          >
            <Save className="h-4 w-4" />
            <span>Save Platform Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
}
