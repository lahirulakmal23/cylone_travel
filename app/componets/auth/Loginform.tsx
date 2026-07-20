"use client";

import { useState } from "react";
import type { LoginPayload } from "../auth/Types";

const inputClass =
  "w-full rounded-md border border-white/40 bg-white/20 px-3.5 py-2.5 text-sm text-white placeholder-white/70 backdrop-blur-sm focus:border-white focus:outline-none focus:ring-1 focus:ring-white";

interface LoginFormProps {
  onSubmit: (payload: LoginPayload) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  onSwitchToRegister: () => void;
}

export default function LoginForm({
  onSubmit,
  isLoading,
  error,
  onSwitchToRegister,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ email, password });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor="login-email" className="mb-1.5 block text-xs font-medium text-white/90">
          Email
        </label>
        <input
          id="login-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className={inputClass}
        />
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="login-password" className="text-xs font-medium text-white/90">
            Password
          </label>
          <a href="/forgot-password" className="text-xs text-white/80 hover:text-white hover:underline">
            Forgot password?
          </a>
        </div>
        <input
          id="login-password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className={inputClass}
        />
      </div>

      {error && <p className="text-xs font-medium text-red-200">{error}</p>}

      <button
        type="submit"
        disabled={isLoading}
        className="mt-1 rounded-md bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Signing in…" : "Sign In"}
      </button>

      <p className="mt-2 text-center text-xs text-white/80">
        Are you new?
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="font-semibold text-white underline underline-offset-2 hover:text-blue-200"
        >
          Create an Account
        </button>
      </p>
    </form>
  );
}