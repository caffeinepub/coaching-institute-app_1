import { AnnouncementCard } from "@/components/layout/AnnouncementCard";
import { StatCard } from "@/components/layout/StatCard";
import { SubjectBadge } from "@/components/layout/SubjectBadge";
import { useData } from "@/context/DataContext";
import {
  BookOpen,
  Calendar,
  ChevronRight,
  Megaphone,
  Plus,
  Users,
} from "lucide-react";
import React from "react";
import type { AdminTab } from "./AdminApp";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface AdminDashboardProps {
  onNavigate: (tab: AdminTab) => void;
}

const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const { notes, students, announcements, timetable } = useData();

  const todayDay = DAYS_SHORT[new Date().getDay()];
  const todayClasses = timetable.filter((t) => t.day === todayDay);
  const recentNotes = notes.slice(0, 5);
  const recentAnnouncements = announcements.slice(0, 3);

  return (
    <div className="p-4 space-y-5">
      {/* Greeting */}
      <div>
        <h2 className="text-lg font-bold font-display text-foreground">
          Dashboard
        </h2>
        <p className="text-xs text-muted-foreground">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="Total Students"
          value={students.length}
          icon={<Users className="w-4 h-4" />}
          color="blue"
        />
        <StatCard
          label="Total Notes"
          value={notes.length}
          icon={<BookOpen className="w-4 h-4" />}
          color="green"
        />
        <StatCard
          label="Announcements"
          value={announcements.length}
          icon={<Megaphone className="w-4 h-4" />}
          color="orange"
        />
        <StatCard
          label="Classes Today"
          value={todayClasses.length}
          icon={<Calendar className="w-4 h-4" />}
          color="purple"
        />
      </div>

      {/* Quick actions */}
      <div>
        <h3 className="text-sm font-bold text-foreground mb-3">
          Quick Actions
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {[
            {
              label: "Upload Note",
              tab: "notes" as AdminTab,
              color: "bg-primary/10 text-primary",
            },
            {
              label: "Post Notice",
              tab: "announcements" as AdminTab,
              color: "bg-warning/10 text-warning",
            },
            {
              label: "Add Class",
              tab: "timetable" as AdminTab,
              color: "bg-success/10 text-success",
            },
          ].map(({ label, tab, color }) => (
            <button
              type="button"
              key={tab}
              onClick={() => onNavigate(tab)}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card border border-border hover:shadow-card transition-shadow"
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}
              >
                <Plus className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-medium text-foreground text-center leading-tight">
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Notes */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-foreground">Recent Notes</h3>
          <button
            type="button"
            onClick={() => onNavigate("notes")}
            className="text-xs text-primary font-medium flex items-center gap-0.5"
          >
            See all <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          {recentNotes.map((note, idx) => (
            <div
              key={note.id}
              className={`flex items-center gap-3 px-4 py-3 ${idx < recentNotes.length - 1 ? "border-b border-border/50" : ""}`}
            >
              <SubjectBadge subject={note.subject} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground truncate">
                  {note.title}
                </p>
              </div>
              <span className="text-[10px] text-muted-foreground flex-shrink-0">
                {formatDate(note.uploadDate)}
              </span>
            </div>
          ))}
          {recentNotes.length === 0 && (
            <div className="px-4 py-6 text-center text-xs text-muted-foreground">
              No notes uploaded yet
            </div>
          )}
        </div>
      </div>

      {/* Recent Announcements */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-foreground">
            Recent Announcements
          </h3>
          <button
            type="button"
            onClick={() => onNavigate("announcements")}
            className="text-xs text-primary font-medium flex items-center gap-0.5"
          >
            See all <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="space-y-2">
          {recentAnnouncements.map((a) => (
            <AnnouncementCard key={a.id} announcement={a} />
          ))}
          {recentAnnouncements.length === 0 && (
            <div className="text-center text-xs text-muted-foreground py-4">
              No announcements yet
            </div>
          )}
        </div>
      </div>

      <div className="pb-4" />
    </div>
  );
}
