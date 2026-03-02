import { AnnouncementCard } from "@/components/layout/AnnouncementCard";
import { Modal } from "@/components/layout/Modal";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import { Plus } from "lucide-react";
import type React from "react";
import { useState } from "react";

type Priority = "high" | "medium" | "low";

type AnnForm = {
  title: string;
  content: string;
  priority: Priority;
};

const EMPTY_FORM: AnnForm = { title: "", content: "", priority: "medium" };

export function AdminAnnouncements() {
  const { announcements, addAnnouncement, deleteAnnouncement } = useData();
  const { currentUser } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<AnnForm>(EMPTY_FORM);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const sorted = [...announcements].sort((a, b) => {
    const pOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };
    return (pOrder[a.priority] ?? 1) - (pOrder[b.priority] ?? 1);
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAnnouncement({
      title: form.title.trim(),
      content: form.content.trim(),
      priority: form.priority,
      postedDate: new Date().toISOString().split("T")[0],
      postedBy: currentUser?.name ?? "Admin",
    });
    setForm(EMPTY_FORM);
    setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold font-display text-foreground">
            Announcements
          </h2>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Post
          </button>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {sorted.map((a) => (
          <AnnouncementCard
            key={a.id}
            announcement={a}
            showDelete
            onDelete={() => setDeleteConfirm(a.id)}
          />
        ))}
        {sorted.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-sm">
              No announcements yet
            </p>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="mt-3 text-primary text-sm font-medium hover:underline"
            >
              Post your first announcement
            </button>
          </div>
        )}
        <div className="pb-4" />
      </div>

      {/* Add Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Post Announcement"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="ann-title"
            >
              Title *
            </label>
            <input
              id="ann-title"
              type="text"
              value={form.title}
              onChange={(e) =>
                setForm((p) => ({ ...p, title: e.target.value }))
              }
              placeholder="Announcement title"
              required
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="ann-content"
            >
              Content *
            </label>
            <textarea
              id="ann-content"
              value={form.content}
              onChange={(e) =>
                setForm((p) => ({ ...p, content: e.target.value }))
              }
              placeholder="Write your announcement..."
              required
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="ann-priority"
            >
              Priority
            </label>
            <div className="flex gap-2">
              {(["high", "medium", "low"] as Priority[]).map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setForm((prev) => ({ ...prev, priority: p }))}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-semibold capitalize border-2 transition-all ${
                    form.priority === p
                      ? p === "high"
                        ? "border-destructive bg-destructive/10 text-destructive"
                        : p === "medium"
                          ? "border-warning bg-warning/10 text-warning"
                          : "border-success bg-success/10 text-success"
                      : "border-border text-muted-foreground hover:border-border/80"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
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
              Post Now
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete confirm */}
      <Modal
        isOpen={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Announcement"
      >
        <p className="text-sm text-muted-foreground mb-6">
          Are you sure you want to delete this announcement?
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
              if (deleteConfirm) deleteAnnouncement(deleteConfirm);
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
