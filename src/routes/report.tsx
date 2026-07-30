import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { requestTypes, RequestType } from "@/data/requests";
import { AlertCircle, Camera, CheckCircle2, MapPin, Send, ShieldAlert, ArrowRight, Search, Clock } from "lucide-react";

export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "Report an Issue (Meridian 311) — City of Meridian" },
      { name: "description", content: "Submit a 311 request for potholes, streetlight outages, missed waste, or water leaks." },
    ],
  }),
  component: ReportIssuePage,
});

function ReportIssuePage() {
  const [selectedType, setSelectedType] = useState<RequestType | null>(null);
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [ward, setWard] = useState("9");
  const [photoUploaded, setPhotoUploaded] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refNumber = `MER-311-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refNumber);
  };

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">311 Report</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
                Meridian 311 Service Desk
              </h1>
              <p className="text-lg text-ink-muted max-w-2xl">
                Report non-emergency civic issues such as potholes, streetlight failures, water leaks, or graffiti directly to municipal maintenance teams.
              </p>
            </div>
            <Link
              to="/report/status"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 bg-surface border border-border text-ink font-bold rounded-xl hover:bg-surface-elevated transition-colors shadow-sm"
            >
              <Clock className="w-4 h-4 text-accent" /> Track Existing Request Status
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {!submittedRef ? (
          <div className="space-y-8">
            {/* Step 1: Select Category */}
            <div className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-ink mb-2">1. Select Issue Category</h2>
              <p className="text-sm text-ink-muted mb-6">Choose the category that best describes your report.</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {requestTypes.map((rt) => (
                  <button
                    key={rt.id}
                    onClick={() => setSelectedType(rt)}
                    className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      selectedType?.id === rt.id
                        ? "border-accent bg-accent/10 shadow-md ring-2 ring-accent/30"
                        : "border-border bg-surface-elevated hover:border-accent/40"
                    }`}
                  >
                    <span className="text-3xl mb-3">{rt.icon}</span>
                    <div>
                      <h3 className="font-bold text-ink text-sm mb-1">{rt.title}</h3>
                      <span className="text-xs text-ink-muted block">{rt.estimatedDays} day turn-around</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Details Form */}
            {selectedType && (
              <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-xl p-6 sm:p-8 space-y-6 animate-in fade-in duration-300">
                <div className="flex items-center gap-3 border-b border-border pb-4">
                  <span className="text-3xl">{selectedType.icon}</span>
                  <div>
                    <h2 className="text-xl font-bold text-ink">2. Provide Issue Details ({selectedType.title})</h2>
                    <p className="text-xs text-ink-muted">{selectedType.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-ink uppercase mb-2 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-accent" /> Location / Address
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 410 Ironbridge Road, near intersection"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-4 py-3 bg-surface-elevated border border-border rounded-lg text-ink placeholder:text-ink-muted text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-ink uppercase mb-2">Ward Number</label>
                    <select
                      value={ward}
                      onChange={(e) => setWard(e.target.value)}
                      className="w-full px-4 py-3 bg-surface-elevated border border-border rounded-lg text-ink text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      {Array.from({ length: 12 }, (_, i) => i + 1).map((w) => (
                        <option key={w} value={w}>Ward {w}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink uppercase mb-2">Detailed Description</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe the issue, size, severity, and any hazards..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-3 bg-surface-elevated border border-border rounded-lg text-ink placeholder:text-ink-muted text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  ></textarea>
                </div>

                {/* Photo Dropzone */}
                <div>
                  <label className="block text-xs font-bold text-ink uppercase mb-2">Attach Photo (Optional)</label>
                  <div
                    onClick={() => setPhotoUploaded(!photoUploaded)}
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
                      photoUploaded
                        ? "border-emerald-500 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400"
                        : "border-border bg-surface-elevated hover:border-accent"
                    }`}
                  >
                    <Camera className="w-8 h-8 mx-auto mb-2 opacity-70" />
                    {photoUploaded ? (
                      <span className="font-semibold text-sm">✓ Photo attached (photo_damage_01.jpg) — Click to remove</span>
                    ) : (
                      <span className="text-sm text-ink-muted">Click to attach photo or drag file here</span>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex justify-end">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 bg-accent text-accent-foreground font-bold rounded-xl hover:opacity-95 shadow-md flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" /> Submit 311 Service Request
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* Confirmation Screen */
          <div className="bg-surface border border-border rounded-2xl p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xl space-y-6">
            <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <h2 className="text-3xl font-extrabold text-ink">311 Request Submitted!</h2>
            <p className="text-ink-muted">
              Thank you for reporting this issue. Municipal teams have been notified and assigned a crew.
            </p>

            <div className="bg-surface-elevated p-6 rounded-xl border border-border text-center">
              <span className="text-xs font-bold text-ink-muted uppercase tracking-wider block mb-1">Your Tracking Reference Code</span>
              <span className="text-2xl font-mono font-extrabold text-accent">{submittedRef}</span>
              <p className="text-xs text-ink-muted mt-2">Save this code to track the resolution status online.</p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/report/status"
                className="px-6 py-3 bg-accent text-accent-foreground font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                Track Status Now <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => {
                  setSubmittedRef(null);
                  setSelectedType(null);
                  setAddress("");
                  setDescription("");
                }}
                className="px-6 py-3 bg-surface-elevated border border-border text-ink font-semibold rounded-xl hover:bg-surface"
              >
                Report Another Issue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
