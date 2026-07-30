import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { getService, services } from "@/data/services";
import { getDepartment } from "@/data/departments";
import {
  Clock,
  DollarSign,
  CheckCircle2,
  FileText,
  HelpCircle,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  ArrowLeft,
  ChevronRight,
  Building2,
  AlertCircle,
} from "lucide-react";

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const service = getService(params.slug);
    return {
      meta: [
        { title: service ? `${service.title} — City of Meridian` : "Service Detail — City of Meridian" },
        { name: "description", content: service?.shortDescription || "City of Meridian service detail page." },
      ],
    };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { slug } = useParams({ from: "/services/$slug" });
  const service = getService(slug);

  if (!service) {
    return (
      <div className="min-h-screen bg-background py-16 px-4">
        <div className="max-w-xl mx-auto text-center bg-surface p-8 rounded-xl border border-border">
          <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-ink mb-2">Service Not Found</h1>
          <p className="text-ink-muted mb-6">
            We couldn't find a service with the identifier "{slug}". It may have been renamed or moved.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-accent-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" /> Browse All Services
          </Link>
        </div>
      </div>
    );
  }

  const dept = getDepartment(service.department);

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Breadcrumb & Header */}
      <div className="bg-surface-elevated border-b border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-4 flex-wrap">
            <Link to="/" className="hover:underline">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/services" className="hover:underline">Services</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-ink font-medium capitalize">{service.category}</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <span className="text-4xl p-3 bg-surface border border-border rounded-xl shadow-sm shrink-0">
                {service.icon}
              </span>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-ink mb-2">
                  {service.title}
                </h1>
                <p className="text-base text-ink-muted leading-relaxed">
                  {service.shortDescription}
                </p>
              </div>
            </div>

            {service.onlineUrl && (
              <a
                href={service.onlineUrl}
                target={service.onlineUrl.startsWith("http") ? "_blank" : "_self"}
                rel="noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-bold rounded-xl hover:opacity-95 shadow-md hover:shadow-lg transition-all"
              >
                Start Online Request <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Overview */}
            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-ink mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-accent" /> Service Overview
              </h2>
              <div className="prose dark:prose-invert max-w-none text-ink-muted leading-relaxed whitespace-pre-line">
                {service.longDescription || service.shortDescription}
              </div>
            </section>

            {/* How to Apply / Steps */}
            {service.steps && service.steps.length > 0 && (
              <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
                <h2 className="text-xl font-bold text-ink mb-6 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Step-by-Step Procedure
                </h2>
                <ol className="space-y-4 relative border-l-2 border-accent/30 ml-3 pl-6">
                  {service.steps.map((step, idx) => (
                    <li key={idx} className="relative">
                      <span className="absolute -left-[31px] top-0.5 flex items-center justify-center w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-bold">
                        {idx + 1}
                      </span>
                      <p className="text-ink font-semibold text-base mb-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Eligibility & Requirements */}
            {((service.eligibility && service.eligibility.length > 0) || (service.documents && service.documents.length > 0)) && (
              <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
                <h2 className="text-xl font-bold text-ink mb-4">Requirements & Eligibility</h2>
                {service.eligibility && service.eligibility.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-ink-muted uppercase tracking-wider mb-3">Who is eligible</h3>
                    <ul className="space-y-2">
                      {service.eligibility.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-ink text-sm">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {service.documents && service.documents.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-ink-muted uppercase tracking-wider mb-3">Required Documents</h3>
                    <ul className="space-y-2">
                      {service.documents.map((doc, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-ink text-sm bg-surface-elevated p-3 rounded-lg border border-border">
                          <FileText className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            {/* FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
                <h2 className="text-xl font-bold text-ink mb-6 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-accent" /> Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {service.faqs.map((faq, idx) => (
                    <div key={idx} className="border border-border rounded-lg p-4 bg-surface-elevated">
                      <h3 className="font-semibold text-ink text-base mb-2">{faq.question}</h3>
                      <p className="text-sm text-ink-muted leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar Info Panel */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick Details Box */}
            <div className="bg-surface border border-border rounded-xl p-6 space-y-4 shadow-sm">
              <h3 className="font-bold text-ink text-lg border-b border-border pb-3">Service Details</h3>

              <div className="space-y-3.5 text-sm">
                {service.turnaroundTime && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-semibold text-ink-muted uppercase">Turnaround Time</span>
                      <span className="text-ink font-medium">{service.turnaroundTime}</span>
                    </div>
                  </div>
                )}

                {service.fee && (
                  <div className="flex items-start gap-3">
                    <DollarSign className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-semibold text-ink-muted uppercase">Fee</span>
                      <span className="text-ink font-medium">{service.fee}</span>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-semibold text-ink-muted uppercase">Channel</span>
                    <span className="text-ink font-medium capitalize">{service.deliveryChannel || "Online / In-Person"}</span>
                  </div>
                </div>

                {dept && (
                  <div className="flex items-start gap-3 pt-3 border-t border-border">
                    <Building2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-semibold text-ink-muted uppercase">Managing Department</span>
                      <Link to="/departments" className="text-accent font-medium hover:underline">
                        {dept.name}
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Card */}
            {dept && (
              <div className="bg-surface border border-border rounded-xl p-6 space-y-3">
                <h3 className="font-bold text-ink text-base">Contact Department</h3>
                <div className="space-y-2.5 text-sm text-ink-muted">
                  {dept.phone && (
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-accent" />
                      <a href={`tel:${dept.phone}`} className="hover:text-ink">{dept.phone}</a>
                    </div>
                  )}
                  {dept.email && (
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-accent" />
                      <a href={`mailto:${dept.email}`} className="hover:text-ink">{dept.email}</a>
                    </div>
                  )}
                  {dept.address && (
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span>{dept.address}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
