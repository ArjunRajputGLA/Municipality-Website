import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, Send, CheckCircle2, MessageSquare, ThumbsUp } from "lucide-react";

export const Route = createFileRoute("/feedback")({
  head: () => ({
    meta: [
      { title: "Website Feedback — City of Meridian" },
      { name: "description", content: "Submit feedback on website usability, service clarity, accessibility, and digital tools." },
    ],
  }),
  component: FeedbackPage,
});

const CATEGORIES = ["Navigation & Search", "Service Information", "Online Payment Flow", "311 Issue Reporting", "Accessibility", "Design & Mobile"];

function FeedbackPage() {
  const [rating, setRating] = useState(5);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [comment, setComment] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-ink font-medium">Feedback</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Website & Service Feedback
          </h1>
          <p className="text-lg text-ink-muted leading-relaxed">
            Your feedback directly informs web redesigns and service improvements. Tell us about your experience on meridian.gov.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="bg-surface p-8 rounded-2xl border border-border space-y-6 shadow-sm">
            {/* Rating Stars */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-2">Overall Experience Rating</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 text-amber-400 hover:scale-110 transition-transform"
                  >
                    <Star className={`w-8 h-8 ${star <= rating ? "fill-amber-400" : "text-border"}`} />
                  </button>
                ))}
                <span className="ml-2 text-sm font-bold text-ink">{rating} of 5 Stars</span>
              </div>
            </div>

            {/* Category Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-2">Topic / Area</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      category === cat
                        ? "bg-accent text-accent-foreground shadow-sm"
                        : "bg-surface-elevated border border-border text-ink-muted hover:text-ink"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-2">Your Detailed Feedback</label>
              <textarea
                rows={5}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What worked well? What was confusing or missing?"
                className="w-full p-4 bg-surface-elevated border border-border rounded-xl text-ink text-sm placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent"
              ></textarea>
            </div>

            {/* Optional Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-2">Email Address (Optional for follow-up)</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-surface-elevated border border-border rounded-xl text-ink text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-accent text-accent-foreground font-bold rounded-xl hover:opacity-95 shadow-md flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Submit Website Feedback
            </button>
          </form>
        ) : (
          <div className="bg-surface p-10 rounded-2xl border border-border text-center space-y-4 shadow-md">
            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-ink">Thank You for Your Feedback!</h2>
            <p className="text-sm text-ink-muted max-w-md mx-auto">
              Your response has been submitted to the Meridian Technology Services team to help continuously improve our digital portal.
            </p>
            <button
              onClick={() => { setSubmitted(false); setComment(""); }}
              className="px-6 py-2.5 bg-surface-elevated border border-border text-ink font-semibold rounded-xl hover:bg-surface text-sm"
            >
              Submit Another Response
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
