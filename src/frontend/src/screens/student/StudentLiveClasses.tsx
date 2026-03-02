import { SubjectBadge } from "@/components/layout/SubjectBadge";
import { useData } from "@/context/DataContext";
import type { LiveClass } from "@/data/mockData";
import { Calendar, Clock, ExternalLink, Radio, Video } from "lucide-react";

function formatDateTime(isoString: string): string {
  return new Date(isoString).toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(isoString: string): string {
  return new Date(isoString).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getStatus(lc: LiveClass): "live" | "upcoming" | "past" {
  if (lc.isLiveNow) return "live";
  const scheduled = new Date(lc.scheduledDate).getTime();
  const end = scheduled + lc.durationMinutes * 60 * 1000;
  const now = Date.now();
  if (now > end) return "past";
  return "upcoming";
}

function timeUntil(isoString: string): string {
  const diff = new Date(isoString).getTime() - Date.now();
  if (diff <= 0) return "Starting soon";
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  if (hours > 24) {
    const days = Math.floor(hours / 24);
    return `in ${days} day${days > 1 ? "s" : ""}`;
  }
  if (hours > 0) return `in ${hours}h ${minutes}m`;
  return `in ${minutes} min`;
}

export function StudentLiveClasses() {
  const { liveClasses } = useData();

  const liveNow = liveClasses.filter((lc) => lc.isLiveNow);
  const upcoming = liveClasses
    .filter((lc) => !lc.isLiveNow && getStatus(lc) === "upcoming")
    .sort(
      (a, b) =>
        new Date(a.scheduledDate).getTime() -
        new Date(b.scheduledDate).getTime(),
    );
  const past = liveClasses
    .filter((lc) => !lc.isLiveNow && getStatus(lc) === "past")
    .sort(
      (a, b) =>
        new Date(b.scheduledDate).getTime() -
        new Date(a.scheduledDate).getTime(),
    );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <h2 className="text-base font-bold font-display text-foreground flex items-center gap-2">
          <Video className="w-4 h-4 text-primary" />
          Live Classes
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Join live and upcoming online sessions
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Live Now Banner */}
        {liveNow.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-destructive" />
              </span>
              <h3 className="text-sm font-bold text-destructive">
                Happening Right Now
              </h3>
            </div>
            <div className="space-y-3">
              {liveNow.map((lc) => (
                <div
                  key={lc.id}
                  className="bg-gradient-to-br from-destructive/10 to-destructive/5 rounded-2xl border border-destructive/30 p-4"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <SubjectBadge subject={lc.subject} size="sm" />
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold animate-pulse">
                        <Radio className="w-2.5 h-2.5" />
                        LIVE
                      </span>
                    </div>
                  </div>

                  <h4 className="text-sm font-bold text-foreground mb-1">
                    {lc.title}
                  </h4>
                  {lc.description && (
                    <p className="text-xs text-muted-foreground mb-3">
                      {lc.description}
                    </p>
                  )}

                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {lc.durationMinutes} min session
                    </span>
                    <span className="text-foreground font-medium">
                      by {lc.createdBy.split(" ").slice(-1)[0]}
                    </span>
                  </div>

                  <a
                    href={lc.meetingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-destructive text-destructive-foreground text-sm font-bold hover:bg-destructive/90 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Join Now
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Classes */}
        {upcoming.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Upcoming Sessions
            </h3>
            <div className="space-y-3">
              {upcoming.map((lc) => (
                <UpcomingClassCard key={lc.id} liveClass={lc} />
              ))}
            </div>
          </div>
        )}

        {/* Past Classes */}
        {past.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-muted-foreground mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Past Sessions
            </h3>
            <div className="space-y-2 opacity-60">
              {past.map((lc) => (
                <div
                  key={lc.id}
                  className="bg-card rounded-xl border border-border p-3"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <SubjectBadge subject={lc.subject} size="sm" />
                  </div>
                  <p className="text-xs font-semibold text-foreground">
                    {lc.title}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-1">
                    {formatDateTime(lc.scheduledDate)} · {lc.durationMinutes}{" "}
                    min
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {liveClasses.length === 0 && (
          <div className="text-center py-16">
            <Video className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm font-medium">
              No live classes yet
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Check back later for upcoming sessions
            </p>
          </div>
        )}

        <div className="pb-4" />
      </div>
    </div>
  );
}

function UpcomingClassCard({ liveClass: lc }: { liveClass: LiveClass }) {
  const scheduledMs = new Date(lc.scheduledDate).getTime();
  const isToday =
    new Date(scheduledMs).toDateString() === new Date().toDateString();
  const isTomorrow =
    new Date(scheduledMs).toDateString() ===
    new Date(Date.now() + 86400000).toDateString();

  const dayLabel = isToday
    ? "Today"
    : isTomorrow
      ? "Tomorrow"
      : formatDate(lc.scheduledDate);

  return (
    <div className="bg-card rounded-xl border border-border p-4">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Video className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <SubjectBadge subject={lc.subject} size="sm" />
            <span className="text-[10px] text-primary font-semibold">
              {timeUntil(lc.scheduledDate)}
            </span>
          </div>
          <h4 className="text-sm font-semibold text-foreground mb-0.5">
            {lc.title}
          </h4>
          {lc.description && (
            <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
              {lc.description}
            </p>
          )}
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{dayLabel}</span>
            <span>{formatTime(lc.scheduledDate)}</span>
            <span>{lc.durationMinutes} min</span>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-border/50">
        <a
          href={lc.meetingLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Get Join Link
        </a>
      </div>
    </div>
  );
}
