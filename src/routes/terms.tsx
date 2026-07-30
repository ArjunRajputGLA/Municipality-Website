import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, ShieldCheck, Scale, AlertTriangle, Code2 } from "lucide-react";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions of Use — City of Meridian" },
      { name: "description", content: "Official terms governing use of the City of Meridian web portal, civic open data reuse, and API guidelines." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Terms of Use</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Municipal Portal Terms & Conditions
          </h1>
          <p className="text-lg text-ink-muted leading-relaxed">
            These terms govern your access to and use of <strong>meridian.gov</strong>, online payment portals, municipal APIs, and civic open datasets.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-8 bg-surface p-8 rounded-2xl border border-border text-sm text-ink leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink border-b border-border pb-3 flex items-center gap-2">
            <Scale className="w-5 h-5 text-accent" /> 1. Acceptance of Terms
          </h2>
          <p className="text-ink-muted">
            By accessing or using any digital service on this website, you agree to comply with these terms, all applicable municipal bylaws, and relevant state and federal laws.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink border-b border-border pb-3 flex items-center gap-2">
            <Code2 className="w-5 h-5 text-emerald-500" /> 2. Civic Open Data Reuse Rights
          </h2>
          <p className="text-ink-muted">
            All raw datasets published under <strong>/transparency</strong> and the Open Data Portal are licensed under the <strong>Creative Commons Attribution 4.0 International (CC BY 4.0)</strong> license. You are free to share, adapt, and build upon city datasets for commercial or non-commercial software applications, provided attribution to the <em>City of Meridian</em> is maintained.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink border-b border-border pb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" /> 3. Acceptable Use Policy
          </h2>
          <p className="text-ink-muted">When using online 311 reporting or permit applications, you agree NOT to:</p>
          <ul className="list-disc pl-5 text-ink-muted space-y-1.5">
            <li>Submit fraudulent emergency reports or intentionally false 311 maintenance requests.</li>
            <li>Attempt to probe, scan, or exploit security vulnerabilities of municipal servers.</li>
            <li>Execute automated scraping scripts that exceed 60 requests per minute without prior API key registration.</li>
            <li>Use the City Seal or municipal trademarks to impersonate city officials.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-ink border-b border-border pb-3">4. Limitation of Liability</h2>
          <p className="text-ink-muted">
            While the City of Meridian makes every effort to ensure real-time accuracy for road closures, water main alerts, and statutory notices, the website is provided "as is". The City is not liable for indirect damages arising from temporary server downtime or third-party network interruptions.
          </p>
        </section>
      </div>
    </div>
  );
}
