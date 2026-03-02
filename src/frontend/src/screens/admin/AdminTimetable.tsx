import { Modal } from "@/components/layout/Modal";
import { SubjectBadge } from "@/components/layout/SubjectBadge";
import { useData } from "@/context/DataContext";
import { DAYS, SUBJECTS } from "@/data/mockData";
import type { Day, TimetableEntry } from "@/data/mockData";
import { Clock, MapPin, Pencil, Plus, Trash2, User } from "lucide-react";
import type React from "react";
import { useState } from "react";

type EntryForm = {
  subject: string;
  teacher: string;
  day: Day;
  startTime: string;
  endTime: string;
  room: string;
};

const EMPTY_FORM: EntryForm = {
  subject: "Math",
  teacher: "",
  day: "Mon",
  startTime: "09:00",
  endTime: "10:00",
  room: "",
};

function formatTime(t: string): string {
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, "0")} ${ampm}`;
}

export function AdminTimetable() {
  const {
    timetable,
    addTimetableEntry,
    updateTimetableEntry,
    deleteTimetableEntry,
  } = useData();
  const [activeDay, setActiveDay] = useState<Day>("Mon");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<TimetableEntry | null>(null);
  const [form, setForm] = useState<EntryForm>(EMPTY_FORM);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const dayEntries = timetable
    .filter((t) => t.day === activeDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const openAddModal = () => {
    setEditingEntry(null);
    setForm({ ...EMPTY_FORM, day: activeDay });
    setIsModalOpen(true);
  };

  const openEditModal = (entry: TimetableEntry) => {
    setEditingEntry(entry);
    setForm({
      subject: entry.subject,
      teacher: entry.teacher,
      day: entry.day as Day,
      startTime: entry.startTime,
      endTime: entry.endTime,
      room: entry.room,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const entryData = {
      subject: form.subject,
      teacher: form.teacher.trim(),
      day: form.day,
      startTime: form.startTime,
      endTime: form.endTime,
      room: form.room.trim(),
    };
    if (editingEntry) {
      updateTimetableEntry({ ...editingEntry, ...entryData });
    } else {
      addTimetableEntry(entryData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold font-display text-foreground">
            Timetable
          </h2>
          <button
            type="button"
            onClick={openAddModal}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Class
          </button>
        </div>
        {/* Day tabs */}
        <div className="flex gap-1 overflow-x-auto no-scrollbar">
          {DAYS.map((day) => {
            const count = timetable.filter((t) => t.day === day).length;
            return (
              <button
                type="button"
                key={day}
                onClick={() => setActiveDay(day)}
                className={`flex-shrink-0 flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeDay === day
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {day}
                <span className="text-[10px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Entries */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {dayEntries.map((entry) => (
          <div
            key={entry.id}
            className="bg-card rounded-xl border border-border shadow-card p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <SubjectBadge subject={entry.subject} size="sm" />
                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatTime(entry.startTime)} – {formatTime(entry.endTime)}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {entry.room}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                  <User className="w-3 h-3" />
                  {entry.teacher}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => openEditModal(entry)}
                  className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                  aria-label="Edit class"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteConfirm(entry.id)}
                  className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                  aria-label="Delete class"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {dayEntries.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-sm">
              No classes on {activeDay}
            </p>
            <button
              type="button"
              onClick={openAddModal}
              className="mt-3 text-primary text-sm font-medium hover:underline"
            >
              Add a class
            </button>
          </div>
        )}
        <div className="pb-4" />
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingEntry ? "Edit Class" : "Add Class"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                className="block text-xs font-semibold text-foreground mb-1.5"
                htmlFor="tt-subject"
              >
                Subject *
              </label>
              <select
                id="tt-subject"
                value={form.subject}
                onChange={(e) =>
                  setForm((p) => ({ ...p, subject: e.target.value }))
                }
                className="w-full px-3 py-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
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
                htmlFor="tt-day"
              >
                Day *
              </label>
              <select
                id="tt-day"
                value={form.day}
                onChange={(e) =>
                  setForm((p) => ({ ...p, day: e.target.value as Day }))
                }
                className="w-full px-3 py-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {DAYS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="tt-teacher"
            >
              Teacher Name *
            </label>
            <input
              id="tt-teacher"
              type="text"
              value={form.teacher}
              onChange={(e) =>
                setForm((p) => ({ ...p, teacher: e.target.value }))
              }
              placeholder="e.g. Dr. Rajesh Kumar"
              required
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                className="block text-xs font-semibold text-foreground mb-1.5"
                htmlFor="tt-start"
              >
                Start Time *
              </label>
              <input
                id="tt-start"
                type="time"
                value={form.startTime}
                onChange={(e) =>
                  setForm((p) => ({ ...p, startTime: e.target.value }))
                }
                required
                className="w-full px-3 py-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label
                className="block text-xs font-semibold text-foreground mb-1.5"
                htmlFor="tt-end"
              >
                End Time *
              </label>
              <input
                id="tt-end"
                type="time"
                value={form.endTime}
                onChange={(e) =>
                  setForm((p) => ({ ...p, endTime: e.target.value }))
                }
                required
                className="w-full px-3 py-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="tt-room"
            >
              Room / Location *
            </label>
            <input
              id="tt-room"
              type="text"
              value={form.room}
              onChange={(e) => setForm((p) => ({ ...p, room: e.target.value }))}
              placeholder="e.g. A101, Lab-1"
              required
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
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
              {editingEntry ? "Save Changes" : "Add Class"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete confirm */}
      <Modal
        isOpen={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Class"
      >
        <p className="text-sm text-muted-foreground mb-6">
          Are you sure you want to delete this class?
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
              if (deleteConfirm) deleteTimetableEntry(deleteConfirm);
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
