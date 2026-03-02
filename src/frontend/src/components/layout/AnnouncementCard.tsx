import type { Announcement } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { Megaphone, Trash2 } from "lucide-react";
import React from "react";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const PRIORITY_LABELS: Record<string, string> = {
  high: "Urgent",
  medium: "Important",
  low: "General",
};

interface AnnouncementCardProps {
  announcement: Announcement;
  onDelete?: () => void;
  showDelete?: boolean;
}

export function AnnouncementCard({
  announcement,
  onDelete,
  showDelete = false,
}: AnnouncementCardProps) {
  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-4">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
          <Megaphone className="w-4 h-4 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span
              className={cn(
                "text-[10px] font-semibold rounded-full px-2 py-0.5",
                `priority-${announcement.priority}`,
              )}
            >
              {PRIORITY_LABELS[announcement.priority]}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {formatDate(announcement.postedDate)}
            </span>
          </div>
          <h3 className="text-sm font-semibold text-foreground leading-tight">
            {announcement.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-3">
            {announcement.content}
          </p>
        </div>
        {showDelete && onDelete && (
          <button
            type="button"
            onClick={onDelete}
            className="flex-shrink-0 p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
            aria-label="Delete announcement"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
