import { AnnouncementCard } from "@/components/layout/AnnouncementCard";
import { useData } from "@/context/DataContext";
import { Bell } from "lucide-react";
import React from "react";

export function StudentAnnouncements() {
  const { announcements } = useData();

  const sorted = [...announcements].sort((a, b) => {
    const pOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };
    return (pOrder[a.priority] ?? 1) - (pOrder[b.priority] ?? 1);
  });

  const highPriority = sorted.filter((a) => a.priority === "high");
  const others = sorted.filter((a) => a.priority !== "high");

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          <h2 className="text-base font-bold font-display text-foreground">
            Announcements
          </h2>
          {highPriority.length > 0 && (
            <span className="ml-auto px-2 py-0.5 rounded-full bg-destructive/10 text-destructive text-[10px] font-bold">
              {highPriority.length} urgent
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Urgent notices */}
        {highPriority.length > 0 && (
          <div>
            <p className="text-xs font-bold text-destructive mb-2 uppercase tracking-wider">
              Urgent Notices
            </p>
            <div className="space-y-2">
              {highPriority.map((a) => (
                <AnnouncementCard key={a.id} announcement={a} />
              ))}
            </div>
          </div>
        )}

        {/* Other notices */}
        {others.length > 0 && (
          <div>
            {highPriority.length > 0 && (
              <p className="text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wider">
                Other Notices
              </p>
            )}
            <div className="space-y-2">
              {others.map((a) => (
                <AnnouncementCard key={a.id} announcement={a} />
              ))}
            </div>
          </div>
        )}

        {sorted.length === 0 && (
          <div className="text-center py-16">
            <Bell className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">
              No announcements yet
            </p>
          </div>
        )}

        <div className="pb-4" />
      </div>
    </div>
  );
}
