"use client";

import { ReactNode, useEffect, useState } from "react";
import LoginForm from "./LoginForm";
import type { SafeUser } from "@/lib/auth";
import { getAuthApiPath } from "./apiPath";

interface AuthGateProps {
  children: (props: { user: SafeUser; logout: () => Promise<void> }) => ReactNode;
}

export default function AuthGate({ children }: AuthGateProps) {
  const [user, setUser] = useState<SafeUser | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadSession() {
      try {
        const response = await fetch(getAuthApiPath("/me"), {
          cache: "no-store",
        });
        const data = await response.json();

        if (isMounted && response.ok) {
          setUser(data.user);
        }
      } catch {
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsCheckingSession(false);
        }
      }
    }

    loadSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const logout = async () => {
    await fetch(getAuthApiPath("/logout"), { method: "POST" });
    setUser(null);
  };

  if (isCheckingSession) {
    return (
      <main className="min-h-screen bg-[#F9F9F9] grid place-items-center px-6">
        <p className="font-[family-name:var(--font-roboto)] text-sm text-[#333333]">
          Checking session...
        </p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[#F9F9F9] grid place-items-center px-6">
        <LoginForm onLogin={setUser} />
      </main>
    );
  }

  return <>{children({ user, logout })}</>;
}
