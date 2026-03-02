import { AdminSidebar } from "@/components/layout/AdminSidebar";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import { useTheme } from "@/context/ThemeContext";
import { Bell, GraduationCap, LogOut, Menu } from "lucide-react";
import { Moon, Sun } from "lucide-react";
import React, { useState } from "react";
import { AdminAnnouncements } from "./AdminAnnouncements";
import { AdminDashboard } from "./AdminDashboard";
import { AdminLiveClasses } from "./AdminLiveClasses";
import { AdminNotes } from "./AdminNotes";
import { AdminStudents } from "./AdminStudents";
import { AdminTests } from "./AdminTests";
import { AdminTimetable } from "./AdminTimetable";

export type AdminTab =
  | "dashboard"
  | "notes"
  | "students"
  | "announcements"
  | "timetable"
  | "liveclasses"
  | "tests";

export function AdminApp() {
  const { currentUser, logout } = useAuth();
  const { isDark, toggleDark } = useTheme();
  const { announcements } = useData();
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const highPriorityCount = announcements.filter(
    (a) => a.priority === "high",
  ).length;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Top Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-card border-b border-border flex-shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground leading-tight font-display">
                Excellence
              </p>
              <p className="text-[10px] text-muted-foreground leading-tight">
                Admin Panel
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleDark}
            className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveTab("announcements")}
              className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
              aria-label="Announcements"
            >
              <Bell className="w-4 h-4" />
            </button>
            {highPriorityCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            )}
          </div>
          <button
            type="button"
            onClick={logout}
            className="p-2 rounded-lg hover:bg-destructive/10 hover:text-destructive transition-colors text-muted-foreground"
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* User info bar */}
      <div className="flex items-center gap-3 px-4 py-2 bg-primary/5 border-b border-border/50">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
          {currentUser?.name
            .split(" ")
            .map((n) => n[0])
            .slice(0, 2)
            .join("")}
        </div>
        <div>
          <p className="text-xs font-semibold text-foreground">
            {currentUser?.name}
          </p>
          <p className="text-[10px] text-muted-foreground">Administrator</p>
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {activeTab === "dashboard" && (
          <AdminDashboard onNavigate={setActiveTab} />
        )}
        {activeTab === "notes" && <AdminNotes />}
        {activeTab === "students" && <AdminStudents />}
        {activeTab === "announcements" && <AdminAnnouncements />}
        {activeTab === "timetable" && <AdminTimetable />}
        {activeTab === "liveclasses" && <AdminLiveClasses />}
        {activeTab === "tests" && <AdminTests />}
      </main>

      {/* Sidebar */}
      <AdminSidebar
        activeTab={activeTab}
        onChange={setActiveTab}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
    </div>
  );
}
