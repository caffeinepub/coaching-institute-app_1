import type React from "react";
import { createContext, useCallback, useContext, useMemo } from "react";
import type {
  Announcement,
  LiveClass,
  Note,
  OnlineTest,
  TestAttempt,
  TimetableEntry,
  User,
} from "../data/mockData";
import {
  ANNOUNCEMENTS,
  LIVE_CLASSES,
  NOTES,
  ONLINE_TESTS,
  STUDENTS,
  TEST_ATTEMPTS,
  TIMETABLE,
} from "../data/mockData";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface AppData {
  notes: Note[];
  announcements: Announcement[];
  timetable: TimetableEntry[];
  students: User[];
  liveClasses: LiveClass[];
  tests: OnlineTest[];
  testAttempts: TestAttempt[];
}

interface DataContextType {
  notes: Note[];
  announcements: Announcement[];
  timetable: TimetableEntry[];
  students: User[];
  liveClasses: LiveClass[];
  tests: OnlineTest[];
  testAttempts: TestAttempt[];
  // Notes
  addNote: (note: Omit<Note, "id">) => void;
  updateNote: (note: Note) => void;
  deleteNote: (id: string) => void;
  // Announcements
  addAnnouncement: (a: Omit<Announcement, "id">) => void;
  deleteAnnouncement: (id: string) => void;
  // Timetable
  addTimetableEntry: (entry: Omit<TimetableEntry, "id">) => void;
  updateTimetableEntry: (entry: TimetableEntry) => void;
  deleteTimetableEntry: (id: string) => void;
  // Students
  addStudent: (student: User) => void;
  // Read notes
  getReadNotes: (userId: string) => string[];
  toggleReadNote: (userId: string, noteId: string) => void;
  // Live Classes
  addLiveClass: (lc: Omit<LiveClass, "id">) => void;
  updateLiveClass: (lc: LiveClass) => void;
  deleteLiveClass: (id: string) => void;
  toggleLiveNow: (id: string) => void;
  // Tests
  addTest: (test: Omit<OnlineTest, "id">) => void;
  updateTest: (test: OnlineTest) => void;
  deleteTest: (id: string) => void;
  publishTest: (id: string) => void;
  closeTest: (id: string) => void;
  // Test Attempts
  submitAttempt: (attempt: Omit<TestAttempt, "id">) => number;
  getTestAttempts: (testId: string) => TestAttempt[];
  getStudentAttempts: (studentId: string) => TestAttempt[];
}

const DataContext = createContext<DataContextType | null>(null);

