import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { meetings, CouncilMeeting } from "@/data/council";
import { Calendar, FileText, Video, MapPin, Search, CheckCircle2, Clock, X, Download } from "lucide-react";

export const Route = createFileRoute("/government/meetings")({
  head: () => ({
    meta: [
      { title: "Council Meetings, Agendas & Transcripts — City of Meridian" },
      { name: "description", content: "View upcoming council meeting agendas, past minutes, audio/video recordings, and public speaking guidelines." },
    ],
  }),
  component: MeetingsPage,
});

function MeetingsPage() {
  const [filterStatus, setFilterStatus] = useState<"all" | "upcoming" | "past">("all");
  const [selectedMeeting, setSelectedMeeting] = useState<CouncilMeeting | null>(null);

  const filteredMeetings = meetings.filter((m) => {
    if (filterStatus === "upcoming") return m.status === "upcoming";
    if (filterStatus === "past") return m.status === "past";
    return true;
  });

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-ink-muted mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link to="/government" className="hover:underline">Government</Link>
            <span>/</span>
            <span className="text-ink font-medium">Council Meetings</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-3">
            Council Meetings, Agendas & Transcripts
          </h1>
          <p className="text-lg text-ink-muted max-w-3xl mb-8">
            Access official documents, agendas, video streams, and minutes for all Meridian City Council and committee meetings.
          </p>

          {/* Filter buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus("all")}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                filterStatus === "all" ? "bg-accent text-accent-foreground" : "bg-surface border border-border text-ink-muted"
              }`}
            >
              All Meetings ({meetings.length})
            </button>
            <button
              onClick={() => setFilterStatus("upcoming")}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                filterStatus === "upcoming" ? "bg-accent text-accent-foreground" : "bg-surface border border-border text-ink-muted"
              }`}
            >
              Upcoming ({meetings.filter((m) => m.status === "upcoming").length})
            </button>
            <button
              onClick={() => setFilterStatus("past")}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                filterStatus === "past" ? "bg-accent text-accent-foreground" : "bg-surface border border-border text-ink-muted"
              }`}
            >
              Past Records ({meetings.filter((m) => m.status === "past").length})
            </button>
          </div>
        </div>
      </div>

      {/* Meetings List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-sm">
          <div className="divide-y divide-border">
            {filteredMeetings.map((m) => (
              <div
                key={m.id}
                className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-surface-elevated transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-accent uppercase">{m.date} @ {m.time}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      m.status === "upcoming"
                        ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                        : m.status === "past"
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                        : "bg-red-500/10 text-red-500 border border-red-500/20"
                    }`}>
                      {m.status.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-ink">{m.body}</h3>
                  <p className="text-xs text-ink-muted flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {m.location}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setSelectedMeeting(m)}
                    className="px-4 py-2 bg-surface border border-border text-ink font-semibold rounded-lg hover:bg-surface-elevated text-xs flex items-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5 text-accent" /> Agenda & Documents
                  </button>
                  {m.videoUrl && (
                    <button
                      onClick={() => alert(`Opening live video archive stream for ${m.body} (${m.date})...`)}
                      className="px-4 py-2 bg-accent/10 border border-accent/20 text-accent font-semibold rounded-lg hover:bg-accent/20 text-xs flex items-center gap-1.5"
                    >
                      <Video className="w-3.5 h-3.5" /> Watch Video Recording
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Meeting Modal */}
      {selectedMeeting && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setSelectedMeeting(null)}
              className="absolute top-4 right-4 text-ink-muted hover:text-ink p-1 rounded-full hover:bg-surface-elevated"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-bold text-ink mb-2">{selectedMeeting.body}</h3>
            <p className="text-sm text-ink-muted mb-6">
              {selectedMeeting.date} at {selectedMeeting.time} • {selectedMeeting.location}
            </p>

            <div className="space-y-4 text-sm">
              <div className="p-4 bg-surface-elevated rounded-xl border border-border space-y-3">
                <h4 className="text-xs font-bold text-ink-muted uppercase tracking-wider">Official Documents</h4>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => alert(`Downloading Agenda PDF for ${selectedMeeting.body}...`)}
                    className="p-3 bg-surface border border-border rounded-lg text-ink font-semibold text-xs hover:border-accent flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2"><FileText className="w-4 h-4 text-accent" /> Meeting Agenda (PDF)</span>
                    <Download className="w-4 h-4 text-ink-muted" />
                  </button>

                  {selectedMeeting.status === "past" && (
                    <button
                      onClick={() => alert(`Downloading Approved Minutes PDF for ${selectedMeeting.body}...`)}
                      className="p-3 bg-surface border border-border rounded-lg text-ink font-semibold text-xs hover:border-accent flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500" /> Official Minutes & Votes (PDF)</span>
                      <Download className="w-4 h-4 text-ink-muted" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
