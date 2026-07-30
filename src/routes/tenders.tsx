import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { tenders, Tender } from "@/data/tenders";
import { Search, FileText, Calendar, DollarSign, ArrowRight, ShieldCheck, CheckCircle2, X } from "lucide-react";

export const Route = createFileRoute("/tenders")({
  head: () => ({
    meta: [
      { title: "Procurement & Tenders — City of Meridian" },
      { name: "description", content: "Explore active municipal tenders, procurement notices, expressions of interest, and contract awards." },
    ],
  }),
  component: TendersPage,
});

function TendersPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("open");
  const [selectedTender, setSelectedTender] = useState<Tender | null>(null);

  const filteredTenders = tenders.filter((t) => {
    if (statusFilter !== "all" && t.status !== statusFilter) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return t.title.toLowerCase().includes(q) || t.reference.toLowerCase().includes(q) || t.scope.toLowerCase().includes(q);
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
            <span className="text-ink font-medium">Procurement & Tenders</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            City Procurement & Tenders Board
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Access 40 active procurement opportunities, request tender documentation, and submit expressions of interest online.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="relative sm:col-span-8">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
              <input
                type="text"
                placeholder="Search tenders by keyword or reference (e.g. TND-2026-001)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-lg text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>
            <div className="sm:col-span-4">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-3 bg-surface border border-border rounded-lg text-ink text-sm font-medium capitalize"
              >
                <option value="open">Open Tenders ({tenders.filter((t) => t.status === "open").length})</option>
                <option value="closed">Under Evaluation / Closed</option>
                <option value="awarded">Awarded Contracts</option>
                <option value="all">All Tenders ({tenders.length})</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTenders.map((t) => (
            <div
              key={t.id}
              onClick={() => setSelectedTender(t)}
              className="bg-surface border border-border rounded-xl p-6 hover:border-accent hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-border pb-3 mb-3">
                  <span className="text-xs font-mono font-bold text-accent">{t.reference}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    t.status === "open" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20" : "bg-surface-elevated text-ink-muted"
                  }`}>
                    {t.status.toUpperCase()}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-ink group-hover:text-accent transition-colors mb-2">{t.title}</h3>
                <p className="text-sm text-ink-muted line-clamp-3 leading-relaxed mb-4">{t.scope}</p>
              </div>

              <div className="pt-4 border-t border-border/50 flex items-center justify-between text-xs text-ink-muted">
                <span className="font-bold text-ink">Est. Value: {t.estimatedValue}</span>
                <span className="text-accent font-semibold flex items-center gap-1">
                  View Scope & Apply →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tender Modal */}
      {selectedTender && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setSelectedTender(null)}
              className="absolute top-4 right-4 text-ink-muted hover:text-ink p-1 rounded-full hover:bg-surface-elevated"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-mono font-bold text-accent uppercase block mb-1">{selectedTender.reference}</span>
            <h3 className="text-2xl font-bold text-ink mb-4">{selectedTender.title}</h3>
            <p className="text-sm text-ink leading-relaxed mb-4">{selectedTender.scope}</p>

            <div className="bg-surface-elevated p-4 rounded-xl border border-border text-xs space-y-2 mb-6">
              <div className="flex justify-between"><span className="text-ink-muted">Estimated Value:</span><span className="font-bold text-ink">{selectedTender.estimatedValue}</span></div>
              <div className="flex justify-between"><span className="text-ink-muted">Published Date:</span><span className="text-ink">{selectedTender.publishedAt}</span></div>
              <div className="flex justify-between"><span className="text-ink-muted">Submission Deadline:</span><span className="font-bold text-emerald-500">{selectedTender.closesAt}</span></div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => alert(`Expression of Interest submitted for ${selectedTender.reference}!`)}
                className="w-full py-3 bg-accent text-accent-foreground font-bold rounded-xl hover:opacity-90"
              >
                Submit Expression of Interest
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
