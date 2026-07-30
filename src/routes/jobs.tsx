import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { jobs, Job } from "@/data/jobs";
import { Search, Briefcase, DollarSign, Calendar, MapPin, CheckCircle2, X } from "lucide-react";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "City Careers & Job Vacancies — City of Meridian" },
      { name: "description", content: "Explore 18 active job opportunities, civil service positions, and municipal careers." },
    ],
  }),
  component: JobsPage,
});

function JobsPage() {
  const [query, setQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const filteredJobs = jobs.filter((j) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return j.title.toLowerCase().includes(q) || j.department.toLowerCase().includes(q) || j.summary.toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Careers</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            City Careers & Employment
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Build a rewarding career serving 1.215 million residents. Competitive benefits, municipal pensions, and professional development.
          </p>

          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
            <input
              type="text"
              placeholder="Search vacancies (e.g. Engineer, Librarian, Operator)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-surface border border-border rounded-xl text-ink text-sm placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-accent transition-all shadow-xs"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-4">
        <h2 className="text-lg font-bold text-ink mb-4">Current Open Positions ({filteredJobs.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredJobs.map((j) => (
            <div
              key={j.id}
              onClick={() => setSelectedJob(j)}
              className="bg-surface border border-border rounded-xl p-6 hover:border-accent hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border pb-3 mb-3">
                  <span className="text-xs font-bold text-accent uppercase">{j.department}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-surface-elevated text-ink-muted">
                    {j.type}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-ink group-hover:text-accent transition-colors mb-1">{j.title}</h3>
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-3">{j.salaryRange} • Grade {j.grade}</p>
                <p className="text-sm text-ink-muted line-clamp-3 leading-relaxed mb-4">{j.summary}</p>
              </div>

              <div className="pt-4 border-t border-border/50 flex items-center justify-between text-xs text-ink-muted">
                <span>Closing Date: {j.closingDate}</span>
                <span className="text-accent font-semibold">Apply Now →</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setSelectedJob(null)}
              className="absolute top-4 right-4 text-ink-muted hover:text-ink p-1 rounded-full hover:bg-surface-elevated"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold text-accent uppercase">{selectedJob.department}</span>
            <h3 className="text-2xl font-bold text-ink mb-1">{selectedJob.title}</h3>
            <p className="text-sm font-semibold text-emerald-500 mb-4">{selectedJob.salaryRange} • Closing Date: {selectedJob.closingDate}</p>

            <p className="text-sm text-ink leading-relaxed mb-4">{selectedJob.summary}</p>

            <div className="mb-6 space-y-2">
              <h4 className="text-xs font-bold text-ink-muted uppercase">Key Requirements</h4>
              <ul className="space-y-1 text-xs text-ink">
                {selectedJob.requirements.map((req, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> {req}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => alert(`Application form opened for ${selectedJob.title}!`)}
              className="w-full py-3 bg-accent text-accent-foreground font-bold rounded-xl hover:opacity-90"
            >
              Start Job Application
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
