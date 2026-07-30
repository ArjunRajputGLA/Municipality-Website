import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { applications, PermitApplication } from "@/data/applications";
import { Search, FileText, CheckCircle2, Clock, MapPin, X } from "lucide-react";

export const Route = createFileRoute("/permits")({
  head: () => ({
    meta: [
      { title: "Building & Planning Permit Tracker — City of Meridian" },
      { name: "description", content: "Track active building permits, planning applications, and submit public feedback." },
    ],
  }),
  component: PermitsPage,
});

function PermitsPage() {
  const [refInput, setRefInput] = useState("");
  const [selectedApp, setSelectedApp] = useState<PermitApplication | null>(applications[0]);

  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Permits & Planning</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Building & Planning Applications Tracker
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Look up active development applications, inspect architectural drawings, and submit public comments online.
          </p>

          <div className="flex gap-3 max-w-xl">
            <input
              type="text"
              placeholder="Search reference number (e.g. PLN-2026-0412)"
              value={refInput}
              onChange={(e) => setRefInput(e.target.value)}
              className="flex-1 px-4 py-3 bg-surface border border-border rounded-lg text-ink text-sm font-mono focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              onClick={() => {
                const found = applications.find((a) => a.referenceNumber.toLowerCase().includes(refInput.toLowerCase()));
                if (found) setSelectedApp(found);
              }}
              className="px-6 py-3 bg-accent text-accent-foreground font-bold rounded-lg hover:opacity-90 text-sm"
            >
              Lookup Application
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Applications List */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-lg font-bold text-ink mb-4">Active Applications ({applications.length})</h2>
          {applications.map((app) => (
            <div
              key={app.id}
              onClick={() => setSelectedApp(app)}
              className={`p-5 rounded-xl border cursor-pointer transition-all ${
                selectedApp?.id === app.id
                  ? "bg-surface border-accent shadow-md ring-2 ring-accent/30"
                  : "bg-surface border-border hover:border-accent/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-mono font-bold text-accent">{app.referenceNumber}</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-surface-elevated text-ink-muted uppercase">
                  {app.status}
                </span>
              </div>
              <h3 className="font-bold text-ink text-base mb-1">{app.propertyAddress}</h3>
              <p className="text-xs text-ink-muted line-clamp-2">{app.description}</p>
            </div>
          ))}
        </div>

        {/* Detail Panel */}
        {selectedApp && (
          <div className="lg:col-span-7 bg-surface border border-border rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="border-b border-border pb-4">
              <span className="text-xs font-mono font-bold text-accent uppercase">{selectedApp.referenceNumber}</span>
              <h2 className="text-2xl font-bold text-ink mt-1">{selectedApp.propertyAddress}</h2>
              <p className="text-xs text-ink-muted">Applicant: {selectedApp.applicantName} • Ward {selectedApp.ward}</p>
            </div>

            <div>
              <h3 className="text-xs font-bold text-ink-muted uppercase mb-2">Project Description</h3>
              <p className="text-sm text-ink leading-relaxed">{selectedApp.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-surface-elevated p-4 rounded-xl border border-border text-xs">
              <div>
                <span className="text-ink-muted block uppercase font-semibold">Status</span>
                <span className="font-bold text-ink capitalize">{selectedApp.status}</span>
              </div>
              <div>
                <span className="text-ink-muted block uppercase font-semibold">Assigned Planner</span>
                <span className="font-bold text-ink">{selectedApp.plannerAssigned}</span>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-ink-muted uppercase mb-3">Submitted Documents</h3>
              <div className="space-y-2">
                {selectedApp.documents.map((doc, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-surface-elevated rounded-lg border border-border text-xs">
                    <span className="font-semibold text-ink flex items-center gap-2">
                      <FileText className="w-4 h-4 text-accent" /> {doc.title}
                    </span>
                    <button onClick={() => alert(`Downloading ${doc.title}...`)} className="text-accent font-bold hover:underline">
                      Download PDF
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {selectedApp.publicCommentDeadline && (
              <div className="pt-4 border-t border-border flex justify-end">
                <button
                  onClick={() => alert(`Public comment form opened for application ${selectedApp.referenceNumber}`)}
                  className="px-6 py-2.5 bg-accent text-accent-foreground font-bold rounded-xl text-sm hover:opacity-90"
                >
                  Submit Public Representation
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
