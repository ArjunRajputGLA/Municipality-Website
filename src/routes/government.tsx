import { createFileRoute, Link } from "@tanstack/react-router";
import { getMayor, council, meetings } from "@/data/council";
import { wards } from "@/data/wards";
import { budgetHeadline } from "@/data/budget";
import { Building2, Users, MapPin, Calendar, FileText, ArrowRight, ShieldCheck, PieChart } from "lucide-react";

export const Route = createFileRoute("/government")({
  head: () => ({
    meta: [
      { title: "City Government — City of Meridian" },
      { name: "description", content: "Learn about Mayor Eleanor Lin, the 12 ward councillors, city budget, public meetings, and statutory notices." },
    ],
  }),
  component: GovernmentPage,
});

function GovernmentPage() {
  const mayor = getMayor();
  const upcomingMeetings = meetings.filter((m) => m.status === "upcoming").slice(0, 3);

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">City Government</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Meridian City Government
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-6">
            Transparent, accountable leadership for 1.215 million residents across 12 city wards.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        {/* Mayor's Message Banner */}
        <div className="bg-surface border border-border rounded-2xl p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-md">
          <div className="md:col-span-4 lg:col-span-3">
            <img src={mayor.photo} alt={mayor.name} className="w-full h-64 md:h-72 object-cover rounded-xl border border-border shadow-sm" />
          </div>
          <div className="md:col-span-8 lg:col-span-9 space-y-4">
            <span className="px-3 py-1 bg-accent/10 text-accent font-bold text-xs rounded-full uppercase tracking-wider">
              OFFICE OF THE MAYOR
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">{mayor.name}</h2>
            <p className="text-ink-muted text-base leading-relaxed">{mayor.bio}</p>
            <div className="pt-2 flex flex-wrap gap-4 text-sm font-semibold">
              <Link to="/government/council" className="text-accent hover:underline flex items-center gap-1">
                Meet All 12 Ward Councillors <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/government/find-my-ward" className="text-accent hover:underline flex items-center gap-1">
                Find Your Local Ward & Councillor <MapPin className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Governance Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            to="/government/council"
            className="p-6 bg-surface border border-border rounded-xl hover:border-accent hover:shadow-lg transition-all group"
          >
            <Users className="w-10 h-10 text-accent mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold text-ink mb-2">Council & Mayor</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Bios, committees, term dates, and direct contact details for Mayor Lin and 12 councillors.
            </p>
          </Link>

          <Link
            to="/government/find-my-ward"
            className="p-6 bg-surface border border-border rounded-xl hover:border-accent hover:shadow-lg transition-all group"
          >
            <MapPin className="w-10 h-10 text-emerald-500 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold text-ink mb-2">Find My Ward</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Ward directory, boundaries, waste collection schedules, polling locations, and active projects.
            </p>
          </Link>

          <Link
            to="/government/meetings"
            className="p-6 bg-surface border border-border rounded-xl hover:border-accent hover:shadow-lg transition-all group"
          >
            <Calendar className="w-10 h-10 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold text-ink mb-2">Council Meetings</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Agendas, official minutes, video recordings, and upcoming public hearing dates.
            </p>
          </Link>

          <Link
            to="/transparency"
            className="p-6 bg-surface border border-border rounded-xl hover:border-accent hover:shadow-lg transition-all group"
          >
            <PieChart className="w-10 h-10 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold text-ink mb-2">Budget & Transparency</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Interactive FY2026–27 budget breakdown ({budgetHeadline.totalBudget}), open datasets, and statutory notices.
            </p>
          </Link>
        </div>

        {/* Upcoming Council Meetings Preview */}
        <div className="bg-surface border border-border rounded-xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-ink flex items-center gap-2">
              <Calendar className="w-6 h-6 text-accent" /> Upcoming Council Meetings
            </h2>
            <Link to="/government/meetings" className="text-accent font-bold text-sm hover:underline">
              View All 18 Meetings →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingMeetings.map((m) => (
              <div key={m.id} className="bg-surface-elevated border border-border p-5 rounded-xl space-y-3">
                <span className="text-xs font-bold text-accent uppercase tracking-wider block">
                  {new Date(m.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} @ {m.time}
                </span>
                <h3 className="font-bold text-ink text-base">{m.body}</h3>
                <p className="text-xs text-ink-muted flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {m.location}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
