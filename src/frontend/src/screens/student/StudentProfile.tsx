import { SubjectBadge } from "@/components/layout/SubjectBadge";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import { useTheme } from "@/context/ThemeContext";
import {
  BookOpen,
  Calendar,
  GraduationCap,
  LogOut,
  Mail,
  Moon,
  Phone,
  Sun,
  User,
} from "lucide-react";
import React, { useState, useEffect } from "react";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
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

export function StudentProfile() {
  const { currentUser, logout } = useAuth();
  const { isDark, toggleDark } = useTheme();
  const { notes, getReadNotes } = useData();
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

  if (!currentUser) return null;

  const progressPercent =
    notes.length > 0 ? Math.round((readNotes.length / notes.length) * 100) : 0;

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Header gradient */}
      <div className="bg-gradient-to-br from-primary to-[oklch(0.54_0.22_262)] px-4 pt-8 pb-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 w-24 h-24 rounded-full border-4 border-white" />
          <div className="absolute bottom-0 left-4 w-16 h-16 rounded-full border-2 border-white" />
        </div>
      </div>

      {/* Avatar (overlapping) */}
      <div
        className="relative flex justify-center"
        style={{ marginTop: "-40px" }}
      >
        <div className="w-20 h-20 rounded-full bg-primary border-4 border-card flex items-center justify-center text-primary-foreground text-2xl font-bold shadow-lg">
          {getInitials(currentUser.name)}
        </div>
      </div>

      <div className="px-4 pt-3 pb-6 space-y-4">
        {/* Name + Role */}
        <div className="text-center">
          <h1 className="text-lg font-bold font-display text-foreground">
            {currentUser.name}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {currentUser.grade} Grade Student
          </p>
        </div>

        {/* Progress */}
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              Progress
            </h3>
            <span className="text-sm font-bold text-primary">
              {progressPercent}%
            </span>
          </div>
          <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-[oklch(0.54_0.22_262)] rounded-full transition-all duration-700"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {readNotes.length} of {notes.length} notes completed
          </p>
        </div>

        {/* Info */}
        <div className="bg-card rounded-xl border border-border divide-y divide-border/50">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                Full Name
              </p>
              <p className="text-sm font-medium text-foreground">
                {currentUser.name}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Mail className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                Email
              </p>
              <p className="text-sm font-medium text-foreground">
                {currentUser.email}
              </p>
            </div>
          </div>
          {currentUser.phone && (
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Phone className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                  Phone
                </p>
                <p className="text-sm font-medium text-foreground">
                  {currentUser.phone}
                </p>
              </div>
            </div>
          )}
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                Grade
              </p>
              <p className="text-sm font-medium text-foreground">
                {currentUser.grade}
              </p>
            </div>
          </div>
          {currentUser.enrollmentDate && (
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Calendar className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                  Enrolled
                </p>
                <p className="text-sm font-medium text-foreground">
                  {formatDate(currentUser.enrollmentDate)}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Subjects */}
        {currentUser.subjects && currentUser.subjects.length > 0 && (
          <div className="bg-card rounded-xl border border-border p-4">
            <h3 className="text-sm font-bold text-foreground mb-3">
              Enrolled Subjects
            </h3>
            <div className="flex flex-wrap gap-2">
              {currentUser.subjects.map((s) => (
                <SubjectBadge key={s} subject={s} size="md" />
              ))}
            </div>
          </div>
        )}

        {/* Settings */}
        <div className="bg-card rounded-xl border border-border divide-y divide-border/50">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                {isDark ? (
                  <Sun className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Moon className="w-4 h-4 text-muted-foreground" />
                )}
              </div>
              <span className="text-sm font-medium text-foreground">
                {isDark ? "Light Mode" : "Dark Mode"}
              </span>
            </div>
            <button
              type="button"
              onClick={toggleDark}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                isDark ? "bg-primary" : "bg-muted"
              }`}
              role="switch"
              aria-checked={isDark}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                  isDark ? "translate-x-7" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Logout */}
        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-destructive/30 text-destructive text-sm font-semibold hover:bg-destructive/5 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>

        {/* Footer */}
        <p className="text-center text-[11px] text-muted-foreground">
          © {new Date().getFullYear()}. Built with ♥ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
