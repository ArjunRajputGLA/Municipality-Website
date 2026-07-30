import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { trackedRequests, TrackedRequest } from "@/data/requests";
import { Search, Clock, CheckCircle2, AlertCircle, MapPin, Calendar, FileText } from "lucide-react";

export const Route = createFileRoute("/report/status")({
  head: () => ({
    meta: [
      { title: "Track 311 Request Status — City of Meridian" },
      { name: "description", content: "Check the status and resolution timeline of your submitted 311 request." },
    ],
  }),
  component: TrackStatusPage,
});

function TrackStatusPage() {
  const [refInput, setRefInput] = useState("MER-311-2026-8891");
  const [activeRequest, setActiveRequest] = useState<TrackedRequest | null>(trackedRequests[0]);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    const found = trackedRequests.find((r) => r.referenceNumber.toLowerCase() === refInput.trim().toLowerCase());
    setActiveRequest(found || null);
  };

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link to="/report" className="hover:underline">311 Report</Link>
            <span>/</span>
            <span className="text-ink font-medium">Status Tracker</span>
          </div>
          <h1 className="text-3xl font-bold text-ink mb-3">Track Service Request Status</h1>
          <p className="text-ink-muted text-base mb-6">
            Enter your 311 reference number (e.g. MER-311-2026-8891) to check live maintenance progress.
          </p>

          <form onSubmit={handleSearch} className="flex gap-3 max-w-xl">
            <input
              type="text"
              required
              placeholder="Enter reference (e.g. MER-311-2026-8891)"
              value={refInput}
              onChange={(e) => setRefInput(e.target.value)}
              className="flex-1 px-4 py-3 bg-surface border border-border rounded-xl text-ink font-mono text-base focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-accent text-accent-foreground font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Search className="w-4 h-4" /> Track Status
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {activeRequest ? (
          <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 space-y-8 shadow-sm">
            {/* Status Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
              <div>
                <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider block mb-1">
                  {activeRequest.referenceNumber}
                </span>
                <h2 className="text-2xl font-bold text-ink">{activeRequest.title}</h2>
              </div>
              <div className="shrink-0">
                {activeRequest.status === "resolved" && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    <CheckCircle2 className="w-4 h-4" /> Resolved
                  </span>
                )}
                {activeRequest.status === "in-progress" && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                    <Clock className="w-4 h-4" /> In Progress
                  </span>
                )}
                {activeRequest.status === "scheduled" && (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                    <Calendar className="w-4 h-4" /> Crew Scheduled
                  </span>
                )}
              </div>
            </div>

            {/* Request Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-surface-elevated rounded-xl border border-border">
                <span className="text-xs font-semibold text-ink-muted uppercase block mb-1">Location</span>
                <span className="text-sm font-semibold text-ink flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-accent shrink-0" /> {activeRequest.address} (Ward {activeRequest.ward})
                </span>
              </div>
              <div className="p-4 bg-surface-elevated rounded-xl border border-border">
                <span className="text-xs font-semibold text-ink-muted uppercase block mb-1">Submitted</span>
                <span className="text-sm font-semibold text-ink flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-accent shrink-0" /> {new Date(activeRequest.submittedAt).toLocaleDateString()}
                </span>
              </div>
              <div className="p-4 bg-surface-elevated rounded-xl border border-border">
                <span className="text-xs font-semibold text-ink-muted uppercase block mb-1">Last Updated</span>
                <span className="text-sm font-semibold text-ink flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-accent shrink-0" /> {new Date(activeRequest.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Status Timeline */}
            <div>
              <h3 className="text-sm font-bold text-ink uppercase tracking-wider mb-6">Resolution Progress</h3>
              <div className="grid grid-cols-3 gap-2 relative">
                <div className="text-center p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-xs font-bold block">1. Received</span>
                </div>
                <div className={`text-center p-3 rounded-lg border ${
                  activeRequest.status === "in-progress" || activeRequest.status === "scheduled" || activeRequest.status === "resolved"
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                    : "bg-surface-elevated border-border text-ink-muted"
                }`}>
                  <Clock className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-xs font-bold block">2. In Progress</span>
                </div>
                <div className={`text-center p-3 rounded-lg border ${
                  activeRequest.status === "resolved"
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                    : "bg-surface-elevated border-border text-ink-muted"
                }`}>
                  <CheckCircle2 className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-xs font-bold block">3. Completed</span>
                </div>
              </div>
            </div>

            {/* Crew Notes */}
            {activeRequest.notes && (
              <div className="bg-surface-elevated p-5 rounded-xl border border-border">
                <h4 className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-accent" /> Public Works Maintenance Log
                </h4>
                <p className="text-sm text-ink leading-relaxed">{activeRequest.notes}</p>
              </div>
            )}
          </div>
        ) : searched ? (
          <div className="text-center py-12 bg-surface border border-border rounded-xl">
            <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-ink mb-1">No Request Found</h3>
            <p className="text-sm text-ink-muted">
              We couldn't find a 311 request matching "{refInput}". Please check the code and try again.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
