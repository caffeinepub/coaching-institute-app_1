import { Toaster } from "@/components/ui/sonner";
import React from "react";
import { useState } from "react";
import { AppShell } from "./components/layout/AppShell";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";
import { ThemeProvider } from "./context/ThemeContext";
import { AdminApp } from "./screens/admin/AdminApp";
import { LoginScreen } from "./screens/auth/LoginScreen";
import { RegisterScreen } from "./screens/auth/RegisterScreen";
import { StudentApp } from "./screens/student/StudentApp";

type AuthScreen = "login" | "register";

function AppContent() {
  const { currentUser } = useAuth();
  const [authScreen, setAuthScreen] = useState<AuthScreen>("login");

  if (currentUser?.role === "admin") {
    return <AdminApp />;
  }

  if (currentUser?.role === "student") {
    return <StudentApp />;
  }

  // Not logged in
  if (authScreen === "register") {
    return <RegisterScreen onBack={() => setAuthScreen("login")} />;
  }

  return <LoginScreen onGoRegister={() => setAuthScreen("register")} />;
}

export default function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <AuthProvider>
          <AppShell>
            <AppContent />
          </AppShell>
          <Toaster />
        </AuthProvider>
      </DataProvider>
    </ThemeProvider>
  );
}
