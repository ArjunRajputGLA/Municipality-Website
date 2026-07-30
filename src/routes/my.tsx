import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, Clock, CreditCard, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/my")({
  head: () => ({ meta: [{ title: "My Meridian Account — City of Meridian" }] }),
  component: MyPage,
});

function MyPage() {
  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-ink mb-3">My Meridian Resident Portal</h1>
          <p className="text-ink-muted">Access saved services, payment receipts, and tracked 311 requests.</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/pay" className="p-6 bg-surface border border-border rounded-xl hover:border-accent hover:shadow-md transition-all">
          <CreditCard className="w-8 h-8 text-accent mb-3" />
          <h3 className="font-bold text-ink text-base mb-1">Pay Bills & Taxes</h3>
          <p className="text-xs text-ink-muted">Manage property taxes and utility invoices.</p>
        </Link>

        <Link to="/report/status" className="p-6 bg-surface border border-border rounded-xl hover:border-accent hover:shadow-md transition-all">
          <Clock className="w-8 h-8 text-emerald-500 mb-3" />
          <h3 className="font-bold text-ink text-base mb-1">Track 311 Requests</h3>
          <p className="text-xs text-ink-muted">Check live status of reported issues.</p>
        </Link>

        <Link to="/services" className="p-6 bg-surface border border-border rounded-xl hover:border-accent hover:shadow-md transition-all">
          <Bookmark className="w-8 h-8 text-amber-500 mb-3" />
          <h3 className="font-bold text-ink text-base mb-1">Browse All 84 Services</h3>
          <p className="text-xs text-ink-muted">Quick access to official forms and procedures.</p>
        </Link>
      </div>
    </div>
  );
}
