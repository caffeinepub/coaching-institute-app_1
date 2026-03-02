import { Modal } from "@/components/layout/Modal";
import { NoteCard } from "@/components/layout/NoteCard";
import { useData } from "@/context/DataContext";
import { SUBJECTS } from "@/data/mockData";
import type { Note } from "@/data/mockData";
import { Plus, Search } from "lucide-react";
import type React from "react";
import { useState } from "react";

type NoteForm = {
  title: string;
  subject: string;
  description: string;
  pages: string;
};

const EMPTY_FORM: NoteForm = {
  title: "",
  subject: "Math",
  description: "",
  pages: "10",
};

export function AdminNotes() {
  const { notes, addNote, updateNote, deleteNote } = useData();
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [form, setForm] = useState<NoteForm>(EMPTY_FORM);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filtered = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.subject.toLowerCase().includes(search.toLowerCase()),
  );

  const openAddModal = () => {
    setEditingNote(null);
    setForm(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const openEditModal = (note: Note) => {
    setEditingNote(note);
    setForm({
      title: note.title,
      subject: note.subject,
      description: note.description,
      pages: note.pages.toString(),
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const noteData = {
      title: form.title.trim(),
      subject: form.subject,
      description: form.description.trim(),
      uploadDate: new Date().toISOString().split("T")[0],
      uploadedBy: "Dr. Rajesh Kumar",
      pages: Number(form.pages) || 10,
    };

    if (editingNote) {
      updateNote({ ...editingNote, ...noteData });
    } else {
      addNote(noteData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Sticky header */}
      <div className="px-4 pt-4 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold font-display text-foreground">
            Manage Notes
          </h2>
          <button
            type="button"
            onClick={openAddModal}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Upload
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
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
            showAdminControls
            onEdit={() => openEditModal(note)}
            onDelete={() => setDeleteConfirm(note.id)}
          />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-sm">No notes found</p>
            <button
              type="button"
              onClick={openAddModal}
              className="mt-3 text-primary text-sm font-medium hover:underline"
            >
              Upload your first note
            </button>
          </div>
        )}
        <div className="pb-4" />
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingNote ? "Edit Note" : "Upload Note"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="note-title"
            >
              Title *
            </label>
            <input
              id="note-title"
              type="text"
              value={form.title}
              onChange={(e) =>
                setForm((p) => ({ ...p, title: e.target.value }))
              }
              placeholder="Note title"
              required
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="note-subject"
            >
              Subject *
            </label>
            <select
              id="note-subject"
              value={form.subject}
              onChange={(e) =>
                setForm((p) => ({ ...p, subject: e.target.value }))
              }
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="note-desc"
            >
              Description *
            </label>
            <textarea
              id="note-desc"
              value={form.description}
              onChange={(e) =>
                setForm((p) => ({ ...p, description: e.target.value }))
              }
              placeholder="Brief description of the note content..."
              required
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="note-pages"
            >
              Number of Pages
            </label>
            <input
              id="note-pages"
              type="number"
              min={1}
              max={500}
              value={form.pages}
              onChange={(e) =>
                setForm((p) => ({ ...p, pages: e.target.value }))
              }
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 py-3 rounded-xl border border-border text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              {editingNote ? "Save Changes" : "Upload Note"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete confirm modal */}
      <Modal
        isOpen={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Note"
      >
        <p className="text-sm text-muted-foreground mb-6">
          Are you sure you want to delete this note? This action cannot be
          undone.
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setDeleteConfirm(null)}
            className="flex-1 py-3 rounded-xl border border-border text-sm font-semibold hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              if (deleteConfirm) deleteNote(deleteConfirm);
              setDeleteConfirm(null);
            }}
            className="flex-1 py-3 rounded-xl bg-destructive text-destructive-foreground text-sm font-semibold hover:bg-destructive/90 transition-colors"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}
