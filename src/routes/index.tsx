import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ChevronRight,
  Search,
  Trash2,
  Receipt,
  Hammer,
  Droplets,
  Dog,
  Briefcase,
  BookOpen,
  MapPin,
  Phone,
  Wrench,
  Users,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/site/Section";
import { CivicLink } from "@/components/site/CivicLink";
import { ArchMotif } from "@/components/site/Seal";
import { getStatusBoard } from "@/data/statusBoard";
import { services, totalServiceCount } from "@/data/services";
import { news } from "@/data/news";
import { events } from "@/data/events";
import { portals } from "@/data/portals";
import { budgetHeadline } from "@/data/budget";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "City of Meridian — official city services and information" },
      {
        name: "description",
        content:
          "Pay bills, report problems, find your waste collection day and contact your councillor. The official website of the City of Meridian.",
      },
      { property: "og:title", content: "City of Meridian — official city website" },
      {
        property: "og:description",
        content: "Pay bills, report problems and find city services in one place.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const TONE: Record<string, string> = {
  normal: "bg-green",
  advisory: "bg-amber",
  alert: "bg-red",
};

function StatusBoard() {
  const [offset, setOffset] = useState(0);
  const date = useMemo(() => {
    const d = new Date(2026, 6, 30);
    d.setDate(d.getDate() + offset);
    return d;
  }, [offset]);
  const cells = getStatusBoard(date);
  const label = date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <section data-surface="ink" className="py-10 md:py-14" aria-label="Today in Meridian">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-4">
          <h2 className="text-xl md:text-2xl">Today in Meridian</h2>
          <div className="mono-figure flex items-center gap-3 text-sm">
            <button onClick={() => setOffset(offset - 1)} aria-label="Previous day" className="min-h-11 px-2">
              ◀
            </button>
            <span>{label}</span>
            <button onClick={() => setOffset(offset + 1)} aria-label="Next day" className="min-h-11 px-2">
              ▶
            </button>
          </div>
        </div>
        <div
          role="status"
          aria-live="polite"
          className="flex snap-x snap-mandatory gap-0 overflow-x-auto md:grid md:grid-cols-3 md:overflow-visible lg:grid-cols-6"
        >
          {cells.map((c) => (
            <CivicLink
              key={c.id}
              to={c.href}
              className={`min-w-[78%] shrink-0 snap-start border-r border-rule px-4 py-5 last:border-r-0 hover:bg-card md:min-w-0 ${
                c.changedToday ? "border-l-2 border-l-amber" : ""
              }`}
            >
              <p className="eyebrow text-muted-foreground">{c.service}</p>
              <p className="mt-3 flex items-center gap-2 text-base">
                <span
                  className={`inline-block size-2 rounded-full ${TONE[c.tone]} ${c.changedToday ? "pip-changed" : ""}`}
                  aria-hidden="true"
                />
                {c.state}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{c.detail}</p>
              <p className="mono-figure mt-3 text-[13px] text-muted-foreground">updated {c.updated}</p>
            </CivicLink>
          ))}
        </div>
      </div>
    </section>
  );
}

const POPULAR = [
  { icon: Trash2, service: services[0] },
  { icon: Receipt, service: services[1] },
  { icon: Droplets, service: services[2] },
  { icon: Wrench, service: services[3] },
  { icon: Hammer, service: services[4] },
  { icon: Dog, service: services[7] },
  { icon: Briefcase, service: services[15] },
  { icon: BookOpen, service: services[20] },
];

