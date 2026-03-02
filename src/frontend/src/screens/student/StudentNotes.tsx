import { Modal } from "@/components/layout/Modal";
import { NoteCard } from "@/components/layout/NoteCard";
import { SubjectBadge } from "@/components/layout/SubjectBadge";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import { SUBJECTS } from "@/data/mockData";
import type { Note } from "@/data/mockData";
import { Search } from "lucide-react";
import React, { useState, useEffect } from "react";

export function StudentNotes() {
  const { currentUser } = useAuth();
  const { notes, getReadNotes, toggleReadNote } = useData();
  const [search, setSearch] = useState("");
  const [activeSubject, setActiveSubject] = useState<string>("All");
  const [viewingNote, setViewingNote] = useState<Note | null>(null);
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

  const filtered = notes.filter((n) => {
    const matchesSubject =
      activeSubject === "All" || n.subject === activeSubject;
    const matchesSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.subject.toLowerCase().includes(search.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const handleToggleRead = (noteId: string) => {
    if (!currentUser) return;
    toggleReadNote(currentUser.id, noteId);
    setReadNotes((prev) =>
      prev.includes(noteId)
        ? prev.filter((id) => id !== noteId)
        : [...prev, noteId],
    );
  };

  const readCount = readNotes.length;
  const totalCount = notes.length;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-base font-bold font-display text-foreground">
            Study Notes
          </h2>
          <span className="text-xs text-muted-foreground">
            {readCount}/{totalCount} read
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-success rounded-full transition-all duration-500"
            style={{
              width: `${totalCount > 0 ? (readCount / totalCount) * 100 : 0}%`,
            }}
          />
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Subject filter */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {["All", ...SUBJECTS].map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => setActiveSubject(s)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeSubject === s
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Notes list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <p className="text-xs text-muted-foreground">
          {filtered.length} note{filtered.length !== 1 ? "s" : ""}
        </p>
        {filtered.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            isRead={readNotes.includes(note.id)}
            onView={() => setViewingNote(note)}
            onToggleRead={() => handleToggleRead(note.id)}
          />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-sm">No notes found</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveSubject("All");
              }}
              className="mt-3 text-primary text-sm font-medium hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
        <div className="pb-4" />
      </div>

      {/* Note view modal */}
      <Modal
        isOpen={viewingNote !== null}
        onClose={() => setViewingNote(null)}
        title="Note Details"
      >
        {viewingNote && (
          <div className="space-y-4">
            <div>
              <SubjectBadge subject={viewingNote.subject} size="md" />
              <h3 className="text-base font-bold font-display text-foreground mt-2">
                {viewingNote.title}
              </h3>
            </div>
            <div className="bg-muted/50 rounded-xl p-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {viewingNote.description}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-card rounded-xl border border-border p-3">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                  Pages
                </p>
                <p className="text-lg font-bold text-foreground mt-0.5">
                  {viewingNote.pages}
                </p>
              </div>
              <div className="bg-card rounded-xl border border-border p-3">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                  Uploaded
                </p>
                <p className="text-sm font-semibold text-foreground mt-0.5">
                  {new Date(viewingNote.uploadDate).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    },
                  )}
                </p>
              </div>
            </div>
            <div className="bg-muted/30 rounded-xl p-3">
              <p className="text-xs text-muted-foreground">
                By{" "}
                <span className="font-semibold text-foreground">
                  {viewingNote.uploadedBy}
                </span>
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  if (currentUser) handleToggleRead(viewingNote.id);
                  setViewingNote(null);
                }}
                className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  readNotes.includes(viewingNote.id)
                    ? "bg-success/10 text-success hover:bg-success/20"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                {readNotes.includes(viewingNote.id)
                  ? "Mark as Unread"
                  : "Mark as Read"}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
