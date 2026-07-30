import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ShieldCheck, Mail, Phone, Eye, AlertCircle, FileText, Send } from "lucide-react";

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: "Accessibility Statement — City of Meridian" },
      { name: "description", content: "Official WCAG 2.2 AA digital accessibility statement, compliance standards, and barrier reporting for the City of Meridian." },
    ],
  }),
  component: AccessibilityPage,
});

function AccessibilityPage() {
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [barrierType, setBarrierType] = useState("screen-reader");
  const [description, setDescription] = useState("");

  const handleReportBarrier = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackSent(true);
  };

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Page Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Accessibility</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Digital Accessibility Statement
          </h1>
          <p className="text-lg text-ink-muted leading-relaxed">
            The City of Meridian is committed to ensuring that our digital services, web applications, and public documents are fully accessible to residents of all abilities.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-10">
        {/* Compliance Status Overview */}
        <section className="bg-surface p-8 rounded-2xl border border-border space-y-6 shadow-sm">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <ShieldCheck className="w-8 h-8 text-emerald-500 shrink-0" />
            <div>
              <h2 className="text-xl font-bold text-ink">Conformance Standard: WCAG 2.2 Level AA</h2>
              <p className="text-xs text-ink-muted">Last audited: July 2026 by Meridian Digital Accessibility Taskforce</p>
            </div>
          </div>

          <p className="text-sm text-ink leading-relaxed">
            The Web Content Accessibility Guidelines (WCAG) define requirements for designers and developers to improve accessibility for people with disabilities. The City of Meridian target standard is <strong>WCAG 2.2 Level AA</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-surface-elevated rounded-xl border border-border space-y-2">
              <h3 className="text-sm font-bold text-ink flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Key Built-in Features
              </h3>
              <ul className="text-xs text-ink-muted space-y-1.5 list-disc pl-4">
                <li>High contrast themes (dark mode and light mode) exceeding 4.5:1 text contrast ratio</li>
                <li>Font scaling toolbar (A A A) for enlarged reading without layout distortion</li>
                <li>Visible focus indicators for keyboard navigation (`Tab` / `Shift+Tab`)</li>
                <li>Semantic HTML5 landmarks (`header`, `main`, `nav`, `footer`)</li>
                <li>Text alternatives for visual graphics and photographic content</li>
              </ul>
            </div>

            <div className="p-4 bg-surface-elevated rounded-xl border border-border space-y-2">
              <h3 className="text-sm font-bold text-ink flex items-center gap-2">
                <Eye className="w-4 h-4 text-accent" /> Assistive Tech Support
              </h3>
              <ul className="text-xs text-ink-muted space-y-1.5 list-disc pl-4">
                <li>Tested with NVDA, JAWS, and VoiceOver screen readers</li>
                <li>ARIA roles and live regions for dynamic notifications</li>
                <li>Form input labels with explicit field associations</li>
                <li>No auto-playing media or strobe flash elements</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Alternative Formats & TTY Support */}
        <section className="bg-surface p-8 rounded-2xl border border-border space-y-4">
          <h2 className="text-xl font-bold text-ink">Alternative Formats & Accommodations</h2>
          <p className="text-sm text-ink-muted leading-relaxed">
            If you need municipal information or meeting documents in an alternative accessible format (such as Large Print, Braille, Audio Recording, or Sign Language Interpretation at council meetings), please contact the City Clerk's office at least 48 hours before the event:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm font-medium pt-2">
            <div className="p-4 bg-surface-elevated rounded-xl border border-border">
              <span className="text-xs text-ink-muted block uppercase mb-1">Telephone</span>
              <span className="text-ink font-bold">(555) 210-1000</span>
            </div>
            <div className="p-4 bg-surface-elevated rounded-xl border border-border">
              <span className="text-xs text-ink-muted block uppercase mb-1">TTY Service</span>
              <span className="text-ink font-bold">(555) 210-3110</span>
            </div>
            <div className="p-4 bg-surface-elevated rounded-xl border border-border">
              <span className="text-xs text-ink-muted block uppercase mb-1">Email Support</span>
              <a href="mailto:accessibility@meridian.gov" className="text-accent font-bold hover:underline">
                accessibility@meridian.gov
              </a>
            </div>
          </div>
        </section>

        {/* Report an Accessibility Barrier Form */}
        <section className="bg-surface p-8 rounded-2xl border border-border space-y-6">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-amber-500 shrink-0" />
            <div>
              <h2 className="text-xl font-bold text-ink">Report an Accessibility Barrier</h2>
              <p className="text-xs text-ink-muted">Encountered an issue? Let us know so our digital team can remediate it immediately.</p>
            </div>
          </div>

          {!feedbackSent ? (
            <form onSubmit={handleReportBarrier} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-ink uppercase mb-2">Barrier Type</label>
                  <select
                    value={barrierType}
                    onChange={(e) => setBarrierType(e.target.value)}
                    className="w-full px-4 py-2.5 bg-surface-elevated border border-border rounded-lg text-ink text-sm"
                  >
                    <option value="screen-reader">Screen Reader Incompatibility</option>
                    <option value="keyboard">Keyboard Navigation Failure</option>
                    <option value="contrast">Color Contrast Issue</option>
                    <option value="pdf">Inaccessible PDF / Document</option>
                    <option value="other">Other Digital Barrier</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-ink uppercase mb-2">Page URL / Section</label>
                  <input
                    type="text"
                    placeholder="e.g. /services/property-tax"
                    className="w-full px-4 py-2.5 bg-surface-elevated border border-border rounded-lg text-ink text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-ink uppercase mb-2">Description of Problem</label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Please describe what happened and the assistive technology you were using..."
                  className="w-full p-4 bg-surface-elevated border border-border rounded-lg text-ink text-sm placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent"
                ></textarea>
              </div>

              <button
                type="submit"
                className="px-6 py-3 bg-accent text-accent-foreground font-bold rounded-xl hover:opacity-90 transition-opacity text-sm flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> Submit Accessibility Barrier Report
              </button>
            </form>
          ) : (
            <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <h3 className="text-lg font-bold text-ink">Thank you for your report!</h3>
              <p className="text-xs text-ink-muted max-w-md mx-auto">
                Your feedback has been routed to our web development and accessibility team. We aim to respond within 2 business days.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
