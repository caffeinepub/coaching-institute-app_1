import { cn } from "@/lib/utils";
import React from "react";

const SUBJECT_CLASSES: Record<string, string> = {
  Math: "subject-math",
  Physics: "subject-physics",
  Chemistry: "subject-chemistry",
  Biology: "subject-biology",
  English: "subject-english",
  History: "subject-history",
  Science: "subject-science",
};

interface SubjectBadgeProps {
  subject: string;
  size?: "sm" | "md";
  className?: string;
}

export function SubjectBadge({
  subject,
  size = "sm",
  className,
}: SubjectBadgeProps) {
  const colorClass = SUBJECT_CLASSES[subject] ?? "subject-science";
  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold rounded-full",
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs",
        colorClass,
        className,
      )}
    >
      {subject}
    </span>
  );
}
