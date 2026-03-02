import { SubjectBadge } from "@/components/layout/SubjectBadge";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";
import type { OnlineTest, TestAttempt } from "@/data/mockData";
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  XCircle,
} from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

type TestView = "list" | "taking" | "result";

interface TestResult {
  attempt: TestAttempt;
  test: OnlineTest;
}

export function StudentTests() {
  const { currentUser } = useAuth();
  const { tests, submitAttempt, getStudentAttempts } = useData();

  const [view, setView] = useState<TestView>("list");
  const [activeTest, setActiveTest] = useState<OnlineTest | null>(null);
  const [result, setResult] = useState<TestResult | null>(null);

  const studentId = currentUser?.id ?? "";
  const studentAttempts = getStudentAttempts(studentId);
  const attemptedTestIds = new Set(studentAttempts.map((a) => a.testId));

  const publishedTests = tests.filter((t) => t.status === "published");

  const handleStartTest = (test: OnlineTest) => {
    setActiveTest(test);
    setView("taking");
  };

  const handleTestSubmit = (answers: number[], score: number) => {
    if (!activeTest || !currentUser) return;

    const attempt: Omit<TestAttempt, "id"> = {
      testId: activeTest.id,
      studentId: currentUser.id,
      studentName: currentUser.name,
      answers,
      score,
      totalQuestions: activeTest.questions.length,
      submittedAt: new Date().toISOString(),
    };

    submitAttempt(attempt);
    setResult({
      attempt: { ...attempt, id: `ta-${Date.now()}` },
      test: activeTest,
    });
    setView("result");
    toast.success(
      `Test submitted! You scored ${score}/${activeTest.questions.length}`,
    );
  };

  const handleBackToList = () => {
    setView("list");
    setActiveTest(null);
    setResult(null);
  };

  if (view === "taking" && activeTest) {
    return (
      <TestTakingView
        test={activeTest}
        onSubmit={handleTestSubmit}
        onBack={handleBackToList}
      />
    );
  }

  if (view === "result" && result) {
    return <TestResultView result={result} onBack={handleBackToList} />;
  }

  // List view
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <h2 className="text-base font-bold font-display text-foreground flex items-center gap-2">
          <ClipboardList className="w-4 h-4 text-primary" />
          Online Tests
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          {publishedTests.length} test{publishedTests.length !== 1 ? "s" : ""}{" "}
          available
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {publishedTests.map((test) => {
          const attempted = attemptedTestIds.has(test.id);
          const attempt = studentAttempts.find((a) => a.testId === test.id);
          const pct = attempt
            ? Math.round((attempt.score / test.questions.length) * 100)
            : null;

          return (
            <div
              key={test.id}
              className="bg-card rounded-xl border border-border p-4"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <SubjectBadge subject={test.subject} size="sm" />
                {attempted && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/15 text-success text-[10px] font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    Completed
                  </span>
                )}
              </div>

              <h4 className="text-sm font-semibold text-foreground mb-1">
                {test.title}
              </h4>
              {test.description && (
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                  {test.description}
                </p>
              )}

              <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                <span className="flex items-center gap-1">
                  <ClipboardList className="w-3 h-3" />
                  {test.questions.length} questions
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {test.timeLimitMinutes} min
                </span>
              </div>

              {attempted && attempt ? (
                <div className="flex items-center justify-between bg-muted/50 rounded-xl p-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Your Score</p>
                    <p className="text-base font-bold text-foreground">
                      {attempt.score}/{test.questions.length}
                    </p>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-lg font-bold ${
                        pct && pct >= 80
                          ? "text-success"
                          : pct && pct >= 50
                            ? "text-warning"
                            : "text-destructive"
                      }`}
                    >
                      {pct}%
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(attempt.submittedAt).toLocaleDateString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                        },
                      )}
                    </p>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => handleStartTest(test)}
                  className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Start Test
                </button>
              )}
            </div>
          );
        })}

        {publishedTests.length === 0 && (
          <div className="text-center py-16">
            <ClipboardList className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm font-medium">
              No tests available
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Your teacher hasn't published any tests yet
            </p>
          </div>
        )}

        <div className="pb-4" />
      </div>
    </div>
  );
}

// ── Test Taking View ──────────────────────────────────────────────────
interface TestTakingViewProps {
  test: OnlineTest;
  onSubmit: (answers: number[], score: number) => void;
  onBack: () => void;
}

function TestTakingView({ test, onSubmit }: TestTakingViewProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    new Array(test.questions.length).fill(null),
  );
  const [timeLeft, setTimeLeft] = useState(test.timeLimitMinutes * 60);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasSubmitted = useRef(false);

  const handleSubmit = useCallback(() => {
    if (hasSubmitted.current) return;
    hasSubmitted.current = true;

    if (timerRef.current) clearInterval(timerRef.current);

    const finalAnswers = answers.map((a) => (a !== null ? a : 0));
    const score = finalAnswers.reduce((acc, ans, idx) => {
      return acc + (ans === test.questions[idx].correctOptionIndex ? 1 : 0);
    }, 0);

    onSubmit(finalAnswers, score);
  }, [answers, test.questions, onSubmit]);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          toast.warning("Time's up! Submitting your test...");
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [handleSubmit]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const question = test.questions[currentQ];
  const answeredCount = answers.filter((a) => a !== null).length;
  const progress = ((currentQ + 1) / test.questions.length) * 100;
  const isLowTime = timeLeft < 120; // < 2 minutes

  const selectAnswer = (optIdx: number) => {
    setAnswers((prev) => {
      const updated = [...prev];
      updated[currentQ] = optIdx;
      return updated;
    });
  };

  const goNext = () => {
    if (currentQ < test.questions.length - 1) {
      setCurrentQ(currentQ + 1);
    }
  };

  const goPrev = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
    }
  };

  const OPTION_LABELS = ["A", "B", "C", "D"];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-3 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <SubjectBadge subject={test.subject} size="sm" />
            <span className="text-xs font-semibold text-foreground truncate max-w-28">
              {test.title}
            </span>
          </div>
          <div
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
              isLowTime
                ? "bg-destructive/15 text-destructive"
                : "bg-muted text-muted-foreground"
            }`}
          >
            <Clock
              className={`w-3.5 h-3.5 ${isLowTime ? "animate-pulse" : ""}`}
            />
            {formatTime(timeLeft)}
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[10px] text-muted-foreground font-medium flex-shrink-0">
            {currentQ + 1}/{test.questions.length}
          </span>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-4">
          <p className="text-[10px] font-bold text-primary uppercase tracking-wide mb-2">
            Question {currentQ + 1} of {test.questions.length}
          </p>
          <p className="text-sm font-semibold text-foreground leading-relaxed">
            {question.text}
          </p>
        </div>

        {/* Options */}
        <div className="space-y-2.5">
          {question.options.map((opt) => {
            const oIdx = question.options.indexOf(opt);
            const isSelected = answers[currentQ] === oIdx;
            return (
              <button
                key={`${question.id}-${opt.slice(0, 10)}`}
                type="button"
                onClick={() => selectAnswer(oIdx)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 text-left transition-all ${
                  isSelected
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-primary/40 hover:bg-primary/5"
                }`}
              >
                <span
                  className={`flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-colors ${
                    isSelected
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {OPTION_LABELS[oIdx]}
                </span>
                <span
                  className={`text-sm ${isSelected ? "text-foreground font-medium" : "text-foreground"}`}
                >
                  {opt}
                </span>
              </button>
            );
          })}
        </div>

        {/* Question navigation dots */}
        <div className="mt-6">
          <p className="text-[10px] font-semibold text-muted-foreground mb-2">
            {answeredCount}/{test.questions.length} answered
          </p>
          <div className="flex flex-wrap gap-1.5">
            {test.questions.map((q, idx) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentQ(idx)}
                className={`w-7 h-7 rounded-lg text-[11px] font-bold transition-colors ${
                  idx === currentQ
                    ? "bg-primary text-primary-foreground"
                    : answers[idx] !== null
                      ? "bg-success/20 text-success"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="pb-4" />
      </div>

      {/* Bottom navigation */}
      <div className="flex-shrink-0 p-4 bg-background border-t border-border space-y-3">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={currentQ === 0}
            className="flex-1 py-3 rounded-xl border border-border text-sm font-semibold flex items-center justify-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>
          {currentQ < test.questions.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center gap-1 hover:bg-primary/90 transition-colors"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowSubmitConfirm(true)}
              className="flex-1 py-3 rounded-xl bg-success text-success-foreground text-sm font-semibold hover:bg-success/90 transition-colors"
            >
              Submit Test
            </button>
          )}
        </div>

        {currentQ === test.questions.length - 1 &&
          answeredCount < test.questions.length && (
            <p className="text-center text-xs text-warning flex items-center justify-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {test.questions.length - answeredCount} question
              {test.questions.length - answeredCount > 1 ? "s" : ""} unanswered
            </p>
          )}
      </div>

      {/* Submit confirm overlay */}
      {showSubmitConfirm && (
        <div className="absolute inset-0 bg-black/50 z-50 flex items-end">
          <div className="w-full bg-card rounded-t-3xl p-6 space-y-4">
            <h3 className="text-base font-bold font-display text-foreground">
              Submit Test?
            </h3>
            <div className="bg-muted/50 rounded-xl p-3 space-y-1">
              <p className="text-xs text-foreground">
                Answered:{" "}
                <span className="font-bold text-success">{answeredCount}</span>
              </p>
              <p className="text-xs text-foreground">
                Unanswered:{" "}
                <span
                  className={`font-bold ${answeredCount < test.questions.length ? "text-warning" : "text-success"}`}
                >
                  {test.questions.length - answeredCount}
                </span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                You cannot change your answers after submission.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="flex-1 py-3 rounded-xl border border-border text-sm font-semibold hover:bg-muted transition-colors"
              >
                Review Again
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSubmitConfirm(false);
                  handleSubmit();
                }}
                className="flex-1 py-3 rounded-xl bg-success text-success-foreground text-sm font-semibold hover:bg-success/90 transition-colors"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Test Result View ──────────────────────────────────────────────────
interface TestResultViewProps {
  result: TestResult;
  onBack: () => void;
}

function TestResultView({ result, onBack }: TestResultViewProps) {
  const { attempt, test } = result;
  const pct = Math.round((attempt.score / attempt.totalQuestions) * 100);

  const grade =
    pct >= 90
      ? { label: "Excellent!", color: "text-success" }
      : pct >= 70
        ? { label: "Good Job!", color: "text-primary" }
        : pct >= 50
          ? { label: "Keep Trying", color: "text-warning" }
          : { label: "Needs Improvement", color: "text-destructive" };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-3 pb-3 bg-background sticky top-0 z-10 border-b border-border/50">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-base font-bold font-display text-foreground">
            Test Results
          </h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Score card */}
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl border border-primary/20 p-5 text-center">
          <SubjectBadge subject={test.subject} size="sm" />
          <h3 className="text-sm font-semibold text-muted-foreground mt-2 mb-1">
            {test.title}
          </h3>

          <div className="my-4">
            <p className="text-5xl font-bold font-display text-foreground">
              {attempt.score}
              <span className="text-2xl text-muted-foreground">
                /{attempt.totalQuestions}
              </span>
            </p>
            <p className={`text-2xl font-bold mt-1 ${grade.color}`}>{pct}%</p>
            <p className={`text-sm font-semibold mt-1 ${grade.color}`}>
              {grade.label}
            </p>
          </div>

          <div className="flex justify-center gap-6 text-xs text-muted-foreground">
            <div className="text-center">
              <p className="text-base font-bold text-success">
                {attempt.score}
              </p>
              <p>Correct</p>
            </div>
            <div className="text-center">
              <p className="text-base font-bold text-destructive">
                {attempt.totalQuestions - attempt.score}
              </p>
              <p>Wrong</p>
            </div>
            <div className="text-center">
              <p className="text-base font-bold text-foreground">
                {attempt.totalQuestions}
              </p>
              <p>Total</p>
            </div>
          </div>
        </div>

        {/* Question review */}
        <div>
          <h3 className="text-sm font-bold text-foreground mb-3">
            Answer Review
          </h3>
          <div className="space-y-3">
            {test.questions.map((q, idx) => {
              const studentAnswer = attempt.answers[idx];
              const isCorrect = studentAnswer === q.correctOptionIndex;
              const OPTION_LABELS = ["A", "B", "C", "D"];

              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 ${
                    isCorrect
                      ? "border-success/30 bg-success/5"
                      : "border-destructive/30 bg-destructive/5"
                  }`}
                >
                  <div className="flex items-start gap-2 mb-2">
                    <div
                      className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                        isCorrect ? "bg-success" : "bg-destructive"
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-success-foreground" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-destructive-foreground" />
                      )}
                    </div>
                    <p className="text-xs font-semibold text-foreground leading-relaxed">
                      {idx + 1}. {q.text}
                    </p>
                  </div>

                  <div className="pl-7 space-y-1">
                    {q.options.map((opt, oIdx) => {
                      const isStudentChoice = studentAnswer === oIdx;
                      const isCorrectOpt = oIdx === q.correctOptionIndex;
                      return (
                        <p
                          key={`result-${q.id}-opt-${oIdx}`}
                          className={`text-xs flex items-center gap-1.5 ${
                            isCorrectOpt
                              ? "text-success font-semibold"
                              : isStudentChoice && !isCorrect
                                ? "text-destructive line-through"
                                : "text-muted-foreground"
                          }`}
                        >
                          <span className="font-bold">
                            {OPTION_LABELS[oIdx]}.
                          </span>
                          {opt}
                          {isCorrectOpt && " ✓"}
                          {isStudentChoice && !isCorrect && " (your answer)"}
                        </p>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          Back to Tests
        </button>

        <div className="pb-4" />
      </div>
    </div>
  );
}
