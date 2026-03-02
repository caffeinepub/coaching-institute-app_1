import { AnnouncementCard } from "@/components/layout/AnnouncementCard";
import type { StudentTab } from "@/components/layout/BottomNav";
import { NoteCard } from "@/components/layout/NoteCard";
import { SubjectBadge } from "@/components/layout/SubjectBadge";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import { Bell, BookOpen, ChevronRight, Clock } from "lucide-react";
import React, { useState, useEffect } from "react";

function formatTime(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, "0")} ${ampm}`;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface StudentDashboardProps {
  onNavigate: (tab: StudentTab) => void;
}

export function StudentDashboard({ onNavigate }: StudentDashboardProps) {
  const { currentUser } = useAuth();
  const { notes, announcements, timetable, getReadNotes } = useData();
  const [readNotes, setReadNotes] = useState<string[]>([]);

  useEffect(() => {
    if (currentUser) {
      setReadNotes(getReadNotes(currentUser.id));
    }
    const handleStorage = () => {
      if (currentUser) setReadNotes(getReadNotes(currentUser.id));
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [currentUser, getReadNotes]);

  const todayDay = DAYS_SHORT[new Date().getDay()];
  const todayClasses = timetable
    .filter((t) => t.day === todayDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const recentNotes = notes.slice(0, 3);
  const latestAnnouncements = [...announcements]
    .sort((a, b) => {
      const pOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };
      return (pOrder[a.priority] ?? 1) - (pOrder[b.priority] ?? 1);
    })
    .slice(0, 2);

  const firstName = currentUser?.name.split(" ")[0] ?? "Student";

  return (
    <div className="p-4 space-y-5">
      {/* Greeting hero */}
      <div className="bg-gradient-to-br from-primary to-[oklch(0.54_0.22_262)] rounded-2xl p-5 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-4 -right-4 w-28 h-28 rounded-full border-4 border-white" />
          <div className="absolute bottom-2 left-4 w-16 h-16 rounded-full border-2 border-white" />
        </div>
        <div className="relative z-10">
          <p className="text-white/80 text-sm">{getGreeting()},</p>
          <h1 className="text-xl font-bold font-display mt-0.5">
            {firstName}!
          </h1>
          <p className="text-white/70 text-xs mt-1">
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </p>

          <div className="flex items-center gap-4 mt-3">
            <div className="bg-white/20 rounded-lg px-3 py-1.5 text-center">
              <p className="text-lg font-bold">{readNotes.length}</p>
              <p className="text-[10px] text-white/80">Notes Read</p>
            </div>
            <div className="bg-white/20 rounded-lg px-3 py-1.5 text-center">
              <p className="text-lg font-bold">{notes.length}</p>
              <p className="text-[10px] text-white/80">Total Notes</p>
            </div>
            <div className="bg-white/20 rounded-lg px-3 py-1.5 text-center">
              <p className="text-lg font-bold">{todayClasses.length}</p>
              <p className="text-[10px] text-white/80">Today's Classes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Classes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            Today's Classes
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("schedule")}
            className="text-xs text-primary font-medium flex items-center gap-0.5"
          >
            Full schedule <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {todayClasses.length > 0 ? (
          <div className="flex gap-3 overflow-x-auto pb-1 no-scrollbar">
            {todayClasses.map((cls) => (
              <div
                key={cls.id}
                className="flex-shrink-0 w-36 bg-card rounded-xl border border-border p-3 shadow-card"
              >
                <SubjectBadge subject={cls.subject} size="sm" />
                <p className="text-[11px] text-muted-foreground mt-2">
                  {formatTime(cls.startTime)}
                </p>
                <p className="text-xs font-medium text-foreground mt-0.5 truncate">
                  {cls.teacher.split(" ").slice(-1)[0]}
                </p>
                <p className="text-[10px] text-muted-foreground">{cls.room}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-border p-4 text-center">
            <p className="text-sm text-muted-foreground">
              No classes today. Enjoy your day! 🎉
            </p>
          </div>
        )}
      </div>

      {/* Recent Notes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary" />
            Recent Notes
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("notes")}
            className="text-xs text-primary font-medium flex items-center gap-0.5"
          >
            See all <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="space-y-2">
          {recentNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              isRead={readNotes.includes(note.id)}
              compact
            />
          ))}
        </div>
      </div>

      {/* Latest Announcements */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
            <Bell className="w-4 h-4 text-primary" />
            Latest Notices
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("announcements")}
            className="text-xs text-primary font-medium flex items-center gap-0.5"
          >
            See all <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="space-y-2">
          {latestAnnouncements.map((a) => (
            <AnnouncementCard key={a.id} announcement={a} />
          ))}
        </div>
      </div>

      <div className="pb-4" />
    </div>
  );
}
