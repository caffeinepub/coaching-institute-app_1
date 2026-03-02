import { cn } from "@/lib/utils";
import {
  Bell,
  BookOpen,
  Calendar,
  ClipboardList,
  Home,
  User,
  Video,
} from "lucide-react";
import type React from "react";

export type StudentTab =
  | "home"
  | "notes"
  | "announcements"
  | "schedule"
  | "live"
  | "tests"
  | "profile";

interface BottomNavProps {
  activeTab: StudentTab;
  onChange: (tab: StudentTab) => void;
}

const TABS: {
  id: StudentTab;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "home", label: "Home", Icon: Home },
  { id: "notes", label: "Notes", Icon: BookOpen },
  { id: "live", label: "Live", Icon: Video },
  { id: "tests", label: "Tests", Icon: ClipboardList },
  { id: "schedule", label: "Schedule", Icon: Calendar },
  { id: "profile", label: "Profile", Icon: User },
];

export function BottomNav({ activeTab, onChange }: BottomNavProps) {
  return (
    <nav className="flex-shrink-0 bg-card border-t border-border shadow-nav px-0.5 pb-safe">
      <div className="flex items-center">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          const isLive = id === "live";
          return (
            <button
              type="button"
              key={id}
              onClick={() => onChange(id)}
              className={cn(
                "flex-1 flex flex-col items-center gap-0.5 py-2 px-0.5 transition-colors rounded-lg mx-0.5",
                isActive ? "text-primary" : "text-muted-foreground",
              )}
            >
              <div
                className={cn(
                  "relative flex items-center justify-center w-9 h-6 rounded-full transition-all",
                  isActive && "bg-primary/10",
                )}
              >
                <Icon
                  className={cn(
                    "w-[18px] h-[18px] transition-transform",
                    isActive && "scale-110",
                  )}
                />
                {/* Live dot indicator */}
                {isLive && !isActive && (
                  <span className="absolute top-0 right-0 w-2 h-2 bg-destructive rounded-full border border-card" />
                )}
              </div>
              <span
                className={cn(
                  "text-[9px] font-medium",
                  isActive && "font-semibold",
                )}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
