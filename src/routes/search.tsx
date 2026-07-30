import { useState, useMemo } from "react";
import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { search, GroupedResults, popularSearches } from "@/lib/search";
import { Search as SearchIcon, ArrowRight, FileText, CheckCircle2, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => {
    return {
      q: (search.q as string) || "",
    };
  },
  head: () => ({
    meta: [
      { title: "Search — City of Meridian" },
      { name: "description", content: "Search across all 84 services, municipal departments, news announcements, and council meetings." },
    ],
  }),
  component: SearchResultsPage,
});

function SearchResultsPage() {
  const { q: initialQ } = useSearch({ from: "/search" });
  const [query, setQuery] = useState(initialQ || "");

  const searchResults: GroupedResults = useMemo(() => {
    return search(query);
  }, [query]);

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Search Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-ink mb-4">Search Meridian Services & Records</h1>

          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-ink-muted" />
            <input
              type="text"
              autoFocus
              placeholder="Search services, payments, news, tenders, or council records..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-surface border-2 border-border rounded-xl text-ink font-medium text-lg placeholder:text-ink-muted focus:outline-none focus:border-accent shadow-sm"
            />
          </div>

          {/* Popular searches suggestions */}
          <div className="flex items-center gap-2 mt-4 flex-wrap text-xs text-ink-muted">
            <span className="font-semibold text-ink">Popular:</span>
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 bg-surface border border-border rounded-full hover:border-accent text-ink hover:text-accent"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {searchResults.total > 0 ? (
          <div className="space-y-8">
            <div className="text-sm text-ink-muted">
              Found <span className="font-bold text-ink">{searchResults.total}</span> results for "<span className="text-ink font-medium">{query}</span>"
            </div>

            {searchResults.groups.map((group) => (
              <div key={group.type} className="space-y-3">
                <h2 className="text-sm font-bold uppercase tracking-wider text-accent border-b border-border pb-2 flex items-center justify-between">
                  <span>{group.type}</span>
                  <span className="text-xs font-normal text-ink-muted">{group.results.length} matches</span>
                </h2>

                <div className="space-y-3">
                  {group.results.map((r, idx) => (
                    <Link
                      key={idx}
                      to={r.to as any}
                      className="block bg-surface border border-border rounded-xl p-5 hover:border-accent hover:shadow-md transition-all group"
                    >
                      <h3 className="text-lg font-bold text-ink group-hover:text-accent transition-colors mb-1">
                        {r.title}
                      </h3>
                      <p className="text-sm text-ink-muted line-clamp-2 leading-relaxed">{r.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : query.trim().length >= 2 ? (
          <div className="text-center py-16 bg-surface border border-border rounded-xl">
            <SearchIcon className="w-12 h-12 text-ink-muted mx-auto mb-3 opacity-40" />
            <h3 className="text-lg font-bold text-ink mb-1">No results matching "{query}"</h3>
            <p className="text-sm text-ink-muted max-w-md mx-auto">
              Check spelling or try searching for keywords like "pothole", "tax", "water", "parks", or "buses".
            </p>
          </div>
        ) : (
          <div className="text-center py-16 text-ink-muted">
            Start typing above to search across 84 services, 24 departments, 30 news articles, and city records.
          </div>
        )}
      </div>
    </div>
  );
}
