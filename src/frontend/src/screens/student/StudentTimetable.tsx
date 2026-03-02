import { SubjectBadge } from "@/components/layout/SubjectBadge";
import { useData } from "@/context/DataContext";
import { DAYS } from "@/data/mockData";
import type { Day } from "@/data/mockData";
import { Calendar, Clock, MapPin, User } from "lucide-react";
import React, { useState } from "react";

function formatTime(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, "0")} ${ampm}`;
}

const DAY_FULL: Record<Day, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
};

const DAYS_JS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function StudentTimetable() {
  const { timetable } = useData();
  const todayJs = DAYS_JS[new Date().getDay()];
  const defaultDay = (DAYS as readonly string[]).includes(todayJs)
    ? (todayJs as Day)
    : "Mon";
  const [activeDay, setActiveDay] = useState<Day>(defaultDay);

  const dayEntries = timetable
    .filter((t) => t.day === activeDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-5 h-5 text-primary" />
          <h2 className="text-base font-bold font-display text-foreground">
            Class Schedule
          </h2>
        </div>
        {/* Day tabs */}
        <div className="flex gap-1 overflow-x-auto no-scrollbar">
          {DAYS.map((day) => {
            const isToday = day === defaultDay;
            const isActive = day === activeDay;
            return (
              <button
                type="button"
                key={day}
                onClick={() => setActiveDay(day)}
                className={`flex-shrink-0 flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all relative ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {day}
                {isToday && !isActive && (
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-primary rounded-full" />
                )}
                {isToday && isActive && (
                  <span className="text-[8px] opacity-80">Today</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {dayEntries.length > 0 && (
          <p className="text-xs text-muted-foreground">
            {DAY_FULL[activeDay]} — {dayEntries.length} class
            {dayEntries.length !== 1 ? "es" : ""}
          </p>
        )}
        {dayEntries.map((entry, idx) => (
          <div
            key={entry.id}
            className="bg-card rounded-xl border border-border shadow-card p-4 flex items-start gap-3"
          >
            {/* Time column */}
            <div className="flex-shrink-0 flex flex-col items-center">
              <span className="text-xs font-bold text-primary">
                {formatTime(entry.startTime)}
              </span>
              <div className="flex-1 w-px bg-border my-1 min-h-[20px]" />
              <span className="text-[10px] text-muted-foreground">
                {formatTime(entry.endTime)}
              </span>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <SubjectBadge subject={entry.subject} size="md" />
                <span className="text-[10px] text-muted-foreground font-medium bg-muted rounded px-1.5 py-0.5">
                  #{idx + 1}
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <User className="w-3 h-3" />
                  <span>{entry.teacher}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span>{entry.room}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>
                    {formatTime(entry.startTime)} – {formatTime(entry.endTime)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {dayEntries.length === 0 && (
          <div className="text-center py-16">
            <Calendar className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">
              No classes on {DAY_FULL[activeDay]}
            </p>
          </div>
        )}

        <div className="pb-4" />
      </div>
    </div>
  );
}
