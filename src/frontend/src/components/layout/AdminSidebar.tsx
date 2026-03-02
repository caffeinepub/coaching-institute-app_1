import { cn } from "@/lib/utils";
import {
  BookOpen,
  Calendar,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  Megaphone,
  Users,
  Video,
  X,
} from "lucide-react";
import type React from "react";
import type { AdminTab } from "../../screens/admin/AdminApp";

interface AdminSidebarProps {
  activeTab: AdminTab;
  onChange: (tab: AdminTab) => void;
  isOpen: boolean;
  onClose: () => void;
}

const TABS: {
  id: AdminTab;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "notes", label: "Manage Notes", Icon: BookOpen },
  { id: "students", label: "Students", Icon: Users },
  { id: "announcements", label: "Announcements", Icon: Megaphone },
  { id: "timetable", label: "Timetable", Icon: Calendar },
  { id: "liveclasses", label: "Live Classes", Icon: Video },
  { id: "tests", label: "Online Tests", Icon: ClipboardList },
];

export function AdminSidebar({
  activeTab,
  onChange,
  isOpen,
  onClose,
}: AdminSidebarProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="absolute inset-0 bg-black/50 z-40"
          onClick={onClose}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
          role="presentation"
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "absolute left-0 top-0 bottom-0 z-50 w-64 bg-sidebar flex flex-col transition-transform duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-sidebar-primary flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-sidebar-primary-foreground" />
            </div>
            <div>
              <p className="text-sidebar-foreground text-xs font-bold leading-tight">
                Excellence
              </p>
              <p className="text-sidebar-foreground/60 text-[10px]">
                Admin Panel
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          {TABS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                type="button"
                key={id}
                onClick={() => {
                  onChange(id);
                  onClose();
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {label}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-sidebar-border">
          <p className="text-sidebar-foreground/40 text-[10px] text-center">
            Excellence Coaching Institute
          </p>
        </div>
      </aside>
    </>
  );
}
