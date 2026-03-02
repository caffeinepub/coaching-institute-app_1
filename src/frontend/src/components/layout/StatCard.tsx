import { cn } from "@/lib/utils";
import type React from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color?: "blue" | "green" | "orange" | "purple";
  className?: string;
}

const COLOR_MAP = {
  blue: "bg-primary/10 text-primary",
  green: "bg-success/10 text-success",
  orange: "bg-warning/10 text-warning",
  purple: "bg-accent/10 text-accent",
};

export function StatCard({
  label,
  value,
  icon,
  color = "blue",
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "bg-card rounded-xl p-3 border border-border shadow-card flex flex-col gap-2",
        className,
      )}
    >
      <div
        className={cn(
          "w-9 h-9 rounded-lg flex items-center justify-center",
          COLOR_MAP[color],
        )}
      >
        {icon}
      </div>
      <div>
        <p className="text-xl font-bold font-display text-foreground leading-tight">
          {value}
        </p>
        <p className="text-[11px] text-muted-foreground mt-0.5">{label}</p>
      </div>
    </div>
  );
}
