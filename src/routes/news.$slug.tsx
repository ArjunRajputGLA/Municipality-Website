import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { getNews } from "@/data/news";
import { ArrowLeft, Calendar, Building2, Tag, Phone, Share2 } from "lucide-react";

export const Route = createFileRoute("/news/$slug")({
  head: ({ params }) => {
    const item = getNews(params.slug);
    return {
      meta: [
        { title: item ? `${item.title} — Meridian News` : "News Article — City of Meridian" },
        { name: "description", content: item?.dek || "Official press release from the City of Meridian." },
      ],
    };
  },
  component: NewsDetailPage,
});

function NewsDetailPage() {
  const { slug } = useParams({ from: "/news/$slug" });
  const article = getNews(slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-background py-16 px-4 text-center">
        <h1 className="text-2xl font-bold text-ink mb-4">Article Not Found</h1>
        <Link to="/news" className="text-accent font-bold underline">Return to Newsroom</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header Banner */}
      <div className="bg-surface-elevated border-b border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link to="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline mb-4">
            <ArrowLeft className="w-4 h-4" /> Back to Newsroom
          </Link>
          <div className="flex items-center gap-3 text-xs text-ink-muted mb-3 flex-wrap">
            <span className="flex items-center gap-1 font-semibold text-accent">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(article.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </span>
            <span>•</span>
            <span className="capitalize">{article.department}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight mb-4 leading-tight">
            {article.title}
          </h1>
          <p className="text-xl text-ink-muted leading-relaxed font-medium">
            {article.dek}
          </p>
        </div>
      </div>

      {/* Main Story Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="rounded-2xl overflow-hidden mb-8 border border-border shadow-md">
          <img src={article.image} alt={article.title} className="w-full max-h-[450px] object-cover" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 bg-surface p-6 sm:p-8 rounded-xl border border-border space-y-6">
            <div className="prose dark:prose-invert max-w-none text-ink leading-relaxed whitespace-pre-line text-base">
              {article.body}
            </div>

            <div className="pt-6 border-t border-border flex items-center gap-2 flex-wrap">
              <Tag className="w-4 h-4 text-ink-muted" />
              {article.tags.map((t) => (
                <span key={t} className="px-3 py-1 bg-surface-elevated border border-border rounded-full text-xs font-semibold text-ink-muted">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            {article.mediaContact && (
              <div className="bg-surface border border-border rounded-xl p-6">
                <h3 className="text-sm font-bold text-ink uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-accent" /> Press & Media Contact
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">{article.mediaContact}</p>
              </div>
            )}

            <div className="bg-surface border border-border rounded-xl p-6">
              <h3 className="text-sm font-bold text-ink uppercase tracking-wider mb-3">Share Press Release</h3>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Link copied to clipboard!");
                }}
                className="w-full py-2.5 bg-surface-elevated border border-border text-ink font-semibold rounded-lg hover:bg-surface text-sm flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4" /> Copy Official Link
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
