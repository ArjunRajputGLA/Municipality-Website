import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { services } from "@/data/services";

export const Route = createFileRoute("/a-z")({
  head: () => ({
    meta: [
      { title: "A-Z Index of City Services — City of Meridian" },
      { name: "description", content: "Complete alphabetical index of all 84 official City of Meridian municipal services." },
    ],
  }),
  component: AZIndexPage,
});

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function AZIndexPage() {
  const [selectedLetter, setSelectedLetter] = useState<string>("A");

  const grouped = useMemo(() => {
    const map: Record<string, typeof services> = {};
    for (const letter of LETTERS) {
      map[letter] = services.filter((s) => s.title.toUpperCase().startsWith(letter));
    }
    return map;
  }, []);

  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:underline">Services</Link>
            <span>/</span>
            <span className="text-ink font-medium">A-Z Index</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            A–Z Index of City Services
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Complete alphabetical directory of all 84 official services offered by the City of Meridian.
          </p>

          {/* Letter Navigation Bar */}
          <div className="flex flex-wrap gap-1.5">
            {LETTERS.map((letter) => {
              const count = grouped[letter]?.length || 0;
              return (
                <button
                  key={letter}
                  onClick={() => setSelectedLetter(letter)}
                  disabled={count === 0}
                  className={`w-9 h-9 rounded-lg font-bold text-sm flex items-center justify-center transition-all ${
                    selectedLetter === letter
                      ? "bg-accent text-accent-foreground shadow-md"
                      : count > 0
                      ? "bg-surface border border-border text-ink hover:border-accent"
                      : "bg-surface-elevated text-ink-muted/40 cursor-not-allowed"
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <h2 className="text-2xl font-extrabold text-ink mb-6 border-b border-border pb-3">
          Services Starting with "{selectedLetter}" ({grouped[selectedLetter]?.length || 0})
        </h2>

        {grouped[selectedLetter]?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {grouped[selectedLetter].map((s) => (
              <Link
                key={s.id}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="p-4 bg-surface border border-border rounded-xl hover:border-accent hover:shadow-md transition-all flex items-center gap-3 group"
              >
                <span className="text-2xl shrink-0">{s.icon}</span>
                <div>
                  <h3 className="font-bold text-ink text-sm group-hover:text-accent transition-colors">{s.title}</h3>
                  <p className="text-xs text-ink-muted line-clamp-1">{s.shortDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-ink-muted bg-surface border border-border rounded-xl">
            No city services currently start with the letter "{selectedLetter}". Select another letter above.
          </div>
        )}
      </div>
    </div>
  );
}
