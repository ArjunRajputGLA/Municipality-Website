import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { news, NewsItem } from "@/data/news";
import { Search, Calendar, Tag, ArrowRight, Newspaper } from "lucide-react";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "City News & Press Releases — City of Meridian" },
      { name: "description", content: "Latest official announcements, council decisions, public health updates, and city news." },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");

  const tags = useMemo(() => {
    const allTags = news.flatMap((n) => n.tags);
    return ["all", ...Array.from(new Set(allTags))];
  }, []);

  const filteredNews = useMemo(() => {
    return news.filter((n) => {
      if (selectedTag !== "all" && !n.tags.includes(selectedTag)) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return n.title.toLowerCase().includes(q) || n.dek.toLowerCase().includes(q) || n.body.toLowerCase().includes(q);
      }
      return true;
    });
  }, [query, selectedTag]);

  const featured = news.find((n) => n.featured) || news[0];

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Newsroom</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            City News & Announcements
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Official press releases, council announcements, traffic advisories, and community stories from the City of Meridian.
          </p>

          {/* Search & Tag Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
              <input
                type="text"
                placeholder="Search press releases and announcements..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-surface border border-border rounded-xl text-ink text-sm placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-accent transition-all shadow-xs"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
              {tags.map((t) => {
                const isSelected = selectedTag === t;
                return (
                  <button
                    key={t}
                    onClick={() => setSelectedTag(t)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap capitalize transition-all duration-200 ${
                      isSelected
                        ? "bg-accent text-accent-foreground shadow-md shadow-accent/20 border border-accent scale-[1.02]"
                        : "bg-surface border border-border text-ink-muted hover:text-ink hover:border-accent/40 hover:bg-surface-elevated"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        {/* Featured Story Hero (if no search active) */}
        {!query && selectedTag === "all" && featured && (
          <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12 group">
            <div className="lg:col-span-7 relative min-h-[300px] lg:min-h-[400px]">
              <img src={featured.image} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-sky-400 uppercase tracking-wider mb-3">
                  <span>FEATURED PRESS RELEASE</span>
                  <span>•</span>
                  <span>{new Date(featured.publishedAt).toLocaleDateString()}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors mb-4">
                  {featured.title}
                </h2>
                <p className="text-ink-muted leading-relaxed text-base mb-6">
                  {featured.dek}
                </p>
              </div>

              <Link
                to="/news/$slug"
                params={{ slug: featured.slug }}
                className="inline-flex items-center gap-2 text-blue-600 dark:text-sky-400 font-bold hover:underline"
              >
                Read Full Announcement <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {/* All News Grid */}
        <div>
          <h2 className="text-2xl font-bold text-ink mb-6">All News Articles ({filteredNews.length})</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((item) => (
              <Link
                key={item.id}
                to="/news/$slug"
                params={{ slug: item.slug }}
                className="group bg-surface border border-border rounded-xl overflow-hidden hover:border-blue-500/40 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 bg-surface-elevated overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-ink-muted mb-2">
                      <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400" />
                      <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
                      <span>•</span>
                      <span className="capitalize font-medium">{item.department}</span>
                    </div>
                    <h3 className="text-lg font-bold text-ink group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors mb-2 line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-muted line-clamp-3 leading-relaxed">
                      {item.dek}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-sky-400 border-t border-border/50 mt-auto pt-4">
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
