import type { Note } from "@/data/mockData";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Circle,
  Eye,
  FileText,
  Pencil,
  Trash2,
} from "lucide-react";
import React from "react";
import { SubjectBadge } from "./SubjectBadge";

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface NoteCardProps {
  note: Note;
  isRead?: boolean;
  onView?: () => void;
  onToggleRead?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  showAdminControls?: boolean;
  compact?: boolean;
}

export function NoteCard({
  note,
  isRead = false,
  onView,
  onToggleRead,
  onEdit,
  onDelete,
  showAdminControls = false,
  compact = false,
}: NoteCardProps) {
  return (
    <div
      className={cn(
        "bg-card rounded-xl border border-border shadow-card transition-shadow hover:shadow-card-hover",
        isRead && "opacity-80",
        compact ? "p-3" : "p-4",
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <SubjectBadge subject={note.subject} />
            {isRead && (
              <span className="text-[10px] text-success font-medium bg-success/10 rounded-full px-2 py-0.5">
                ✓ Read
              </span>
            )}
          </div>
          <h3
            className={cn(
              "font-semibold text-foreground leading-tight",
              compact ? "text-sm" : "text-sm",
            )}
          >
            {note.title}
          </h3>
          {!compact && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
              {note.description}
            </p>
          )}
          <div className="flex items-center gap-2 mt-2 text-[11px] text-muted-foreground">
            <span>{note.pages} pages</span>
            <span>•</span>
            <span>{formatDate(note.uploadDate)}</span>
          </div>
        </div>
        {showAdminControls && (
          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              type="button"
              onClick={onEdit}
              className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Edit note"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
              aria-label="Delete note"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
      {!showAdminControls && (onView || onToggleRead) && (
        <div className="flex gap-2 mt-3">
          {onView && (
            <button
              type="button"
              onClick={onView}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              View
            </button>
          )}
          {onToggleRead && (
            <button
              type="button"
              onClick={onToggleRead}
              className={cn(
                "flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-colors",
                isRead
                  ? "bg-success/10 text-success hover:bg-success/20"
                  : "bg-muted text-muted-foreground hover:bg-muted/80",
              )}
            >
              {isRead ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <Circle className="w-3.5 h-3.5" />
              )}
              {isRead ? "Completed" : "Mark Read"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