function Home() {
  const [query, setQuery] = useState("");
  const featured = news[0];

  return (
    <>
      {/* A — hero */}
      <section className="relative" data-surface="ink">
        <img
          src="https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1920&q=70"
          alt="Meridian City Hall at dusk seen from Civic Plaza"
          className="photo-treatment absolute inset-0 size-full"
          loading="eager"
        />
        <div className="absolute inset-0 bg-[oklch(0.15_0.02_254.5)]/70" aria-hidden="true" />
        <div className="shell relative grid min-h-[45vh] items-center py-14">
          <div className="lg:w-2/3">
            <h1 className="text-3xl md:text-4xl">Hello, Meridian. What do you need today?</h1>
            <form
              className="mt-7"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <label htmlFor="hero-search" className="eyebrow block text-muted-foreground">
                Search city services
              </label>
              <div className="mt-2 flex h-16 items-center gap-3 border border-rule bg-card px-4">
                <Search className="size-5 text-muted-foreground" aria-hidden="true" />
                <input
                  id="hero-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try “bin day” or “property tax”"
                  className="h-full w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  className="mono-figure h-11 shrink-0 border border-rule px-4 text-sm uppercase hover:border-navy"
                >
                  Search
                </button>
              </div>
            </form>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {POPULAR.slice(0, 4).map((p) => (
                <CivicLink
                  key={p.service.slug}
                  to={`/services/${p.service.slug}`}
                  className="mono-figure flex min-h-11 items-center text-[13px] text-foreground/80 hover:text-foreground hover:underline"
                >
                  {p.service.title}
                </CivicLink>
              ))}
            </div>
          </div>
        </div>
        <p className="mono-figure absolute right-4 bottom-2 text-[13px] text-foreground/70">
          Photo: Civic Plaza, Ward 1
        </p>
      </section>

      {/* B — status board */}
      <StatusBoard />

      {/* C — popular services */}
      <Section surface="paper">
        <SectionHeader eyebrow="Most used" title="Popular services" />
        <ul className="grid grid-cols-1 gap-px bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR.map(({ icon: Icon, service }, i) => (
            <li key={service.slug} className="civic-card">
              <CivicLink to={`/services/${service.slug}`} className="block h-full p-5">
                <Icon className="size-6 text-navy" aria-hidden="true" />
                <p className="mt-4 font-display text-lg font-semibold">{service.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{service.shortDescription}</p>
                {i < 3 && <p className="mono-figure mt-3 text-[13px] text-navy">Most visited</p>}
              </CivicLink>
            </li>
          ))}
        </ul>
      </Section>

      {/* D — find a service */}
      <Section surface="fog">
        <SectionHeader
          eyebrow={`${totalServiceCount} services`}
          title="Find a service"
          action={
            <CivicLink to="/services" className="mono-figure flex min-h-11 items-center gap-2 text-sm text-navy">
              View all {totalServiceCount} services <ChevronRight className="size-4" aria-hidden="true" />
            </CivicLink>
          }
        />
        <ul className="grid gap-px bg-rule md:grid-cols-3">
          {services.slice(0, 9).map((s) => (
            <li key={s.slug} className="civic-card">
              <CivicLink to={`/services/${s.slug}`} className="flex h-full flex-col p-5">
                <p className="font-display text-base font-semibold">{s.title}</p>
                <p className="mt-1 flex-1 text-sm text-muted-foreground">{s.shortDescription}</p>
                <p className="mono-figure mt-3 text-[13px] text-muted-foreground">
                  {s.categories[0]} {s.isOnline ? "· Online" : ""}
                </p>
              </CivicLink>
            </li>
          ))}
        </ul>
      </Section>

      {/* E — 311 */}
      <Section surface="navy">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow text-muted-foreground">Meridian 311</p>
            <h2 className="mt-4 text-2xl md:text-3xl">Report a problem or request a service</h2>
            <p className="mt-4 max-w-prose">
              311 handles everything that is not an emergency: potholes, missed collections, broken
              streetlights, stray animals and noise. Call 311 any time, or use the online form and get a
              ticket number you can track.
            </p>
          </div>
          <ul className="border-t border-rule">
            {[
              { label: "Report a problem", to: "/report" },
              { label: "Check the status of a request", to: "/report/status" },
              { label: "Report a water emergency", to: "/services/report-a-water-emergency" },
              { label: "Report a power outage", to: "/services/report-a-power-outage" },
              { label: "Download the Meridian 311 app", to: "/departments/meridian-311" },
            ].map((l) => (
              <li key={l.label} className="border-b border-rule">
                <CivicLink to={l.to} className="civic-chev-parent flex min-h-14 items-center justify-between py-3">
                  <span className="text-base">{l.label}</span>
                  <ChevronRight className="civic-chev size-5" aria-hidden="true" />
                </CivicLink>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* G — news */}
      <Section surface="paper">
        <SectionHeader
          eyebrow="City news"
          title="Latest from the City"
          action={
            <CivicLink to="/news" className="mono-figure flex min-h-11 items-center gap-2 text-sm text-navy">
              View all news <ChevronRight className="size-4" aria-hidden="true" />
            </CivicLink>
          }
        />
        <div className="grid gap-8 lg:grid-cols-2">
          <article className="civic-card overflow-hidden">
            <CivicLink to={`/news/${featured.slug}`} className="block">
              <div className="scrim relative aspect-video overflow-hidden">
                <img src={featured.image} alt="" className="photo-treatment civic-photo size-full" loading="lazy" />
              </div>
              <div className="p-5">
                <p className="mono-figure text-[13px] text-muted-foreground">8 hours ago</p>
                <h3 className="mt-2 text-xl">{featured.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{featured.dek}</p>
              </div>
            </CivicLink>
          </article>
          <ul className="grid gap-px self-start bg-rule sm:grid-cols-2">
            {news.slice(1, 5).map((n) => (
              <li key={n.slug} className="civic-card">
                <CivicLink to={`/news/${n.slug}`} className="block h-full p-4">
                  <p className="mono-figure text-[13px] text-muted-foreground">
                    {new Date(n.publishedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}
                  </p>
                  <p className="mt-2 font-display text-base font-semibold">{n.title}</p>
                </CivicLink>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* I — events */}
      <Section surface="fog">
        <SectionHeader
          eyebrow="What's on"
          title="Next events"
          action={
            <CivicLink to="/events" className="mono-figure flex min-h-11 items-center gap-2 text-sm text-navy">
              View all events <ChevronRight className="size-4" aria-hidden="true" />
            </CivicLink>
          }
        />
        <ul className="border-t border-rule">
          {events.slice(0, 3).map((e) => {
            const d = new Date(e.start);
            return (
              <li key={e.id} className="border-b border-rule">
                <CivicLink to="/events" className="flex items-center gap-5 py-5 hover:text-navy">
                  <span className="mono-figure w-16 shrink-0 border border-rule py-2 text-center">
                    <span className="block text-[13px] uppercase text-muted-foreground">
                      {d.toLocaleDateString("en-GB", { month: "short" })}
                    </span>
                    <span className="block text-lg">{d.getDate()}</span>
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-base font-semibold">{e.title}</span>
                    <span className="block text-sm text-muted-foreground">
                      {d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })} · {e.venueName},{" "}
                      {e.venueAddress}
                    </span>
                  </span>
                  <span className="mono-figure hidden text-[13px] text-muted-foreground sm:block">{e.category}</span>
                </CivicLink>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* K — city portals */}
      <Section surface="paper">
        <SectionHeader eyebrow="City portals" title="Explore Meridian by topic" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portals.map((p) => (
            <li key={p.id} className="civic-card">
              <div className="scrim relative overflow-hidden" style={{ aspectRatio: "13 / 5" }}>
                <img src={p.image} alt="" className="photo-treatment civic-photo size-full" loading="lazy" />
              </div>
              <div className="p-4">
                <h3 className="text-lg">{p.title}</h3>
                <ul className="mt-2 space-y-1">
                  {p.links.map((l) => (
                    <li key={l.label}>
                      <CivicLink to={l.to} className="text-sm hover:text-navy hover:underline">
                        {l.label}
                      </CivicLink>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <div data-surface="paper" className="flex justify-center pb-6">
        <ArchMotif variant="divider" className="h-6 w-32 text-rule" />
      </div>

      {/* L — budget */}
      <Section surface="ink">
        <SectionHeader eyebrow={budgetHeadline.fiscalYear} title="Budget at a glance" />
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { label: "Total budget", value: budgetHeadline.totalBudget },
            { label: "Per resident", value: budgetHeadline.perResident },
            { label: "Capital projects", value: budgetHeadline.capitalProjects },
          ].map((k) => (
            <div key={k.label} className="border-t border-rule pt-4">
              <p className="eyebrow text-muted-foreground">{k.label}</p>
              <p className="mono-figure mt-2 text-3xl">{k.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-6">
          <CivicLink to="/transparency" className="link-underline">
            Read the full budget
          </CivicLink>
          <CivicLink to="/transparency" className="link-underline">
            Open data portal
          </CivicLink>
          <CivicLink to="/tenders" className="link-underline">
            Current tenders
          </CivicLink>
        </div>
      </Section>

      {/* N — contact triptych */}
      <Section surface="fog">
        <SectionHeader eyebrow="Get in touch" title="Contact the City" />
        <ul className="grid gap-px bg-rule md:grid-cols-3">
          {[
            {
              icon: Phone,
              title: "Contact us",
              body: "Call 311, email 311@meridian.gov, or visit City Hall, 400 Civic Plaza, Mon–Fri 8am–5pm.",
              to: "/departments/meridian-311",
              cta: "See all contact details",
            },
            {
              icon: Wrench,
              title: "Report a fault",
              body: "Streetlights, potholes, graffiti, missed collections and blocked drains.",
              to: "/report",
              cta: "Report a problem",
            },
            {
              icon: Users,
              title: "Find your councillor",
              body: "Enter your address to see your ward, councillor and local projects.",
              to: "/government/find-my-ward",
              cta: "Look up my ward",
            },
          ].map((c) => (
            <li key={c.title} className="civic-card p-6">
              <c.icon className="size-6 text-navy" aria-hidden="true" />
              <h3 className="mt-4 text-lg">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
              <CivicLink to={c.to} className="mono-figure mt-4 flex min-h-11 items-center gap-2 text-sm text-navy">
                {c.cta} <ChevronRight className="civic-chev size-4" aria-hidden="true" />
              </CivicLink>
            </li>
          ))}
        </ul>
        <p className="mono-figure mt-8 flex items-center gap-2 text-[13px] text-muted-foreground">
          <MapPin className="size-4" aria-hidden="true" /> Last updated 30 July 2026 · Reviewed by Technology
          Services
        </p>
      </Section>
    </>
  );
}
