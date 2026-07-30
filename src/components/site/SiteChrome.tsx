import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronRight,
  Search,
  X,
  Menu,
  Phone,
  Bookmark,
  Sun,
  Moon,
  Lock,
  AlertTriangle,
  Info,
  CreditCard,
  Megaphone,
  Rss,
  ShieldCheck,
  Building2,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { Seal, Wordmark, ArchMotif } from "./Seal";
import { CivicLink } from "./CivicLink";
import { navSections, topTasks } from "@/data/nav";
import { alerts } from "@/data/alerts";
import { search, popularSearches, highlight } from "@/lib/search";
import { useTheme, useTextSize } from "@/hooks/use-preferences";

const LANGUAGES = ["English", "Español", "简体中文", "العربية", "हिन्दी", "Français", "Tiếng Việt", "Kreyòl"];

/* ---------------------------------------------------------------- search */

export function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => search(query), [query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="bg-card p-4 md:p-6">
      <div className="flex items-center gap-3 border border-rule bg-background px-3">
        <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="search"
          aria-label="Search this website"
          placeholder="Search services, departments and news"
          className="h-12 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
        <button onClick={onClose} aria-label="Close search" className="p-2">
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-5" aria-live="polite">
        {query.trim().length < 2 ? (
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="eyebrow text-muted-foreground">Popular right now</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {popularSearches.map((p) => (
                  <button
                    key={p}
                    onClick={() => setQuery(p)}
                    className="min-h-11 border border-rule px-3 text-sm hover:border-navy"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow text-muted-foreground">Top tasks</p>
              <ul className="mt-3 space-y-1">
                {topTasks.slice(0, 4).map((t) => (
                  <li key={t.label}>
                    <CivicLink
                      to={t.to}
                      onClick={onClose}
                      className="flex min-h-11 items-center justify-between border-b border-rule text-sm hover:text-navy"
                    >
                      {t.label}
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </CivicLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : results.total === 0 ? (
          <div className="flex flex-col items-center py-8 text-center">
            <ArchMotif className="h-20 w-28 text-rule" />
            <p className="mt-4 text-base">No results for “{query}”.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try the{" "}
              <CivicLink to="/a-z" onClick={onClose} className="link-underline text-navy">
                A–Z index
              </CivicLink>{" "}
              or call 311.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {results.groups.map((g) => (
              <div key={g.type}>
                <p className="eyebrow text-muted-foreground">
                  {g.type} ({g.results.length})
                </p>
                <ul className="mt-2">
                  {g.results.map((r) => (
                    <li key={r.to + r.title}>
                      <CivicLink
                        to={r.to}
                        onClick={onClose}
                        className="block border-b border-rule py-3 hover:bg-muted"
                      >
                        <span className="text-base">
                          {highlight(r.title, query).map((part, i) =>
                            part.match ? <strong key={i}>{part.text}</strong> : <span key={i}>{part.text}</span>,
                          )}
                        </span>
                        <span className="block text-sm text-muted-foreground">{r.description}</span>
                      </CivicLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- top bars */

function UtilityBar() {
  const { theme, toggle } = useTheme();
  const { step, set } = useTextSize();

  return (
    <div data-surface="ink" className="no-print hidden text-[13px] lg:block">
      <div className="shell flex h-9 items-center justify-between">
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2">
            <span className="sr-only">Choose a language</span>
            <select
              onChange={(e) => (document.documentElement.lang = e.target.value === "English" ? "en" : "en")}
              className="h-9 bg-transparent text-[13px] outline-none"
            >
              {LANGUAGES.map((l) => (
                <option key={l} className="text-ink">
                  {l}
                </option>
              ))}
            </select>
          </label>
          <CivicLink to="/accessibility" className="link-underline">
            Sign language guide
          </CivicLink>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <span className="sr-only">Text size</span>
            {[0, 1, 2].map((s) => (
              <button
                key={s}
                onClick={() => set(s)}
                aria-pressed={step === s}
                aria-label={`Text size ${s + 1} of 3`}
                className={`px-1 ${step === s ? "underline underline-offset-2" : ""}`}
                style={{ fontSize: 11 + s * 2 }}
              >
                A
              </button>
            ))}
          </span>
          <button onClick={toggle} className="flex items-center gap-1.5" aria-label="Switch colour theme">
            {theme === "dark" ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <CivicLink to="/my" className="flex items-center gap-1.5">
            <Bookmark className="size-4" aria-hidden="true" />
            Saved pages (0)
          </CivicLink>
          <CivicLink to="/my" className="link-underline">
            Sign in
          </CivicLink>
        </div>
      </div>
    </div>
  );
}

function EmergencyRibbon() {
  const [dismissed, setDismissed] = useState(false);
  const alert = alerts.find((a) => a.severity === "advisory")!;
  if (dismissed) return null;

  return (
    <div className="no-print border-b border-rule bg-amber/12">
      <div className="shell flex items-start gap-3 py-2.5">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber" aria-hidden="true" />
        <p className="flex-1 text-sm">
          <span className="eyebrow mr-2 text-amber">Advisory</span>
          {alert.title}{" "}
          <CivicLink to={alert.link} className="link-underline text-navy">
            Read the full alert
          </CivicLink>
        </p>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss this alert"
          className="p-1 text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function OfficialNotice() {
  const [open, setOpen] = useState(false);
  return (
    <div className="no-print border-b border-border bg-slate-900/90 dark:bg-slate-950 text-slate-100 py-2.5 transition-all">
      <div className="shell">
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="group flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-200 hover:text-white transition-colors"
          >
            <span className="flex items-center justify-center size-5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-400/30 group-hover:bg-sky-500 group-hover:text-white transition-colors">
              <Lock className="size-3.5" aria-hidden="true" />
            </span>
            <span className="font-semibold text-white tracking-wide">An official website of the City of Meridian</span>
            <span className="text-sky-400 dark:text-sky-300 font-bold underline underline-offset-4 ml-1 text-xs flex items-center gap-1 group-hover:text-sky-200">
              Here's how you know
              <ChevronDown className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
            </span>
          </button>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            <CheckCircle2 className="size-3.5" /> Official Government Portal
          </span>
        </div>

        {open && (
          <div className="mt-3 grid gap-4 py-4 px-5 bg-slate-800/95 rounded-xl border border-slate-700 text-xs text-slate-200 md:grid-cols-2 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-start gap-3.5 p-3.5 rounded-lg bg-slate-900/80 border border-slate-700">
              <div className="p-2 rounded-lg bg-sky-500/20 text-sky-300 border border-sky-400/30 shrink-0 mt-0.5">
                <Building2 className="size-5" />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-white text-sm">
                  Official websites use .gov
                </p>
                <p className="text-slate-300 leading-relaxed">
                  A <strong className="text-white">.gov</strong> web address (e.g. <code className="bg-slate-950 px-1.5 py-0.5 rounded text-sky-300 font-mono">meridian.gov</code>) means this site belongs to an official municipal government organization in the City of Meridian.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-3.5 rounded-lg bg-slate-900/80 border border-slate-700">
              <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shrink-0 mt-0.5">
                <ShieldCheck className="size-5" />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-white text-sm">
                  Secure .gov websites use HTTPS
                </p>
                <p className="text-slate-300 leading-relaxed">
                  A lock symbol (<strong className="text-white">🔒</strong>) or <strong className="text-white">https://</strong> means you've safely connected to the official website. Any personal information you share is encrypted.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- masthead */

function MegaMenu({ openIndex, setOpenIndex }: { openIndex: number | null; setOpenIndex: (i: number | null) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenIndex(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpenIndex]);

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-stretch gap-1">
        {navSections.map((section, i) => (
          <li key={section.label} className="shrink-0">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
              className={`flex h-14 items-center px-2.5 text-sm font-medium whitespace-nowrap hover:text-navy transition-colors ${
                openIndex === i ? "border-b-[3px] border-navy text-navy font-semibold" : "border-b-[3px] border-transparent"
              }`}
            >
              {section.label}
            </button>
          </li>
        ))}
      </ul>
      {openIndex !== null && (
        <div className="absolute inset-x-0 top-full z-40 border-y border-rule bg-card">
          <div className="shell grid gap-8 py-8 md:grid-cols-3 lg:grid-cols-5">
            {navSections[openIndex].columns.map((col) => (
              <div key={col.heading}>
                <CivicLink
                  to={col.to}
                  onClick={() => setOpenIndex(null)}
                  className="eyebrow block border-b border-rule pb-2 text-navy"
                >
                  {col.heading}
                </CivicLink>
                <ul className="mt-3 space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <CivicLink
                        to={l.to}
                        onClick={() => setOpenIndex(null)}
                        className="text-sm hover:text-navy hover:underline"
                      >
                        {l.label}
                      </CivicLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="lg:col-span-5">
              <CivicLink
                to={navSections[openIndex].to}
                onClick={() => setOpenIndex(null)}
                className="eyebrow inline-flex items-center gap-2 border-t border-rule pt-4 text-navy"
              >
                See all in {navSections[openIndex].label}
                <ChevronRight className="size-4" aria-hidden="true" />
              </CivicLink>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function MobileDrawer({ onClose }: { onClose: () => void }) {
  const [section, setSection] = useState<number | null>(null);
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-background lg:hidden">
      <div className="shell flex h-14 items-center justify-between border-b border-rule">
        <Wordmark compact />
        <button onClick={onClose} aria-label="Close menu" className="p-3">
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
      <div className="shell py-5">
        {section === null ? (
          <>
            <p className="eyebrow text-muted-foreground">Top tasks</p>
            <ul className="mt-2 mb-6">
              {topTasks.map((t) => (
                <li key={t.label}>
                  <CivicLink
                    to={t.to}
                    onClick={onClose}
                    className="flex min-h-11 items-center justify-between border-b border-rule"
                  >
                    {t.label}
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </CivicLink>
                </li>
              ))}
            </ul>
            <ul>
              {navSections.map((s, i) => (
                <li key={s.label}>
                  <button
                    onClick={() => setSection(i)}
                    className="flex min-h-14 w-full items-center justify-between border-b border-rule text-left text-lg"
                  >
                    {s.label}
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <button onClick={() => setSection(null)} className="eyebrow min-h-11 text-navy">
              ‹ Back to menu
            </button>
            <h2 className="mt-2 text-xl">{navSections[section].label}</h2>
            {navSections[section].columns.map((col) => (
              <div key={col.heading} className="mt-5">
                <p className="eyebrow text-muted-foreground">{col.heading}</p>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <CivicLink
                        to={l.to}
                        onClick={onClose}
                        className="flex min-h-11 items-center border-b border-rule"
                      >
                        {l.label}
                      </CivicLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

function Masthead() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-rule bg-card">
      <div className="shell relative flex h-14 items-center justify-between gap-4">
        <CivicLink to="/" className="flex items-center" aria-label="City of Meridian home">
          <Wordmark compact />
        </CivicLink>
        <MegaMenu openIndex={openIndex} setOpenIndex={setOpenIndex} />
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search this website"
            className="flex min-h-11 min-w-11 items-center justify-center gap-2 border border-rule px-3 text-sm hover:border-navy whitespace-nowrap shrink-0"
          >
            <Search className="size-4" aria-hidden="true" />
            <span className="hidden xl:inline text-muted-foreground whitespace-nowrap">Search ⌘K</span>
          </button>
          <a
            href="tel:311"
            className="hidden min-h-11 items-center gap-2 bg-navy px-4 text-sm font-semibold text-primary-foreground md:flex whitespace-nowrap shrink-0"
            style={{ background: "var(--navy)", color: "var(--paper)" }}
          >
            <Phone className="size-4" aria-hidden="true" />
            Call 311
          </a>
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="flex min-h-11 min-w-11 items-center justify-center border border-rule lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-ink/50 p-0 md:p-10" role="dialog" aria-modal="true" aria-label="Search">
          <div className="mx-auto max-w-3xl border border-rule">
            <SearchPanel onClose={() => setSearchOpen(false)} />
          </div>
        </div>
      )}
      {drawerOpen && <MobileDrawer onClose={() => setDrawerOpen(false)} />}
    </header>
  );
}

/* --------------------------------------------------------------- footer */

const FOOTER_COLUMNS = [
  {
    heading: "Popular services",
    links: [
      { label: "Waste collection day", to: "/services/waste-collection-schedule" },
      { label: "Pay property tax", to: "/pay" },
      { label: "Building permits", to: "/permits" },
      { label: "City jobs", to: "/services/apply-for-a-city-job" },
    ],
  },
  {
    heading: "City government",
    links: [
      { label: "Council and mayor", to: "/government/council" },
      { label: "Meetings and minutes", to: "/government/meetings" },
      { label: "Budget and open data", to: "/transparency" },
      { label: "Statutory notices", to: "/notices" },
    ],
  },
  {
    heading: "Report & pay",
    links: [
      { label: "Report a problem", to: "/report" },
      { label: "Check a request", to: "/report/status" },
      { label: "Pay a bill", to: "/pay" },
      { label: "Tenders", to: "/tenders" },
    ],
  },
  {
    heading: "About this site",
    links: [
      { label: "A–Z index", to: "/a-z" },
      { label: "Accessibility statement", to: "/accessibility" },
      { label: "Website feedback", to: "/feedback" },
      { label: "Search", to: "/search" },
    ],
  },
];

function Footer() {
  return (
    <footer data-surface="ink" className="no-print relative overflow-hidden">
      <ArchMotif
        variant="watermark"
        className="pointer-events-none absolute -right-10 -bottom-12 h-64 w-96 text-foreground/8"
      />
      <div className="shell relative py-14">
        <div className="grid gap-8 md:grid-cols-4">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="eyebrow border-b border-rule pb-2 text-muted-foreground">{col.heading}</p>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <CivicLink to={l.to} className="text-sm hover:underline">
                      {l.label}
                    </CivicLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-rule pt-8">
          <div className="flex items-center gap-3">
            <Seal className="h-10 w-10" />
            <div>
              <p className="font-display text-sm font-bold uppercase" style={{ letterSpacing: "0.14em" }}>
                City of Meridian
              </p>
              <p className="mono-figure text-[13px] text-muted-foreground">
                311 · City Hall, 400 Civic Plaza, Meridian
              </p>
            </div>
          </div>
          <CivicLink to="/news" className="eyebrow flex items-center gap-2 text-muted-foreground">
            <Rss className="size-4" aria-hidden="true" /> RSS
          </CivicLink>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-rule pt-6 text-[13px] text-muted-foreground">
          <CivicLink to="/accessibility" className="hover:underline">Accessibility statement</CivicLink>
          <CivicLink to="/privacy" className="hover:underline">Privacy notice</CivicLink>
          <CivicLink to="/cookies" className="hover:underline">Cookie settings</CivicLink>
          <CivicLink to="/terms" className="hover:underline">Terms</CivicLink>
          <CivicLink to="/feedback" className="hover:underline">Website feedback</CivicLink>
          <span>© 2026 City of Meridian</span>
        </div>
      </div>
    </footer>
  );
}

function MobileBottomBar() {
  const items = [
    { label: "Search", to: "/search", icon: Search },
    { label: "Report", to: "/report", icon: Megaphone },
    { label: "Pay", to: "/pay", icon: CreditCard },
    { label: "Menu", to: "/a-z", icon: Menu },
  ];
  return (
    <nav
      aria-label="Quick actions"
      data-surface="ink"
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-rule lg:hidden"
    >
      <ul className="flex h-14">
        {items.map((i) => (
          <li key={i.label} className="flex-1 border-r border-rule last:border-r-0">
            <CivicLink to={i.to} className="flex h-14 flex-col items-center justify-center gap-0.5 text-[13px]">
              <i.icon className="size-5" aria-hidden="true" />
              {i.label}
            </CivicLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ---------------------------------------------------------------- shell */

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:bg-card focus:p-3"
      >
        Skip to content
      </a>
      <UtilityBar />
      <EmergencyRibbon />
      <OfficialNotice />
      <Masthead />
      <main id="main" className="flex-1 pb-14 lg:pb-0">
        {children}
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}

export { Info };
