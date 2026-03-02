import { useAuth } from "@/context/AuthContext";
import { ALL_USERS } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { ChevronRight, Eye, EyeOff, GraduationCap } from "lucide-react";
import type React from "react";
import { useState } from "react";

interface LoginScreenProps {
  onGoRegister: () => void;
}

export function LoginScreen({ onGoRegister }: LoginScreenProps) {
  const { login } = useAuth();
  const [role, setRole] = useState<"student" | "admin">("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const DEMO = {
    student: { email: "priya@student.com", password: "student123" },
    admin: { email: "admin@institute.com", password: "admin123" },
  };

  const fillDemo = () => {
    setEmail(DEMO[role].email);
    setPassword(DEMO[role].password);
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    setTimeout(() => {
      const user = ALL_USERS.find(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password &&
          u.role === role,
      );
      if (user) {
        login(user);
      } else {
        setError("Invalid email or password. Please try again.");
      }
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="flex-1 flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-[oklch(0.54_0.22_262)] px-6 pt-12 pb-10 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 w-32 h-32 rounded-full border-4 border-white" />
          <div className="absolute bottom-4 left-4 w-20 h-20 rounded-full border-2 border-white" />
          <div className="absolute top-1/2 left-1/3 w-16 h-16 rounded-full border-2 border-white" />
        </div>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/30">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-xl font-bold font-display text-white leading-tight">
            Excellence Coaching
          </h1>
          <p className="text-white/70 text-sm mt-1">Institute</p>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 px-6 py-6">
        {/* Role tabs */}
        <div className="flex bg-muted rounded-xl p-1 mb-6">
          {(["student", "admin"] as const).map((r) => (
            <button
              type="button"
              key={r}
              onClick={() => {
                setRole(r);
                setEmail("");
                setPassword("");
                setError("");
              }}
              className={cn(
                "flex-1 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all",
                role === r
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {r === "student" ? "Student" : "Admin"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="email"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder={
                role === "admin" ? "admin@institute.com" : "your@email.com"
              }
              className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
              required
              autoComplete="email"
            />
          </div>

          <div>
            <label
              className="block text-xs font-semibold text-foreground mb-1.5"
              htmlFor="password"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow pr-11"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-destructive/10 text-destructive text-xs rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Sign In
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Demo credentials */}
        <div className="mt-4 bg-secondary/80 rounded-xl p-3 border border-border">
          <p className="text-xs text-secondary-foreground font-semibold mb-1">
            Demo Credentials ({role})
          </p>
          <p className="text-[11px] text-muted-foreground">
            Email:{" "}
            <span className="font-mono text-foreground">
              {DEMO[role].email}
            </span>
          </p>
          <p className="text-[11px] text-muted-foreground">
            Password:{" "}
            <span className="font-mono text-foreground">
              {DEMO[role].password}
            </span>
          </p>
          <button
            type="button"
            onClick={fillDemo}
            className="mt-2 text-xs text-primary font-semibold hover:underline"
          >
            Auto-fill →
          </button>
        </div>

        {/* Register link */}
        {role === "student" && (
          <p className="text-center text-xs text-muted-foreground mt-4">
            New student?{" "}
            <button
              type="button"
              onClick={onGoRegister}
              className="text-primary font-semibold hover:underline"
            >
              Register here
            </button>
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 pb-6 text-center">
        <p className="text-[11px] text-muted-foreground">
          © {new Date().getFullYear()}. Built with ♥ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
