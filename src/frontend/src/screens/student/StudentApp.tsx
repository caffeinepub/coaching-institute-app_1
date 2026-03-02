import { BottomNav } from "@/components/layout/BottomNav";
import type { StudentTab } from "@/components/layout/BottomNav";
import React, { useState } from "react";
import { StudentAnnouncements } from "./StudentAnnouncements";
import { StudentDashboard } from "./StudentDashboard";
import { StudentLiveClasses } from "./StudentLiveClasses";
import { StudentNotes } from "./StudentNotes";
import { StudentProfile } from "./StudentProfile";
import { StudentTests } from "./StudentTests";
import { StudentTimetable } from "./StudentTimetable";

export function StudentApp() {
  const [activeTab, setActiveTab] = useState<StudentTab>("home");

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <main className="flex-1 overflow-y-auto">
        {activeTab === "home" && <StudentDashboard onNavigate={setActiveTab} />}
        {activeTab === "notes" && <StudentNotes />}
        {activeTab === "announcements" && <StudentAnnouncements />}
        {activeTab === "schedule" && <StudentTimetable />}
        {activeTab === "live" && <StudentLiveClasses />}
        {activeTab === "tests" && <StudentTests />}
        {activeTab === "profile" && <StudentProfile />}
      </main>
      <BottomNav activeTab={activeTab} onChange={setActiveTab} />
    </div>
  );
}
