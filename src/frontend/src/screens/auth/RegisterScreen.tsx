import { useData } from "@/context/DataContext";
import type { User } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { ArrowLeft, ChevronRight, GraduationCap } from "lucide-react";
import type React from "react";
import { useState } from "react";

interface RegisterScreenProps {
  onBack: () => void;
}

const GRADES = ["8th", "9th", "10th", "11th", "12th"];

export function RegisterScreen({ onBack }: RegisterScreenProps) {
  const { addStudent, students } = useData();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    grade: "10th",
    phone: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      setError("Please fill in all required fields.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    const exists = students.find(
      (s) => s.email.toLowerCase() === form.email.toLowerCase(),
    );
    if (exists) {
      setError("An account with this email already exists.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const newStudent: User = {
        id: `s${Date.now()}`,
        name: form.name.trim(),
        email: form.email.toLowerCase().trim(),
        role: "student",
        password: form.password,
        grade: form.grade,
        phone: form.phone,
        enrollmentDate: new Date().toISOString().split("T")[0],
        subjects: [],
      };
      addStudent(newStudent);
      setSuccess(true);
      setIsLoading(false);
    }, 800);
  };

  if (success) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-6 gap-6">
        <div className="w-20 h-20 rounded-full bg-success/15 flex items-center justify-center">
          <GraduationCap className="w-10 h-10 text-success" />
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold font-display text-foreground">
            Registration Successful!
          </h2>
          <p className="text-sm text-muted-foreground mt-2">
            Your account has been created. You can now login with your
            credentials.
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-border bg-card">
        <button
          type="button"
          onClick={onBack}
          className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
          aria-label="Go back"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base font-bold font-display text-foreground">
            Create Account
          </h1>
          <p className="text-xs text-muted-foreground">Student Registration</p>
        </div>
      </div>

      <div className="flex-1 px-6 py-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="reg-name"
            >
              Full Name *
            </label>
            <input
              id="reg-name"
              type="text"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
              autoComplete="name"
            />
          </div>

          {/* Email */}
          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="reg-email"
            >
              Email Address *
            </label>
            <input
              id="reg-email"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
              autoComplete="email"
            />
          </div>

          {/* Password */}
          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="reg-password"
            >
              Password *
            </label>
            <input
              id="reg-password"
              type="password"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              placeholder="Min. 6 characters"
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
              minLength={6}
              autoComplete="new-password"
            />
          </div>

          {/* Grade */}
          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="reg-grade"
            >
              Grade *
            </label>
            <select
              id="reg-grade"
              value={form.grade}
              onChange={(e) => update("grade", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {GRADES.map((g) => (
                <option key={g} value={g}>
                  {g} Grade
                </option>
              ))}
            </select>
          </div>

          {/* Phone */}
          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="reg-phone"
            >
              Phone Number
            </label>
            <input
              id="reg-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="10-digit mobile number"
              className={cn(
                "w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
              )}
              autoComplete="tel"
            />
          </div>

          {error && (
            <div className="bg-destructive/10 text-destructive text-xs rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Create Account
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-muted-foreground mt-4">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onBack}
            className="text-primary font-semibold hover:underline"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
