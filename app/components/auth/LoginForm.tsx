"use client";

import { FormEvent, useState } from "react";
import type { SafeUser } from "@/lib/auth";
import { getAuthApiPath } from "./apiPath";

interface LoginFormProps {
  onLogin: (user: SafeUser) => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(getAuthApiPath("/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to sign in.");
        return;
      }

      onLogin(data.user);
    } catch {
      setError("Unable to reach the sign-in service.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
    >
      <h1 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-[#1B2A49]">
        Sign in
      </h1>
      <p className="mt-2 font-[family-name:var(--font-roboto)] text-sm text-[#333333]">
        Use your Switchplay account to continue.
      </p>

      <label className="mt-6 block font-[family-name:var(--font-roboto)] text-sm font-medium text-[#333333]">
        Email
        <input
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-base outline-none focus:border-[#39A6A3] focus:ring-2 focus:ring-[#39A6A3]/20"
          required
        />
      </label>

      <label className="mt-4 block font-[family-name:var(--font-roboto)] text-sm font-medium text-[#333333]">
        Password
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2 text-base outline-none focus:border-[#39A6A3] focus:ring-2 focus:ring-[#39A6A3]/20"
          required
        />
      </label>

      {error ? (
        <p className="mt-4 rounded-md bg-red-50 px-3 py-2 font-[family-name:var(--font-roboto)] text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 w-full rounded-md bg-[#1B2A49] px-4 py-2 font-[family-name:var(--font-montserrat)] font-semibold text-white transition-colors hover:bg-[#26385d] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
