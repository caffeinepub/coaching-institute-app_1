import { Modal } from "@/components/layout/Modal";
import { SubjectBadge } from "@/components/layout/SubjectBadge";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import type { OnlineTest, Question } from "@/data/mockData";
import { SUBJECTS } from "@/data/mockData";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Edit2,
  Eye,
  Minus,
  Plus,
  Trash2,
  XCircle,
} from "lucide-react";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";

type TestForm = {
  title: string;
  subject: string;
  description: string;
  timeLimitMinutes: string;
  questions: QuestionForm[];
};

type QuestionForm = {
  _uid: string;
  text: string;
  options: [string, string, string, string];
  correctOptionIndex: number;
};

function makeEmptyQuestion(): QuestionForm {
  return {
    _uid: `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    text: "",
    options: ["", "", "", ""],
    correctOptionIndex: 0,
  };
}

function makeEmptyTestForm(): TestForm {
  return {
    title: "",
    subject: "Physics",
    description: "",
    timeLimitMinutes: "20",
    questions: [makeEmptyQuestion()],
  };
}

function statusColor(status: string) {
  if (status === "published") return "bg-success/15 text-success";
  if (status === "closed") return "bg-muted text-muted-foreground";
  return "bg-warning/15 text-warning";
}

function statusLabel(status: string) {
  if (status === "published") return "Published";
  if (status === "closed") return "Closed";
  return "Draft";
}

export function AdminTests() {
  const { currentUser } = useAuth();
  const {
    tests,
    addTest,
    updateTest,
    deleteTest,
    publishTest,
    closeTest,
    getTestAttempts,
  } = useData();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTest, setEditingTest] = useState<OnlineTest | null>(null);
  const [form, setForm] = useState<TestForm>(makeEmptyTestForm);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [viewResultsTest, setViewResultsTest] = useState<OnlineTest | null>(
    null,
  );
  const [expandedTest, setExpandedTest] = useState<string | null>(null);

  const openAddForm = () => {
    setEditingTest(null);
    setForm(makeEmptyTestForm());
    setIsFormOpen(true);
  };

  const openEditForm = (test: OnlineTest) => {
    setEditingTest(test);
    setForm({
      title: test.title,
      subject: test.subject,
      description: test.description,
      timeLimitMinutes: test.timeLimitMinutes.toString(),
      questions: test.questions.map((q) => ({
        _uid: q.id,
        text: q.text,
        options: [
          q.options[0] ?? "",
          q.options[1] ?? "",
          q.options[2] ?? "",
          q.options[3] ?? "",
        ] as [string, string, string, string],
        correctOptionIndex: q.correctOptionIndex,
      })),
    });
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.questions.length === 0) {
      toast.error("Add at least one question");
      return;
    }
    for (let i = 0; i < form.questions.length; i++) {
      const q = form.questions[i];
      if (!q.text.trim()) {
        toast.error(`Question ${i + 1} text is required`);
        return;
      }
      if (q.options.some((o) => !o.trim())) {
        toast.error(`All 4 options required for Question ${i + 1}`);
        return;
      }
    }

    const questions: Question[] = form.questions.map((q, idx) => ({
      id: `q-${Date.now()}-${idx}`,
      text: q.text.trim(),
      options: q.options.map((o) => o.trim()),
      correctOptionIndex: q.correctOptionIndex,
    }));

    const testData = {
      title: form.title.trim(),
      subject: form.subject,
      description: form.description.trim(),
      timeLimitMinutes: Number(form.timeLimitMinutes) || 20,
      questions,
      status: "draft" as const,
      createdBy: currentUser?.name ?? "Admin",
      createdAt: new Date().toISOString(),
    };

    if (editingTest) {
      updateTest({ ...editingTest, ...testData, status: editingTest.status });
      toast.success("Test updated successfully");
    } else {
      addTest(testData);
      toast.success("Test created as draft");
    }
    setIsFormOpen(false);
  };

  const handlePublish = (test: OnlineTest) => {
    publishTest(test.id);
    toast.success("Test published! Students can now take it.");
  };

  const handleClose = (test: OnlineTest) => {
    closeTest(test.id);
    toast.success("Test closed");
  };

  const handleDelete = (id: string) => {
    deleteTest(id);
    setDeleteConfirm(null);
    toast.success("Test deleted");
  };

  const addQuestion = () => {
    setForm((p) => ({
      ...p,
      questions: [...p.questions, makeEmptyQuestion()],
    }));
  };

  const removeQuestion = (idx: number) => {
    setForm((p) => ({
      ...p,
      questions: p.questions.filter((_, i) => i !== idx),
    }));
  };

  const updateQuestion = (idx: number, updates: Partial<QuestionForm>) => {
    setForm((p) => ({
      ...p,
      questions: p.questions.map((q, i) =>
        i === idx ? { ...q, ...updates } : q,
      ),
    }));
  };

  const updateOption = (qIdx: number, oIdx: number, value: string) => {
    setForm((p) => ({
      ...p,
      questions: p.questions.map((q, i) => {
        if (i !== qIdx) return q;
        const newOptions = [...q.options] as [string, string, string, string];
        newOptions[oIdx] = value;
        return { ...q, options: newOptions };
      }),
    }));
  };

  if (isFormOpen) {
    return (
      <TestForm
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
        onCancel={() => setIsFormOpen(false)}
        isEditing={!!editingTest}
        addQuestion={addQuestion}
        removeQuestion={removeQuestion}
        updateQuestion={updateQuestion}
        updateOption={updateOption}
      />
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold font-display text-foreground flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-primary" />
              Online Tests
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {tests.length} test{tests.length !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={openAddForm}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Create Test
          </button>
        </div>
      </div>

      {/* Tests list */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {tests.map((test) => {
          const attempts = getTestAttempts(test.id);
          const isExpanded = expandedTest === test.id;
          return (
            <div
              key={test.id}
              className="bg-card rounded-xl border border-border overflow-hidden"
            >
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <SubjectBadge subject={test.subject} size="sm" />
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusColor(test.status)}`}
                    >
                      {statusLabel(test.status)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {test.status !== "closed" && (
                      <button
                        type="button"
                        onClick={() => openEditForm(test)}
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        aria-label="Edit"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setDeleteConfirm(test.id)}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h4 className="text-sm font-semibold text-foreground mb-1">
                  {test.title}
                </h4>
                {test.description && (
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                    {test.description}
                  </p>
                )}

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{test.questions.length} questions</span>
                  <span>{test.timeLimitMinutes} min</span>
                  <span>{attempts.length} attempts</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-3">
                  {test.status === "draft" && (
                    <button
                      type="button"
                      onClick={() => handlePublish(test)}
                      className="flex-1 py-2 rounded-lg bg-success/15 text-success text-xs font-semibold hover:bg-success/25 transition-colors flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Publish
                    </button>
                  )}
                  {test.status === "published" && (
                    <button
                      type="button"
                      onClick={() => handleClose(test)}
                      className="flex-1 py-2 rounded-lg bg-muted text-muted-foreground text-xs font-semibold hover:bg-muted/80 transition-colors flex items-center justify-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Close Test
                    </button>
                  )}
                  {attempts.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setViewResultsTest(test)}
                      className="flex-1 py-2 rounded-lg bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors flex items-center justify-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View Results ({attempts.length})
                    </button>
                  )}
                </div>

                {/* Toggle questions preview */}
                <button
                  type="button"
                  onClick={() => setExpandedTest(isExpanded ? null : test.id)}
                  className="mt-2 w-full flex items-center justify-center gap-1 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {isExpanded ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5" />
                      Hide Questions
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3.5 h-3.5" />
                      Preview Questions
                    </>
                  )}
                </button>
              </div>

              {/* Questions preview */}
              {isExpanded && (
                <div className="border-t border-border/50 px-4 py-3 space-y-3 bg-muted/30">
                  {test.questions.map((q, idx) => (
                    <div key={q.id} className="text-xs">
                      <p className="font-medium text-foreground mb-1">
                        {idx + 1}. {q.text}
                      </p>
                      <div className="space-y-0.5 pl-3">
                        {q.options.map((opt, oi) => (
                          <p
                            key={`preview-${q.id}-${oi}`}
                            className={
                              oi === q.correctOptionIndex
                                ? "text-success font-semibold"
                                : "text-muted-foreground"
                            }
                          >
                            {String.fromCharCode(65 + oi)}. {opt}
                            {oi === q.correctOptionIndex && " ✓"}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {tests.length === 0 && (
          <div className="text-center py-12">
            <ClipboardList className="w-10 h-10 text-muted-foreground/50 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">
              No tests created yet
            </p>
            <button
              type="button"
              onClick={openAddForm}
              className="mt-3 text-primary text-sm font-medium hover:underline"
            >
              Create your first test
            </button>
          </div>
        )}

        <div className="pb-4" />
      </div>

      {/* Delete confirm */}
      <Modal
        isOpen={deleteConfirm !== null}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Test"
      >
        <p className="text-sm text-muted-foreground mb-6">
          Are you sure you want to delete this test? All attempt data will also
          be lost.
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

      {/* Results Modal */}
      <Modal
        isOpen={viewResultsTest !== null}
        onClose={() => setViewResultsTest(null)}
        title={`Results: ${viewResultsTest?.title ?? ""}`}
      >
        {viewResultsTest && (
          <ResultsView
            test={viewResultsTest}
            attempts={getTestAttempts(viewResultsTest.id)}
          />
        )}
      </Modal>
    </div>
  );
}

// ── Test Form Component ────────────────────────────────────────────────
interface TestFormProps {
  form: TestForm;
  setForm: React.Dispatch<React.SetStateAction<TestForm>>;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
  isEditing: boolean;
  addQuestion: () => void;
  removeQuestion: (idx: number) => void;
  updateQuestion: (idx: number, updates: Partial<QuestionForm>) => void;
  updateOption: (qIdx: number, oIdx: number, value: string) => void;
}

function TestForm({
  form,
  setForm,
  onSubmit,
  onCancel,
  isEditing,
  addQuestion,
  removeQuestion,
  updateQuestion,
  updateOption,
}: TestFormProps) {
  const OPTION_LABELS = ["A", "B", "C", "D"];

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold font-display text-foreground">
            {isEditing ? "Edit Test" : "Create Test"}
          </h2>
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-2 rounded-xl border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>

      <form
        onSubmit={onSubmit}
        className="flex-1 overflow-y-auto p-4 space-y-4"
      >
        {/* Basic info */}
        <div className="bg-card rounded-xl border border-border p-4 space-y-4">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
            Test Details
          </h3>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="test-title"
            >
              Test Title *
            </label>
            <input
              id="test-title"
              type="text"
              value={form.title}
              onChange={(e) =>
                setForm((p) => ({ ...p, title: e.target.value }))
              }
              placeholder="e.g. Physics Chapter 3 MCQ"
              required
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                className="block text-xs font-semibold text-foreground mb-1.5"
                htmlFor="test-subject"
              >
                Subject *
              </label>
              <select
                id="test-subject"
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
                htmlFor="test-time"
              >
                Time Limit (min) *
              </label>
              <input
                id="test-time"
                type="number"
                min={5}
                max={180}
                value={form.timeLimitMinutes}
                onChange={(e) =>
                  setForm((p) => ({ ...p, timeLimitMinutes: e.target.value }))
                }
                required
                className="w-full px-3 py-3 rounded-xl border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="test-desc"
            >
              Description
            </label>
            <textarea
              id="test-desc"
              value={form.description}
              onChange={(e) =>
                setForm((p) => ({ ...p, description: e.target.value }))
              }
              placeholder="What topics does this test cover?"
              rows={2}
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-foreground">
              Questions ({form.questions.length})
            </h3>
          </div>

          {form.questions.map((q, qIdx) => (
            <div
              key={q._uid}
              className="bg-card rounded-xl border border-border p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-primary">
                  Question {qIdx + 1}
                </span>
                {form.questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeQuestion(qIdx)}
                    className="p-1 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <textarea
                value={q.text}
                onChange={(e) => updateQuestion(qIdx, { text: e.target.value })}
                placeholder="Enter question text..."
                rows={2}
                className="w-full px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />

              <div className="space-y-2">
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">
                  Options (select correct answer)
                </p>
                {q.options.map((opt) => {
                  const oIdx = q.options.indexOf(opt);
                  return (
                    <div
                      key={`${q._uid}-opt-${oIdx}`}
                      className="flex items-center gap-2"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          updateQuestion(qIdx, { correctOptionIndex: oIdx })
                        }
                        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[10px] font-bold transition-colors ${
                          q.correctOptionIndex === oIdx
                            ? "bg-success border-success text-success-foreground"
                            : "border-border text-muted-foreground"
                        }`}
                      >
                        {OPTION_LABELS[oIdx]}
                      </button>
                      <input
                        type="text"
                        value={opt}
                        onChange={(e) =>
                          updateOption(qIdx, oIdx, e.target.value)
                        }
                        placeholder={`Option ${OPTION_LABELS[oIdx]}`}
                        className="flex-1 px-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addQuestion}
            className="w-full py-3 rounded-xl border-2 border-dashed border-border text-sm font-medium text-muted-foreground hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Question
          </button>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          {isEditing ? "Save Changes" : "Create Test (Draft)"}
        </button>

        <div className="pb-4" />
      </form>
    </div>
  );
}

// ── Results View Component ─────────────────────────────────────────────
interface ResultsViewProps {
  test: OnlineTest;
  attempts: ReturnType<ReturnType<typeof useData>["getTestAttempts"]>;
}

function ResultsView({ test, attempts }: ResultsViewProps) {
  if (attempts.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-4">
        No attempts yet.
      </p>
    );
  }

  const sorted = [...attempts].sort(
    (a, b) =>
      new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime(),
  );

  return (
    <div className="space-y-3 max-h-64 overflow-y-auto">
      <div className="grid grid-cols-3 gap-2 pb-2 border-b border-border">
        <p className="text-xs font-bold text-muted-foreground">Student</p>
        <p className="text-xs font-bold text-muted-foreground text-center">
          Score
        </p>
        <p className="text-xs font-bold text-muted-foreground text-right">
          Date
        </p>
      </div>
      {sorted.map((attempt) => {
        const pct = Math.round((attempt.score / test.questions.length) * 100);
        return (
          <div key={attempt.id} className="grid grid-cols-3 gap-2 items-center">
            <p className="text-xs font-medium text-foreground truncate">
              {attempt.studentName}
            </p>
            <div className="flex flex-col items-center">
              <p className="text-xs font-bold text-foreground">
                {attempt.score}/{test.questions.length}
              </p>
              <p
                className={`text-[10px] font-semibold ${
                  pct >= 80
                    ? "text-success"
                    : pct >= 50
                      ? "text-warning"
                      : "text-destructive"
                }`}
              >
                {pct}%
              </p>
            </div>
            <p className="text-[10px] text-muted-foreground text-right">
              {new Date(attempt.submittedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
              })}
            </p>
          </div>
        );
      })}
    </div>
  );
}
