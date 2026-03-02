import type React from "react";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="phone-frame-outer bg-gradient-to-br from-[oklch(0.18_0.08_255)] via-[oklch(0.12_0.06_260)] to-[oklch(0.08_0.04_270)]">
      {/* Decorative dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden sm:block">
        <div className="absolute top-1/4 left-1/6 w-48 h-48 rounded-full bg-[oklch(0.66_0.18_255/0.06)] blur-3xl" />
        <div className="absolute bottom-1/3 right-1/6 w-64 h-64 rounded-full bg-[oklch(0.54_0.22_280/0.08)] blur-3xl" />
        <div className="absolute top-2/3 left-1/3 w-32 h-32 rounded-full bg-[oklch(0.5_0.18_250/0.05)] blur-2xl" />
      </div>
      <div className="phone-frame relative z-10">{children}</div>
    </div>
  );
}