const DEFAULT_DATA: AppData = {
  notes: NOTES,
  announcements: ANNOUNCEMENTS,
  timetable: TIMETABLE,
  students: STUDENTS,
  liveClasses: LIVE_CLASSES,
  tests: ONLINE_TESTS,
  testAttempts: TEST_ATTEMPTS,
};

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useLocalStorage<AppData>(
    "coachingData_v2",
    DEFAULT_DATA,
  );

  // Read notes per user
  const getReadNotes = useCallback((userId: string): string[] => {
    try {
      const stored = localStorage.getItem(`readNotes_${userId}`);
      return stored ? (JSON.parse(stored) as string[]) : [];
    } catch {
      return [];
    }
  }, []);

  const toggleReadNote = useCallback((userId: string, noteId: string) => {
    const key = `readNotes_${userId}`;
    try {
      const stored = localStorage.getItem(key);
      const current: string[] = stored ? (JSON.parse(stored) as string[]) : [];
      const updated = current.includes(noteId)
        ? current.filter((id) => id !== noteId)
        : [...current, noteId];
      localStorage.setItem(key, JSON.stringify(updated));
      window.dispatchEvent(new Event("storage"));
    } catch (e) {
      console.error(e);
    }
  }, []);

  // ── Notes ──────────────────────────────────────────────────────
  const addNote = useCallback(
    (note: Omit<Note, "id">) => {
      setData((prev) => ({
        ...prev,
        notes: [{ ...note, id: generateId() }, ...prev.notes],
      }));
    },
    [setData],
  );

  const updateNote = useCallback(
    (note: Note) => {
      setData((prev) => ({
        ...prev,
        notes: prev.notes.map((n) => (n.id === note.id ? note : n)),
      }));
    },
    [setData],
  );

  const deleteNote = useCallback(
    (id: string) => {
      setData((prev) => ({
        ...prev,
        notes: prev.notes.filter((n) => n.id !== id),
      }));
    },
    [setData],
  );

  // ── Announcements ──────────────────────────────────────────────
  const addAnnouncement = useCallback(
    (a: Omit<Announcement, "id">) => {
      setData((prev) => ({
        ...prev,
        announcements: [{ ...a, id: generateId() }, ...prev.announcements],
      }));
    },
    [setData],
  );

  const deleteAnnouncement = useCallback(
    (id: string) => {
      setData((prev) => ({
        ...prev,
        announcements: prev.announcements.filter((a) => a.id !== id),
      }));
    },
    [setData],
  );

  // ── Timetable ──────────────────────────────────────────────────
  const addTimetableEntry = useCallback(
    (entry: Omit<TimetableEntry, "id">) => {
      setData((prev) => ({
        ...prev,
        timetable: [...prev.timetable, { ...entry, id: generateId() }],
      }));
    },
    [setData],
  );

  const updateTimetableEntry = useCallback(
    (entry: TimetableEntry) => {
      setData((prev) => ({
        ...prev,
        timetable: prev.timetable.map((t) => (t.id === entry.id ? entry : t)),
      }));
    },
    [setData],
  );

  const deleteTimetableEntry = useCallback(
    (id: string) => {
      setData((prev) => ({
        ...prev,
        timetable: prev.timetable.filter((t) => t.id !== id),
      }));
    },
    [setData],
  );

  // ── Students ───────────────────────────────────────────────────
  const addStudent = useCallback(
    (student: User) => {
      setData((prev) => ({
        ...prev,
        students: [...prev.students, student],
      }));
    },
    [setData],
  );

  // ── Live Classes ───────────────────────────────────────────────
  const addLiveClass = useCallback(
    (lc: Omit<LiveClass, "id">) => {
      setData((prev) => ({
        ...prev,
        liveClasses: [{ ...lc, id: generateId() }, ...prev.liveClasses],
      }));
    },
    [setData],
  );

  const updateLiveClass = useCallback(
    (lc: LiveClass) => {
      setData((prev) => ({
        ...prev,
        liveClasses: prev.liveClasses.map((c) => (c.id === lc.id ? lc : c)),
      }));
    },
    [setData],
  );

  const deleteLiveClass = useCallback(
    (id: string) => {
      setData((prev) => ({
        ...prev,
        liveClasses: prev.liveClasses.filter((c) => c.id !== id),
      }));
    },
    [setData],
  );

  const toggleLiveNow = useCallback(
    (id: string) => {
      setData((prev) => ({
        ...prev,
        liveClasses: prev.liveClasses.map((c) =>
          c.id === id ? { ...c, isLiveNow: !c.isLiveNow } : c,
        ),
      }));
    },
    [setData],
  );

  // ── Tests ──────────────────────────────────────────────────────
  const addTest = useCallback(
    (test: Omit<OnlineTest, "id">) => {
      setData((prev) => ({
        ...prev,
        tests: [{ ...test, id: generateId() }, ...prev.tests],
      }));
    },
    [setData],
  );

  const updateTest = useCallback(
    (test: OnlineTest) => {
      setData((prev) => ({
        ...prev,
        tests: prev.tests.map((t) => (t.id === test.id ? test : t)),
      }));
    },
    [setData],
  );

  const deleteTest = useCallback(
    (id: string) => {
      setData((prev) => ({
        ...prev,
        tests: prev.tests.filter((t) => t.id !== id),
      }));
    },
    [setData],
  );

  const publishTest = useCallback(
    (id: string) => {
      setData((prev) => ({
        ...prev,
        tests: prev.tests.map((t) =>
          t.id === id ? { ...t, status: "published" as const } : t,
        ),
      }));
    },
    [setData],
  );

  const closeTest = useCallback(
    (id: string) => {
      setData((prev) => ({
        ...prev,
        tests: prev.tests.map((t) =>
          t.id === id ? { ...t, status: "closed" as const } : t,
        ),
      }));
    },
    [setData],
  );

  // ── Test Attempts ──────────────────────────────────────────────
  const submitAttempt = useCallback(
    (attempt: Omit<TestAttempt, "id">): number => {
      const id = generateId();
      setData((prev) => ({
        ...prev,
        testAttempts: [...prev.testAttempts, { ...attempt, id }],
      }));
      return attempt.score;
    },
    [setData],
  );

  const getTestAttempts = useCallback(
    (testId: string): TestAttempt[] => {
      return data.testAttempts.filter((a) => a.testId === testId);
    },
    [data.testAttempts],
  );

  const getStudentAttempts = useCallback(
    (studentId: string): TestAttempt[] => {
      return data.testAttempts.filter((a) => a.studentId === studentId);
    },
    [data.testAttempts],
  );

  const value = useMemo(
    () => ({
      notes: data.notes,
      announcements: data.announcements,
      timetable: data.timetable,
      students: data.students,
      liveClasses: data.liveClasses,
      tests: data.tests,
      testAttempts: data.testAttempts,
      addNote,
      updateNote,
      deleteNote,
      addAnnouncement,
      deleteAnnouncement,
      addTimetableEntry,
      updateTimetableEntry,
      deleteTimetableEntry,
      addStudent,
      getReadNotes,
      toggleReadNote,
      addLiveClass,
      updateLiveClass,
      deleteLiveClass,
      toggleLiveNow,
      addTest,
      updateTest,
      deleteTest,
      publishTest,
      closeTest,
      submitAttempt,
      getTestAttempts,
      getStudentAttempts,
    }),
    [
      data,
      addNote,
      updateNote,
      deleteNote,
      addAnnouncement,
      deleteAnnouncement,
      addTimetableEntry,
      updateTimetableEntry,
      deleteTimetableEntry,
      addStudent,
      getReadNotes,
      toggleReadNote,
      addLiveClass,
      updateLiveClass,
      deleteLiveClass,
      toggleLiveNow,
      addTest,
      updateTest,
      deleteTest,
      publishTest,
      closeTest,
      submitAttempt,
      getTestAttempts,
      getStudentAttempts,
    ],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataContextType {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
