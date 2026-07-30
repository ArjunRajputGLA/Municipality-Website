import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { events, CityEvent } from "@/data/events";
import { Calendar, MapPin, Search, Tag, CheckCircle2, Clock, Info, X, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "City Events & Calendar — City of Meridian" },
      { name: "description", content: "Explore public hearings, town halls, night markets, workshops, and community events." },
    ],
  }),
  component: EventsPage,
});

function EventsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [freeOnly, setFreeOnly] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CityEvent | null>(null);

  const categories = useMemo(() => {
    const set = new Set(events.map((e) => e.category));
    return ["all", ...Array.from(set)];
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      if (category !== "all" && e.category !== category) return false;
      if (freeOnly && !e.isFree) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const matchTitle = e.title.toLowerCase().includes(q);
        const matchDesc = e.description.toLowerCase().includes(q);
        const matchVenue = e.venueName.toLowerCase().includes(q);
        if (!matchTitle && !matchDesc && !matchVenue) return false;
      }
      return true;
    });
  }, [query, category, freeOnly]);

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Events</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            City Events & Public Meetings
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Find council budget listening sessions, free health clinics, night markets, senior workshops, and community celebrations across Meridian.
          </p>

          {/* Search & Filter */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="relative md:col-span-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
              <input
                type="text"
                placeholder="Search events by keyword or venue..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-surface border border-border rounded-xl text-ink text-sm placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-accent transition-all shadow-xs"
              />
            </div>

            <div className="relative md:col-span-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full pl-4 pr-10 py-3 bg-surface border border-border rounded-xl text-ink text-sm font-semibold cursor-pointer appearance-none focus:outline-none focus:ring-2 focus:ring-accent shadow-xs capitalize [&>option]:bg-card [&>option]:text-ink [&>option]:py-2"
              >
                {categories.map((c) => (
                  <option key={c} value={c} className="bg-surface text-ink py-2 font-medium capitalize">
                    {c === "all" ? "All Categories" : c}
                  </option>
                ))}
              </select>
              <ChevronRight className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted pointer-events-none rotate-90" />
            </div>

            <div className="md:col-span-3 flex items-center">
              <label className="flex items-center gap-3 px-4 py-3 bg-surface border border-border rounded-xl cursor-pointer text-sm font-semibold text-ink w-full hover:border-accent/40 hover:bg-surface-elevated transition-all select-none shadow-xs">
                <input
                  type="checkbox"
                  checked={freeOnly}
                  onChange={(e) => setFreeOnly(e.target.checked)}
                  className="rounded border-border text-accent focus:ring-accent w-4 h-4 cursor-pointer accent-accent"
                />
                <span className="text-xs sm:text-sm font-semibold">Free events only</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Events List Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="text-sm text-ink-muted mb-6">
          Showing <span className="font-bold text-ink">{filteredEvents.length}</span> upcoming events
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((e) => {
            const startDate = new Date(e.start);
            return (
              <div
                key={e.id}
                onClick={() => setSelectedEvent(e)}
                className="group cursor-pointer bg-surface border border-border rounded-xl overflow-hidden hover:border-accent/50 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 bg-surface-elevated overflow-hidden">
                    <img
                      src={e.image}
                      alt={e.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-border text-center shadow-md">
                      <span className="block text-xs font-bold text-blue-600 dark:text-sky-400 uppercase">
                        {startDate.toLocaleDateString("en-US", { month: "short" })}
                      </span>
                      <span className="block text-lg font-extrabold text-ink leading-none">
                        {startDate.getDate()}
                      </span>
                    </div>
                    {e.isFree && (
                      <span className="absolute top-3 right-3 bg-emerald-600 text-white font-bold text-xs px-2.5 py-1 rounded-full shadow-md">
                        FREE
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <span className="inline-block text-xs font-bold text-blue-600 dark:text-sky-400 uppercase tracking-wider mb-2">
                      {e.category}
                    </span>
                    <h3 className="text-lg font-bold text-ink group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors mb-2 line-clamp-2">
                      {e.title}
                    </h3>
                    <p className="text-sm text-ink-muted line-clamp-2 mb-4 leading-relaxed">
                      {e.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-2 text-xs text-ink-muted border-t border-border/50 mt-auto">
                  <div className="flex items-center gap-2 pt-4">
                    <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0" />
                    <span>
                      {startDate.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-sky-400 shrink-0" />
                    <span className="truncate">{e.venueName}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 z-10 text-white bg-black/40 hover:bg-black/70 p-2 rounded-full backdrop-blur-md"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 bg-surface-elevated">
              <img src={selectedEvent.image} alt={selectedEvent.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full mb-2 inline-block">
                  {selectedEvent.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">{selectedEvent.title}</h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-base text-ink leading-relaxed">{selectedEvent.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-elevated p-4 rounded-xl border border-border text-sm">
                <div>
                  <span className="text-xs font-semibold text-ink-muted uppercase block mb-1">Date & Time</span>
                  <span className="text-ink font-semibold flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-accent" />
                    {new Date(selectedEvent.start).toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-xs font-semibold text-ink-muted uppercase block mb-1">Venue & Address</span>
                  <span className="text-ink font-semibold flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-accent" />
                    {selectedEvent.venueName}
                  </span>
                  <span className="text-xs text-ink-muted block ml-5">{selectedEvent.venueAddress}</span>
                </div>
              </div>

              {selectedEvent.accessibilityNotes && (
                <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl text-sm">
                  <span className="font-bold text-blue-600 dark:text-blue-400 block mb-1 flex items-center gap-1.5">
                    <Info className="w-4 h-4" /> Accessibility & Facilities
                  </span>
                  <p className="text-ink-muted text-xs leading-relaxed">{selectedEvent.accessibilityNotes}</p>
                </div>
              )}

              <div className="pt-4 border-t border-border flex justify-end">
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="px-6 py-2.5 bg-accent text-accent-foreground font-bold rounded-xl hover:opacity-90"
                >
                  Close Event Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
