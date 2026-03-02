import { SubjectBadge } from "@/components/layout/SubjectBadge";
import { useData } from "@/context/DataContext";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import React, { useState } from "react";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const AVATAR_COLORS = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
];

export function AdminStudents() {
  const { students } = useData();
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      (s.grade ?? "").toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold font-display text-foreground">
            Students ({students.length})
          </h2>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search students..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {filtered.map((student, idx) => {
          const isExpanded = expandedId === student.id;
          const colorClass = AVATAR_COLORS[idx % AVATAR_COLORS.length];

          return (
            <div
              key={student.id}
              className="bg-card rounded-xl border border-border shadow-card overflow-hidden"
            >
              {/* Main row */}
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : student.id)}
                className="w-full flex items-center gap-3 p-4 text-left hover:bg-muted/30 transition-colors"
              >
                <div
                  className={`flex-shrink-0 w-10 h-10 rounded-full ${colorClass} flex items-center justify-center text-white text-sm font-bold`}
                >
                  {getInitials(student.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {student.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {student.email}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[11px] font-medium text-muted-foreground bg-muted rounded-full px-2 py-0.5">
                    {student.grade}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
              </button>

              {/* Expanded details */}
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-border/50 space-y-3 animate-fade-in">
                  <div className="grid grid-cols-2 gap-3 pt-3">
                    <div>
                      <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                        Phone
                      </p>
                      <p className="text-xs text-foreground mt-0.5">
                        {student.phone || "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                        Grade
                      </p>
                      <p className="text-xs text-foreground mt-0.5">
                        {student.grade}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
                        Enrolled
                      </p>
                      <p className="text-xs text-foreground mt-0.5">
                        {student.enrollmentDate
                          ? formatDate(student.enrollmentDate)
                          : "—"}
                      </p>
                    </div>
                  </div>
                  {student.subjects && student.subjects.length > 0 && (
                    <div>
                      <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider mb-1.5">
                        Subjects
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {student.subjects.map((s) => (
                          <SubjectBadge key={s} subject={s} size="sm" />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-sm">No students found</p>
          </div>
        )}
        <div className="pb-4" />
      </div>
    </div>
  );
}
