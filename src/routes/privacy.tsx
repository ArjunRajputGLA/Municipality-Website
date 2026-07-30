import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Lock, FileText, CheckCircle2, Eye, Server, Database } from "lucide-react";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Notice & Data Protection — City of Meridian" },
      { name: "description", content: "Official municipal privacy policy explaining data collection, retention schedules, resident rights, and security encryption standards." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Privacy Policy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Privacy Notice & Municipal Data Protection
          </h1>
          <p className="text-lg text-ink-muted leading-relaxed">
            The City of Meridian protects your personal information in accordance with local, state, and federal privacy regulations. We strictly limit data collection to what is necessary for public service delivery.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-10">
        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface p-6 rounded-xl border border-border space-y-2">
            <ShieldCheck className="w-8 h-8 text-emerald-500 mb-2" />
            <h3 className="font-bold text-ink text-base">No Commercial Data Sale</h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              We never sell, rent, or trade resident personal data, email addresses, or payment histories to commercial marketers.
            </p>
          </div>
          <div className="bg-surface p-6 rounded-xl border border-border space-y-2">
            <Lock className="w-8 h-8 text-accent mb-2" />
            <h3 className="font-bold text-ink text-base">TLS 1.3 Encryption</h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              All web traffic and payment submissions are encrypted with 256-bit SSL/TLS 1.3 protocol and PCI-DSS Level 1 compliance.
            </p>
          </div>
          <div className="bg-surface p-6 rounded-xl border border-border space-y-2">
            <Database className="w-8 h-8 text-amber-500 mb-2" />
            <h3 className="font-bold text-ink text-base">Minimised Data Retention</h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              Personal information is retained strictly per the statutory Municipal Records Retention Schedule and securely scrubbed.
            </p>
          </div>
        </div>

        {/* Detailed Notice Sections */}
        <div className="bg-surface p-8 rounded-2xl border border-border space-y-8 text-sm text-ink leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-ink border-b border-border pb-3">1. Information We Collect</h2>
            <p className="text-ink-muted">
              Depending on how you interact with <strong>meridian.gov</strong>, we may collect the following categories of information:
            </p>
            <ul className="list-disc pl-5 text-ink-muted space-y-1.5">
              <li><strong>Contact Details:</strong> Name, email address, physical address, and telephone number when submitting 311 requests, booking community facilities, or contacting council.</li>
              <li><strong>Financial Information:</strong> Payment card details and bank account routing for property taxes and utility billing. Credit card numbers are processed directly by certified payment processors and are never stored on municipal servers.</li>
              <li><strong>Location Data:</strong> Geolocation coordinates or street addresses submitted in 311 service reports to pinpoint maintenance requests.</li>
              <li><strong>Technical Server Logs:</strong> IP address, browser type, operating system, and pages visited for security monitoring and system performance tuning.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-ink border-b border-border pb-3">2. Statutory Records Retention Schedule</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border uppercase font-bold text-ink-muted">
                    <th className="pb-2">Record Category</th>
                    <th className="pb-2">Examples</th>
                    <th className="pb-2">Retention Period</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="py-2.5 font-bold text-ink">Financial Transactions</td>
                    <td className="py-2.5 text-ink-muted">Tax receipts, water bill payments</td>
                    <td className="py-2.5 text-ink font-semibold">7 Years</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-ink">311 Service Requests</td>
                    <td className="py-2.5 text-ink-muted">Pothole reports, streetlight logs</td>
                    <td className="py-2.5 text-ink font-semibold">3 Years</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-ink">Public Notice Submissions</td>
                    <td className="py-2.5 text-ink-muted">Planning representations, petitions</td>
                    <td className="py-2.5 text-ink font-semibold">Permanent Civic Archive</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-ink">Web Server Audit Logs</td>
                    <td className="py-2.5 text-ink-muted">Access IP logs, error traces</td>
                    <td className="py-2.5 text-ink font-semibold">90 Days</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-ink border-b border-border pb-3">3. Your Freedom of Information & Access Rights</h2>
            <p className="text-ink-muted">
              Under the Municipal Freedom of Information and Protection of Privacy Act, Meridian residents have the right to request access to their personal records held by the city, or request correction of inaccuracies.
            </p>
            <p className="text-ink-muted">
              To submit a formal Freedom of Information (FOI) request, contact the City Clerk's Privacy Office at <a href="mailto:privacy@meridian.gov" className="text-accent hover:underline font-semibold">privacy@meridian.gov</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
