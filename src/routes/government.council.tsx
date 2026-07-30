import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { council, CouncilMember } from "@/data/council";
import { Mail, Phone, Calendar, Users, MapPin, X } from "lucide-react";

export const Route = createFileRoute("/government/council")({
  head: () => ({
    meta: [
      { title: "City Council & Mayor — City of Meridian" },
      { name: "description", content: "Directory of Mayor Eleanor Lin and the 12 ward councillors representing Meridian." },
    ],
  }),
  component: CouncilPage,
});

function CouncilPage() {
  const [selectedMember, setSelectedMember] = useState<CouncilMember | null>(null);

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
            <span className="text-ink font-medium">City Council</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Mayor & City Council Directory
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl">
            The Meridian City Council consists of the Mayor and 12 councillors elected to represent individual geographic wards.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        {/* Mayor Highlight Card */}
        {council.filter((m) => m.role === "mayor").map((mayor) => (
          <div key={mayor.id} className="bg-surface border-2 border-accent/40 rounded-2xl p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-md">
            <div className="md:col-span-4 lg:col-span-3">
              <img src={mayor.photo} alt={mayor.name} className="w-full h-72 object-cover rounded-xl border border-border" />
            </div>
            <div className="md:col-span-8 lg:col-span-9 space-y-3">
              <span className="px-3 py-1 bg-accent text-accent-foreground font-bold text-xs rounded-full uppercase tracking-wider">
                MAYOR OF MERIDIAN
              </span>
              <h2 className="text-3xl font-extrabold text-ink">{mayor.name}</h2>
              <p className="text-ink-muted leading-relaxed text-sm">{mayor.bio}</p>

              <div className="flex flex-wrap gap-4 text-xs text-ink-muted pt-2">
                <span className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-accent" /> {mayor.phone}</span>
                <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-accent" /> {mayor.email}</span>
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-accent" /> Term ends: {mayor.termEnds}</span>
              </div>
            </div>
          </div>
        ))}

        {/* 12 Ward Councillors */}
        <div>
          <h2 className="text-2xl font-bold text-ink mb-6">Ward Councillors (12 Wards)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {council.filter((m) => m.role === "councillor").map((councillor) => (
              <div
                key={councillor.id}
                onClick={() => setSelectedMember(councillor)}
                className="bg-surface border border-border rounded-xl p-6 hover:border-accent hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <img src={councillor.photo} alt={councillor.name} className="w-20 h-20 rounded-full object-cover border-2 border-border group-hover:border-accent transition-colors" />
                    <div>
                      <span className="text-xs font-bold text-accent uppercase tracking-wider block">
                        Ward {councillor.ward} Councillor
                      </span>
                      <h3 className="text-lg font-bold text-ink group-hover:text-accent transition-colors">
                        {councillor.name}
                      </h3>
                      <span className="text-xs text-ink-muted block mt-1">Term: {councillor.termEnds}</span>
                    </div>
                  </div>
                  <p className="text-xs text-ink-muted line-clamp-3 leading-relaxed mb-4">{councillor.bio}</p>
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-accent font-semibold">
                  <span>View Full Profile & Committees</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Member Profile Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 text-ink-muted hover:text-ink p-1 rounded-full hover:bg-surface-elevated"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-6 border-b border-border pb-4">
              <img src={selectedMember.photo} alt={selectedMember.name} className="w-20 h-20 rounded-full object-cover border-2 border-accent" />
              <div>
                <span className="text-xs font-bold text-accent uppercase">
                  {selectedMember.ward ? `Ward ${selectedMember.ward} Councillor` : "Mayor"}
                </span>
                <h3 className="text-2xl font-bold text-ink">{selectedMember.name}</h3>
                <span className="text-xs text-ink-muted">{selectedMember.party}</span>
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <h4 className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-1">Biography</h4>
                <p className="text-ink leading-relaxed">{selectedMember.bio}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-2">Committee Assignments</h4>
                <ul className="space-y-1 text-ink text-xs font-medium">
                  {selectedMember.committees.map((c, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent"></span> {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-border space-y-2 text-xs">
                <div className="flex items-center gap-2 text-ink">
                  <Phone className="w-4 h-4 text-accent" />
                  <span>{selectedMember.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-ink">
                  <Mail className="w-4 h-4 text-accent" />
                  <a href={`mailto:${selectedMember.email}`} className="text-accent hover:underline">{selectedMember.email}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
