"use client";

import { useState } from "react";
import type { RegisterPayload } from "../auth/Types";

const inputClass =
  "w-full rounded-md border border-white/40 bg-white/20 px-3.5 py-2.5 text-sm text-white placeholder-white/70 backdrop-blur-sm focus:border-white focus:outline-none focus:ring-1 focus:ring-white";

interface RegisterFormProps {
  onSubmit: (payload: RegisterPayload) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  onSwitchToLogin: () => void;
}

export default function RegisterForm({
  onSubmit,
  isLoading,
  error,
  onSwitchToLogin,
}: RegisterFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setLocalError("Passwords do not match.");
      return;
    }
    setLocalError(null);
    onSubmit({ name, email, password, confirmPassword });
  };

  const displayError = localError ?? error;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor="register-name" className="mb-1.5 block text-xs font-medium text-white/90">
          Full Name
        </label>
        <input
          id="register-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="register-email" className="mb-1.5 block text-xs font-medium text-white/90">
          Email
        </label>
        <input
          id="register-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="register-password" className="mb-1.5 block text-xs font-medium text-white/90">
          Password
        </label>
        <input
          id="register-password"
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Create a password"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="register-confirm-password" className="mb-1.5 block text-xs font-medium text-white/90">
          Confirm Password
        </label>
        <input
          id="register-confirm-password"
          type="password"
          required
          minLength={8}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Re-enter your password"
          className={inputClass}
        />
      </div>

      {displayError && <p className="text-xs font-medium text-red-200">{displayError}</p>}

      <button
        type="submit"
        disabled={isLoading}
        className="mt-1 rounded-md bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Creating account…" : "Create Account"}
      </button>

      <p className="mt-2 text-center text-xs text-white/80">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="font-semibold text-white underline underline-offset-2 hover:text-blue-200"
        >
          Sign In
        </button>
      </p>
    </form>
  );
}