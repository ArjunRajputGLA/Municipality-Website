import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { getDepartment } from "@/data/departments";
import { services } from "@/data/services";
import { ArrowLeft, Phone, Mail, MapPin, Building2, User, FileText, CheckCircle2, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/departments/$slug")({
  head: ({ params }) => {
    const dept = getDepartment(params.slug);
    return {
      meta: [
        { title: dept ? `${dept.name} — City of Meridian` : "Department Detail — City of Meridian" },
        { name: "description", content: dept?.mission || "City of Meridian department detail page." },
      ],
    };
  },
  component: DepartmentDetailPage,
});

function DepartmentDetailPage() {
  const { slug } = useParams({ from: "/departments/$slug" });
  const dept = getDepartment(slug);

  if (!dept) {
    return (
      <div className="min-h-screen bg-background py-16 px-4 text-center">
        <h1 className="text-2xl font-bold text-ink mb-4">Department Not Found</h1>
        <Link to="/departments" className="text-accent font-bold underline">Return to Departments Directory</Link>
      </div>
    );
  }

  const deptServices = services.filter((s) => s.department === dept.slug);

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Link to="/departments" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline mb-4">
            <ArrowLeft className="w-4 h-4" /> All Departments
          </Link>
          <div className="flex items-start gap-4">
            <span className="text-4xl p-3 bg-surface border border-border rounded-xl shadow-sm shrink-0">
              {dept.icon}
            </span>
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-ink mb-2">{dept.name}</h1>
              <p className="text-lg text-ink-muted leading-relaxed max-w-3xl">{dept.mission}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            {/* Services Managed by Department */}
            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-ink mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-accent" /> Services Managed ({deptServices.length})
              </h2>

              {deptServices.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {deptServices.map((s) => (
                    <Link
                      key={s.id}
                      to="/services/$slug"
                      params={{ slug: s.slug }}
                      className="p-4 bg-surface-elevated border border-border rounded-xl hover:border-accent hover:shadow-md transition-all group"
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <span className="text-xl">{s.icon}</span>
                        <h3 className="font-bold text-ink text-sm group-hover:text-accent transition-colors">{s.title}</h3>
                      </div>
                      <p className="text-xs text-ink-muted line-clamp-2">{s.shortDescription}</p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-ink-muted">This department manages general administrative and inter-agency operations.</p>
              )}
            </section>
          </div>

          {/* Department Contact Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-surface border border-border rounded-xl p-6 space-y-4 shadow-sm">
              <h3 className="font-bold text-ink text-lg border-b border-border pb-3">Department Leadership</h3>
              <div className="space-y-3 text-sm text-ink">
                <div>
                  <span className="block text-xs font-semibold text-ink-muted uppercase">Director</span>
                  <span className="font-bold text-base">{dept.director}</span>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-ink-muted uppercase">Phone</span>
                  <a href={`tel:${dept.phone}`} className="text-accent hover:underline">{dept.phone}</a>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-ink-muted uppercase">Email</span>
                  <a href={`mailto:${dept.email}`} className="text-accent hover:underline">{dept.email}</a>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-ink-muted uppercase">Headquarters</span>
                  <span className="text-ink-muted text-xs">{dept.address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
