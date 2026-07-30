import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { departments } from "@/data/departments";
import { Building2, Search, ArrowRight, Phone, Mail, MapPin } from "lucide-react";

export const Route = createFileRoute("/departments")({
  head: () => ({
    meta: [
      { title: "City Departments — City of Meridian" },
      { name: "description", content: "Directory of all 24 City of Meridian municipal departments, divisions, and agency leadership." },
    ],
  }),
  component: DepartmentsPage,
});

function DepartmentsPage() {
  const [query, setQuery] = useState("");

  const filteredDepts = departments.filter((d) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return d.name.toLowerCase().includes(q) || d.mission.toLowerCase().includes(q) || d.directorName.toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Departments</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            City Departments & Agencies
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Directory of all 24 municipal departments delivering public services, managing infrastructure, and guiding civic policy.
          </p>

          <div className="relative max-w-xl">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
            <input
              type="text"
              placeholder="Search departments or directors..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-lg text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent text-sm"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDepts.map((d) => (
            <Link
              key={d.id}
              to="/departments/$slug"
              params={{ slug: d.slug }}
              className="group bg-surface border border-border rounded-xl p-6 hover:border-accent hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{d.icon || "🏛️"}</span>
                  <div>
                    <h3 className="text-lg font-bold text-ink group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">{d.name}</h3>
                    <span className="text-xs text-ink-muted">Director: {d.directorName}</span>
                  </div>
                </div>
                <p className="text-sm text-ink-muted line-clamp-3 leading-relaxed mb-4">{d.mission}</p>
              </div>

              <div className="pt-4 border-t border-border/50 text-xs text-ink-muted space-y-1.5">
                <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-accent" /> {d.phone}</div>
                <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-accent" /> {d.email}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
