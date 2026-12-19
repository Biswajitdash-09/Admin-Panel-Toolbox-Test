"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export default function SettingsPage() {
  const [workspaceName, setWorkspaceName] = useState("Toolbox Admin");
  const [email, setEmail] = useState("elena@acme.io");
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Settings</h1>
        <p className="text-sm text-zinc-500">
          Update workspace preferences and notification rules.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-xs"
      >
        <div className="space-y-4">
          <h2 className="text-base font-semibold text-zinc-900">Workspace Profile</h2>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-700">
              Workspace Name
            </label>
            <input
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              className="h-10 w-full rounded-lg border border-zinc-200 px-3 text-sm outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-700">
              Admin Contact Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 w-full rounded-lg border border-zinc-200 px-3 text-sm outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="space-y-3 border-t border-zinc-100 pt-5">
          <h2 className="text-base font-semibold text-zinc-900">Notifications</h2>
          <label className="flex items-center justify-between rounded-lg bg-zinc-50 p-3">
            <div>
              <p className="text-sm font-medium text-zinc-900">Weekly Digest</p>
              <p className="text-xs text-zinc-500">Receive a summary every Monday morning.</p>
            </div>
            <input
              type="checkbox"
              checked={weeklyDigest}
              onChange={(e) => setWeeklyDigest(e.target.checked)}
              className="h-4 w-4 rounded accent-indigo-600"
            />
          </label>
          <label className="flex items-center justify-between rounded-lg bg-zinc-50 p-3">
            <div>
              <p className="text-sm font-medium text-zinc-900">Order Alerts</p>
              <p className="text-xs text-zinc-500">Instant notification for new paid orders.</p>
            </div>
            <input
              type="checkbox"
              checked={orderAlerts}
              onChange={(e) => setOrderAlerts(e.target.checked)}
              className="h-4 w-4 rounded accent-indigo-600"
            />
          </label>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Save Changes
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600">
              <Check className="h-4 w-4" />
              Saved
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
