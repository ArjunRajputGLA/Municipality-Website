import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Cookie, CheckCircle2, ShieldCheck, Settings, Save } from "lucide-react";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Settings & Policy — City of Meridian" },
      { name: "description", content: "Manage your cookie preferences for theme, font size, and website performance analytics on meridian.gov." },
    ],
  }),
  component: CookiesPage,
});

function CookiesPage() {
  const [analytics, setAnalytics] = useState(true);
  const [preferences, setPreferences] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 4000);
  };

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Cookie Settings</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Cookie Policy & Preference Center
          </h1>
          <p className="text-lg text-ink-muted leading-relaxed">
            The City of Meridian uses functional cookies to remember your display preferences (such as light/dark mode and text scaling) and strictly anonymised analytics to improve website navigation.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-8">
        {/* Interactive Cookie Preference Form */}
        <form onSubmit={handleSave} className="bg-surface p-8 rounded-2xl border border-border space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="text-xl font-bold text-ink flex items-center gap-2">
              <Settings className="w-5 h-5 text-accent" /> Manage Cookie Settings
            </h2>
            {saved && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 animate-in fade-in duration-200">
                <CheckCircle2 className="w-3.5 h-3.5" /> Preferences Saved!
              </span>
            )}
          </div>

          <div className="space-y-6">
            {/* Essential Cookies */}
            <div className="flex items-start justify-between gap-4 p-4 bg-surface-elevated rounded-xl border border-border">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-ink text-base">Essential & Necessary Cookies</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    ALWAYS ACTIVE
                  </span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Required for core security, session management, CSRF token validation, and basic routing. These cannot be disabled.
                </p>
              </div>
              <input type="checkbox" disabled checked className="mt-1 w-5 h-5 opacity-50 cursor-not-allowed" />
            </div>

            {/* Accessibility & Preferences Cookies */}
            <div className="flex items-start justify-between gap-4 p-4 bg-surface-elevated rounded-xl border border-border">
              <div className="space-y-1">
                <h3 className="font-bold text-ink text-base">Display & Accessibility Preferences</h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Remembers your chosen color theme (`light` / `dark`) and accessibility text size multiplier (`A A A`) across sessions.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer mt-1">
                <input
                  type="checkbox"
                  checked={preferences}
                  onChange={(e) => setPreferences(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
              </label>
            </div>

            {/* Analytics Cookies */}
            <div className="flex items-start justify-between gap-4 p-4 bg-surface-elevated rounded-xl border border-border">
              <div className="space-y-1">
                <h3 className="font-bold text-ink text-base">Anonymised Analytics & Performance</h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Allows municipal webmasters to aggregate search trends and high-traffic service requests without collecting IP addresses or personal identities.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer mt-1">
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-accent text-accent-foreground font-bold rounded-xl hover:opacity-90 transition-opacity text-sm flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save Cookie Preferences
            </button>
          </div>
        </form>

        {/* Technical Cookie Table */}
        <div className="bg-surface p-8 rounded-2xl border border-border space-y-4">
          <h2 className="text-lg font-bold text-ink">Cookies Placed by Meridian.gov</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border uppercase font-bold text-ink-muted">
                  <th className="pb-2">Cookie Name</th>
                  <th className="pb-2">Domain</th>
                  <th className="pb-2">Purpose</th>
                  <th className="pb-2">Expiration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-ink-muted">
                <tr>
                  <td className="py-2.5 font-mono font-bold text-ink">theme_mode</td>
                  <td className="py-2.5">meridian.gov</td>
                  <td className="py-2.5">Stores light/dark mode UI selection</td>
                  <td className="py-2.5">1 Year</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-mono font-bold text-ink">text_scale</td>
                  <td className="py-2.5">meridian.gov</td>
                  <td className="py-2.5">Stores accessibility font scaling level</td>
                  <td className="py-2.5">1 Year</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-mono font-bold text-ink">session_id</td>
                  <td className="py-2.5">meridian.gov</td>
                  <td className="py-2.5">CSRF defense & payment session state</td>
                  <td className="py-2.5">Session</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
