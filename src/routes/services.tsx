import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { services, ServiceCategory, Service } from "@/data/services";
import { Search, Filter, CheckCircle2, Clock, DollarSign, ArrowRight, Layers, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — City of Meridian" },
      { name: "description", content: "Browse all 84 official city services, pay bills, apply for permits, and report issues." },
    ],
  }),
  component: ServicesPage,
});

const CATEGORIES: { label: string; value: string }[] = [
  { label: "All Services (84)", value: "all" },
  { label: "Household & Living", value: "Household" },
  { label: "Business & Trade", value: "Business" },
  { label: "Transportation", value: "Transportation" },
  { label: "Building & Construction", value: "Building" },
  { label: "Public Safety", value: "Public safety" },
  { label: "Government", value: "Government" },
  { label: "Health & Community", value: "Health" },
];

function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"popular" | "alpha">("popular");

  const filteredServices = useMemo(() => {
    return services
      .filter((s) => {
        if (selectedCategory !== "all" && !s.categories?.includes(selectedCategory as any)) return false;
        if (onlineOnly && !s.isOnline) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = s.title.toLowerCase().includes(q);
          const matchDesc = s.shortDescription.toLowerCase().includes(q);
          const matchAlias = s.aliases?.some((a) => a.toLowerCase().includes(q));
          if (!matchTitle && !matchDesc && !matchAlias) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "alpha") return a.title.localeCompare(b.title);
        if (a.isMostVisited && !b.isMostVisited) return -1;
        if (!a.isMostVisited && b.isMostVisited) return 1;
        return a.id.localeCompare(b.id);
      });
  }, [searchQuery, selectedCategory, onlineOnly, sortBy]);

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Page Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Services</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            City Services Directory
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Access all 84 official City of Meridian services online. Pay bills, report issues, request permits, and download forms.
          </p>

          {/* Search & Filter Bar */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="relative md:col-span-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
              <input
                type="text"
                placeholder="Search services (e.g. pothole, property tax, dog licence)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3 bg-surface border border-border rounded-xl text-ink text-sm placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all shadow-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-muted hover:text-ink bg-surface-elevated px-2 py-1 rounded-md border border-border"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="md:col-span-3 flex items-center">
              <label className="flex items-center gap-3 px-4 py-3 bg-surface border border-border rounded-xl cursor-pointer text-sm font-semibold text-ink w-full hover:border-accent/40 hover:bg-surface-elevated transition-all select-none shadow-xs">
                <input
                  type="checkbox"
                  checked={onlineOnly}
                  onChange={(e) => setOnlineOnly(e.target.checked)}
                  className="rounded border-border text-accent focus:ring-accent w-4 h-4 cursor-pointer accent-accent"
                />
                <span className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Online available only
                </span>
              </label>
            </div>

            <div className="relative md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "popular" | "alpha")}
                className="w-full pl-4 pr-10 py-3 bg-surface border border-border rounded-xl text-ink text-sm font-semibold cursor-pointer appearance-none focus:outline-none focus:ring-2 focus:ring-accent shadow-xs [&>option]:bg-card [&>option]:text-ink [&>option]:py-2"
              >
                <option value="popular" className="bg-surface text-ink py-2">Sort by: Recommended</option>
                <option value="alpha" className="bg-surface text-ink py-2">Sort by: Alphabetical (A–Z)</option>
              </select>
              <ChevronRight className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted pointer-events-none rotate-90" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Category Tabs / Pills */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 scrollbar-none border-b border-border/80 mb-8">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
                  isSelected
                    ? "bg-accent text-accent-foreground shadow-md shadow-accent/20 border border-accent scale-[1.02]"
                    : "bg-surface border border-border text-ink-muted hover:text-ink hover:border-accent/40 hover:bg-surface-elevated"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-ink-muted">
            Showing <span className="font-semibold text-ink">{filteredServices.length}</span> of {services.length} services
          </div>
          {searchQuery && (
            <div className="text-sm text-ink-muted">
              Matching "<span className="text-ink font-medium">{searchQuery}</span>"
            </div>
          )}
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <Link
                key={service.id}
                to="/services/$slug"
                params={{ slug: service.slug }}
                className="group relative flex flex-col justify-between p-6 bg-surface border border-border rounded-xl hover:border-accent/50 hover:shadow-lg transition-all duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span className="text-3xl">{service.icon || "🏛️"}</span>
                    <div className="flex items-center gap-1.5">
                      {service.isOnline && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 shadow-xs">
                          <CheckCircle2 className="w-3 h-3 text-emerald-500" /> Online
                        </span>
                      )}
                      {service.isMostVisited && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 shadow-xs">
                          Popular
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-ink group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-ink-muted line-clamp-3 mb-4 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/50 flex items-center justify-between text-xs text-ink-muted">
                  <div className="flex items-center gap-3">
                    {service.estimatedTime && (
                      <span className="flex items-center gap-1 font-medium text-ink-muted">
                        <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" /> {service.estimatedTime}
                      </span>
                    )}
                    {service.cost && (
                      <span className="flex items-center gap-1 font-medium text-ink-muted">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-500" /> {service.cost}
                      </span>
                    )}
                  </div>
                  <span className="font-bold text-blue-600 dark:text-sky-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-surface border border-border rounded-xl">
            <Layers className="w-12 h-12 text-ink-muted mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-bold text-ink mb-2">No matching services found</h3>
            <p className="text-sm text-ink-muted max-w-md mx-auto mb-6">
              Try adjusting your search keywords, clearing filters, or browsing by category.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setOnlineOnly(false);
              }}
              className="px-4 py-2 bg-accent text-accent-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
