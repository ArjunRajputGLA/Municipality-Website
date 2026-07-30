import { ChevronRight } from "lucide-react";
import { CivicLink } from "./CivicLink";
import { ArchMotif } from "./Seal";

export function PageStub({ title, description }: { title: string; description: string }) {
  return (
    <div data-surface="fog" className="py-12 md:py-20">
      <div className="shell">
        <nav aria-label="Breadcrumb" className="mono-figure text-[13px] text-muted-foreground">
          <CivicLink to="/" className="hover:underline">
            Home
          </CivicLink>{" "}
          / <span aria-current="page">{title}</span>
        </nav>
        <h1 className="mt-4 text-3xl">{title}</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">{description}</p>
        <div className="mt-10 flex flex-col items-start gap-6 border-t border-rule pt-8 md:flex-row md:items-center">
          <ArchMotif className="h-24 w-36 text-rule" />
          <div>
            <p className="eyebrow text-muted-foreground">What to do next</p>
            <ul className="mt-3 space-y-2">
              {[
                { label: "Browse all city services", to: "/services" },
                { label: "Report a problem to 311", to: "/report" },
                { label: "A–Z index", to: "/a-z" },
              ].map((l) => (
                <li key={l.to}>
                  <CivicLink to={l.to} className="flex min-h-11 items-center gap-2 text-navy hover:underline">
                    {l.label} <ChevronRight className="size-4" aria-hidden="true" />
                  </CivicLink>
                </li>
              ))}
            </ul>
            <p className="mono-figure mt-4 text-[13px] text-muted-foreground">
              Call 311 · Last updated 30 July 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
