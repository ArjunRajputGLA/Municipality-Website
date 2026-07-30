import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { wards, Ward } from "@/data/wards";
import { MapPin, Phone, Mail, Calendar, Trash2, CheckCircle2, User, Layers, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/government/find-my-ward")({
  head: () => ({
    meta: [
      { title: "Find My Ward & Councillor — City of Meridian" },
      { name: "description", content: "Look up your ward by number or address to see your councillor, waste collection day, polling station, and local capital projects." },
    ],
  }),
  component: WardFinderPage,
});

function WardFinderPage() {
  const [selectedWardNumber, setSelectedWardNumber] = useState<number>(1);
  const [addressSearch, setAddressSearch] = useState("");

  const activeWard = wards.find((w) => w.number === selectedWardNumber) || wards[0];

  const handleAddressLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressSearch.trim()) return;
    // Map sample street names to wards or default to ward based on string length
    const lower = addressSearch.toLowerCase();
    let wardMatch = 1;
    if (lower.includes("ironbridge")) wardMatch = 9;
    else if (lower.includes("sandhill")) wardMatch = 8;
    else if (lower.includes("kestrel")) wardMatch = 4;
    else if (lower.includes("alder")) wardMatch = 7;
    else if (lower.includes("willowbank")) wardMatch = 6;
    else if (lower.includes("oakfield")) wardMatch = 5;
    else if (lower.includes("ridgeview")) wardMatch = 3;
    else if (lower.includes("foundry") || lower.includes("harbour")) wardMatch = 1;
    else if (lower.includes("greenhill")) wardMatch = 12;
    else wardMatch = (addressSearch.length % 12) + 1;

    setSelectedWardNumber(wardMatch);
  };

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link to="/government" className="hover:underline">Government</Link>
            <span>/</span>
            <span className="text-ink font-medium">Ward Directory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Find Your Ward & Local Services
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Look up your ward by street address or select a ward to find your councillor, waste collection day, polling station, and local street repair projects.
          </p>

          {/* Address Lookup Form */}
          <form onSubmit={handleAddressLookup} className="flex gap-3 max-w-2xl">
            <div className="relative flex-1">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
              <input
                type="text"
                placeholder="Enter your street address (e.g. 410 Ironbridge Road)"
                value={addressSearch}
                onChange={(e) => setAddressSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-lg text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-accent text-accent-foreground font-bold rounded-lg hover:opacity-90 transition-opacity text-sm whitespace-nowrap"
            >
              Lookup Ward
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Ward Selector Grid */}
        <div className="mb-8">
          <h2 className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-4">Select Ward (1 to 12)</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2">
            {wards.map((w) => (
              <button
                key={w.number}
                onClick={() => setSelectedWardNumber(w.number)}
                className={`py-3 px-2 rounded-xl border text-center font-bold transition-all ${
                  selectedWardNumber === w.number
                    ? "bg-accent text-accent-foreground border-accent shadow-md scale-105"
                    : "bg-surface border-border text-ink hover:border-accent/40"
                }`}
              >
                <span className="block text-xs opacity-75">Ward</span>
                <span className="text-lg leading-none">{w.number}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Ward Detail view */}
        <div className="bg-surface border border-border rounded-2xl p-6 sm:p-10 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <span className="text-xs font-bold text-accent uppercase tracking-wider">MUNICIPAL DISTRICT</span>
                <h2 className="text-3xl font-extrabold text-ink">Ward {activeWard.number}: {activeWard.name}</h2>
              </div>
              <span className="px-3 py-1 bg-surface-elevated border border-border rounded-full text-xs font-bold text-ink-muted">
                Pop. {activeWard.population.toLocaleString()}
              </span>
            </div>

            <div>
              <h3 className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-2">Boundaries & Area</h3>
              <p className="text-ink text-base leading-relaxed">{activeWard.boundaryDescription}</p>
            </div>

            {/* Councillor Card */}
            <div className="bg-surface-elevated p-6 rounded-xl border border-border flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <img src={activeWard.councillorPhoto} alt={activeWard.councillorName} className="w-20 h-20 rounded-full object-cover border-2 border-accent shrink-0" />
              <div className="space-y-1.5 flex-1">
                <span className="text-xs font-bold text-accent uppercase">Your Elected Representative</span>
                <h4 className="text-xl font-bold text-ink">{activeWard.councillorName}</h4>
                <p className="text-xs text-ink-muted">{activeWard.surgeryHours}</p>

                <div className="flex flex-wrap gap-4 text-xs font-medium pt-2 text-ink">
                  <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-accent" /> {activeWard.phone}</span>
                  <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-accent" /> {activeWard.email}</span>
                </div>
              </div>
            </div>

            {/* Local Capital Projects */}
            <div>
              <h3 className="text-sm font-bold text-ink uppercase tracking-wider mb-3">Active Infrastructure Projects in Ward {activeWard.number}</h3>
              <div className="space-y-3">
                {activeWard.activeProjects.map((proj, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-surface-elevated rounded-xl border border-border">
                    <span className="font-semibold text-ink text-sm">{proj.title}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      proj.status === "Complete" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-accent/10 text-accent"
                    }`}>
                      {proj.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Schedule & Precinct Card */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-surface-elevated p-6 rounded-xl border border-border space-y-4">
              <h3 className="font-bold text-ink text-base border-b border-border pb-3">Ward Key Services</h3>

              <div className="space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <Trash2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-ink-muted uppercase">Waste Collection Day</span>
                    <span className="text-ink font-bold text-base">{activeWard.wasteCollectionDay}s</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-ink-muted uppercase">Polling Station</span>
                    <span className="text-ink font-medium">{activeWard.pollingStation}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Layers className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-ink-muted uppercase">Police Precinct</span>
                    <span className="text-ink font-medium">{activeWard.policePrecinct}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-ink-muted uppercase">Nearest Public Library</span>
                    <span className="text-ink font-medium">{activeWard.nearestLibrary}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
