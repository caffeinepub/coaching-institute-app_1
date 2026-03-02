import { Modal } from "@/components/layout/Modal";
import { SubjectBadge } from "@/components/layout/SubjectBadge";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import type { LiveClass } from "@/data/mockData";
import { SUBJECTS } from "@/data/mockData";
import {
  Calendar,
  Clock,
  Edit2,
  ExternalLink,
  Plus,
  Radio,
  Trash2,
  Video,
} from "lucide-react";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";

type LiveClassForm = {
  title: string;
  subject: string;
  description: string;
  meetingLink: string;
  date: string;
  time: string;
  durationMinutes: string;
};

const EMPTY_FORM: LiveClassForm = {
  title: "",
  subject: "Physics",
  description: "",
  meetingLink: "",
  date: "",
  time: "",
  durationMinutes: "60",
};

function formatDateTime(isoString: string): string {
  return new Date(isoString).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getStatus(lc: LiveClass): "live" | "upcoming" | "past" {
  if (lc.isLiveNow) return "live";
  const scheduled = new Date(lc.scheduledDate).getTime();
  const end = scheduled + lc.durationMinutes * 60 * 1000;
  const now = Date.now();
  if (now > end) return "past";
  return "upcoming";
}

export function AdminLiveClasses() {
  const { currentUser } = useAuth();
  const {
    liveClasses,
    addLiveClass,
    updateLiveClass,
    deleteLiveClass,
    toggleLiveNow,
  } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<LiveClass | null>(null);
  const [form, setForm] = useState<LiveClassForm>(EMPTY_FORM);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const liveNow = liveClasses.filter((lc) => lc.isLiveNow);
  const upcoming = liveClasses.filter(
    (lc) => !lc.isLiveNow && getStatus(lc) === "upcoming",
  );
  const past = liveClasses.filter(
    (lc) => !lc.isLiveNow && getStatus(lc) === "past",
  );

  const openAddModal = () => {
    setEditingClass(null);
    const today = new Date().toISOString().split("T")[0];
    const timeNow = new Date().toTimeString().slice(0, 5);
    setForm({ ...EMPTY_FORM, date: today, time: timeNow });
    setIsModalOpen(true);
  };

  const openEditModal = (lc: LiveClass) => {
    setEditingClass(lc);
    const d = new Date(lc.scheduledDate);
    setForm({
      title: lc.title,
      subject: lc.subject,
      description: lc.description,
      meetingLink: lc.meetingLink,
      date: d.toISOString().split("T")[0],
      time: d.toTimeString().slice(0, 5),
      durationMinutes: lc.durationMinutes.toString(),
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const scheduledDate = new Date(`${form.date}T${form.time}`).toISOString();
    const lcData = {
      title: form.title.trim(),
      subject: form.subject,
      description: form.description.trim(),
      meetingLink: form.meetingLink.trim(),
      scheduledDate,
      durationMinutes: Number(form.durationMinutes) || 60,
      isLiveNow: false,
      createdBy: currentUser?.name ?? "Admin",
    };

    if (editingClass) {
      updateLiveClass({ ...editingClass, ...lcData });
      toast.success("Live class updated successfully");
    } else {
      addLiveClass(lcData);
      toast.success("Live class scheduled!");
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    deleteLiveClass(id);
    setDeleteConfirm(null);
    toast.success("Live class deleted");
  };

  const handleToggleLive = (lc: LiveClass) => {
    toggleLiveNow(lc.id);
    toast.success(
      lc.isLiveNow ? "Class marked as ended" : "Class is now LIVE!",
    );
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold font-display text-foreground flex items-center gap-2">
              <Video className="w-4 h-4 text-primary" />
              Live Classes
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {liveClasses.length} class{liveClasses.length !== 1 ? "es" : ""}{" "}
              scheduled
            </p>
          </div>
          <button
            type="button"
            onClick={openAddModal}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Schedule
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Live Now */}
        {liveNow.length > 0 && (
          <div>
            <h3 className="text-xs font-bold text-foreground mb-2 flex items-center gap-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-destructive" />
              </span>
              LIVE NOW
            </h3>
            <div className="space-y-3">
              {liveNow.map((lc) => (
                <ClassCard
                  key={lc.id}
                  liveClass={lc}
                  status="live"
                  onEdit={() => openEditModal(lc)}
                  onDelete={() => setDeleteConfirm(lc.id)}
                  onToggleLive={() => handleToggleLive(lc)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Upcoming */}
        {upcoming.length > 0 && (
          <div>
            <h3 className="text-xs font-bold text-foreground mb-2 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              Upcoming Classes
            </h3>
            <div className="space-y-3">
              {upcoming
                .sort(
                  (a, b) =>
                    new Date(a.scheduledDate).getTime() -
                    new Date(b.scheduledDate).getTime(),
                )
                .map((lc) => (
                  <ClassCard
                    key={lc.id}
                    liveClass={lc}
                    status="upcoming"
                    onEdit={() => openEditModal(lc)}
                    onDelete={() => setDeleteConfirm(lc.id)}
                    onToggleLive={() => handleToggleLive(lc)}
                  />
                ))}
            </div>
          </div>
        )}

        {/* Past */}
        {past.length > 0 && (
          <div>
            <h3 className="text-xs font-bold text-muted-foreground mb-2 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Past Classes
            </h3>
            <div className="space-y-3 opacity-70">
              {past
                .sort(
                  (a, b) =>
                    new Date(b.scheduledDate).getTime() -
                    new Date(a.scheduledDate).getTime(),
                )
                .map((lc) => (
                  <ClassCard
                    key={lc.id}
                    liveClass={lc}
                    status="past"
                    onEdit={() => openEditModal(lc)}
                    onDelete={() => setDeleteConfirm(lc.id)}
                    onToggleLive={() => handleToggleLive(lc)}
                  />
                ))}
            </div>
          </div>
        )}

        {liveClasses.length === 0 && (
          <div className="text-center py-12">
            <Video className="w-10 h-10 text-muted-foreground/50 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">
              No live classes scheduled
            </p>
            <button
              type="button"
              onClick={openAddModal}
              className="mt-3 text-primary text-sm font-medium hover:underline"
            >
              Schedule your first class
            </button>
          </div>
        )}

        <div className="pb-4" />
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingClass ? "Edit Live Class" : "Schedule Live Class"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="lc-title"
            >
              Class Title *
            </label>
            <input
              id="lc-title"
              type="text"
              value={form.title}
              onChange={(e) =>
                setForm((p) => ({ ...p, title: e.target.value }))
              }
              placeholder="e.g. Physics Doubt Clearing Session"
              required
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="lc-subject"
            >
              Subject *
            </label>
            <select
              id="lc-subject"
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
              htmlFor="lc-desc"
            >
              Description
            </label>
            <textarea
              id="lc-desc"
              value={form.description}
              onChange={(e) =>
                setForm((p) => ({ ...p, description: e.target.value }))
              }
              placeholder="What will be covered in this session?"
              rows={2}
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="lc-link"
            >
              Meeting Link *
            </label>
            <input
              id="lc-link"
              type="url"
              value={form.meetingLink}
              onChange={(e) =>
                setForm((p) => ({ ...p, meetingLink: e.target.value }))
              }
              placeholder="https://meet.google.com/..."
              required
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                className="block text-xs font-semibold text-foreground mb-1.5"
                htmlFor="lc-date"
              >
                Date *
              </label>
              <input
                id="lc-date"
                type="date"
                value={form.date}
                onChange={(e) =>
                  setForm((p) => ({ ...p, date: e.target.value }))
                }
                required
                className="w-full px-3 py-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label
                className="block text-xs font-semibold text-foreground mb-1.5"
                htmlFor="lc-time"
              >
                Time *
              </label>
              <input
                id="lc-time"
                type="time"
                value={form.time}
                onChange={(e) =>
                  setForm((p) => ({ ...p, time: e.target.value }))
                }
                required
                className="w-full px-3 py-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="lc-duration"
            >
              Duration (minutes)
            </label>
            <input
              id="lc-duration"
              type="number"
              min={15}
              max={300}
              value={form.durationMinutes}
              onChange={(e) =>
                setForm((p) => ({ ...p, durationMinutes: e.target.value }))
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
              {editingClass ? "Save Changes" : "Schedule Class"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete confirm */}
      <Modal
        isOpen={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Live Class"
      >
        <p className="text-sm text-muted-foreground mb-6">
          Are you sure you want to delete this live class? This action cannot be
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
            onClick={() => deleteConfirm && handleDelete(deleteConfirm)}
            className="flex-1 py-3 rounded-xl bg-destructive text-destructive-foreground text-sm font-semibold hover:bg-destructive/90 transition-colors"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}

interface ClassCardProps {
  liveClass: LiveClass;
  status: "live" | "upcoming" | "past";
  onEdit: () => void;
  onDelete: () => void;
  onToggleLive: () => void;
}

function ClassCard({
  liveClass: lc,
  status,
  onEdit,
  onDelete,
  onToggleLive,
}: ClassCardProps) {
  return (
    <div
      className={`bg-card rounded-xl border p-4 ${
        status === "live"
          ? "border-destructive/40 bg-destructive/5"
          : "border-border"
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 flex-wrap">
          <SubjectBadge subject={lc.subject} size="sm" />
          {status === "live" && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-destructive/15 text-destructive text-[10px] font-bold">
              <Radio className="w-2.5 h-2.5" />
              LIVE
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            type="button"
            onClick={onEdit}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Edit"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            aria-label="Delete"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <h4 className="text-sm font-semibold text-foreground mb-1">{lc.title}</h4>
      {lc.description && (
        <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
          {lc.description}
        </p>
      )}

      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {formatDateTime(lc.scheduledDate)}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {lc.durationMinutes} min
        </span>
      </div>

      {lc.meetingLink && (
        <a
          href={lc.meetingLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
        >
          <ExternalLink className="w-3 h-3" />
          Meeting Link
        </a>
      )}

      {status !== "past" && (
        <div className="mt-3 pt-3 border-t border-border/50">
          <button
            type="button"
            onClick={onToggleLive}
            className={`w-full py-2 rounded-lg text-xs font-semibold transition-colors ${
              lc.isLiveNow
                ? "bg-destructive/15 text-destructive hover:bg-destructive/25"
                : "bg-success/15 text-success hover:bg-success/25"
            }`}
          >
            {lc.isLiveNow ? "End Live Session" : "Mark as LIVE NOW"}
          </button>
        </div>
      )}
    </div>
  );
}
