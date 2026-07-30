import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { notices, StatutoryNotice } from "@/data/notices";
import { Search, FileText, Calendar, Tag, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/notices")({
  head: () => ({
    meta: [
      { title: "Statutory Public Notices — City of Meridian" },
      { name: "description", content: "Official public notices for planning, traffic closures, liquor licenses, environmental assessments, and rate resolutions." },
    ],
  }),
  component: NoticesPage,
});

function NoticesPage() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filteredNotices = notices.filter((n) => {
    if (typeFilter !== "all" && n.type !== typeFilter) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return n.title.toLowerCase().includes(q) || n.reference.toLowerCase().includes(q) || n.body.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link to="/government" className="hover:underline">Government</Link>
            <span>/</span>
            <span className="text-ink font-medium">Public Notices</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Statutory Public Notices Directory
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Official statutory advertisements for land use planning, temporary traffic orders, liquor applications, environmental assessments, and rate declarations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="relative sm:col-span-8">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
              <input
                type="text"
                placeholder="Search notices by reference or location..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-lg text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>
            <div className="sm:col-span-4">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-ink text-sm font-medium capitalize"
              >
                <option value="all">All Notice Types ({notices.length})</option>
                <option value="planning">Planning & Zoning</option>
                <option value="traffic">Traffic & Road Closures</option>
                <option value="liquor">Liquor Licences</option>
                <option value="environment">Environmental Assessments</option>
                <option value="rates">Rates & Taxation</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-4">
        {filteredNotices.map((n) => (
          <div key={n.id} className="bg-surface border border-border rounded-xl p-6 hover:border-accent/40 shadow-sm transition-all space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-accent">{n.reference}</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-surface-elevated border border-border text-ink-muted">
                  {n.type}
                </span>
              </div>
              <span className="text-xs text-ink-muted">
                Posted: {n.postedAt} • Closes: {n.takedownAt}
              </span>
            </div>

            <h3 className="text-lg font-bold text-ink">{n.title}</h3>
            <p className="text-sm text-ink-muted leading-relaxed">{n.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
