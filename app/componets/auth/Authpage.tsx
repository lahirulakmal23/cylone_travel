"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import LoginForm from "../auth/Loginform";
import RegisterForm from "../auth/Registerform";
import type { AuthMode, LoginPayload, RegisterPayload } from "../auth/Types";
import authimage from "../../../public/images/sigiriya.jpg";


const BACKGROUND_IMAGE = "/images/auth-background.jpg"; // swap for your own coastal/travel photo

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const switchMode = (next: AuthMode) => {
    setError(null);
    setMode(next);
  };

  const handleLogin = async (payload: LoginPayload) => {
    setIsLoading(true);
    setError(null);
    try {
      // TODO: replace with your real auth call (fetch, NextAuth, Firebase, etc.)
      console.log("Login submitted:", payload);
      await new Promise((resolve) => setTimeout(resolve, 800)); // simulated delay

      router.push("/dashboard"); // redirect wherever a logged-in user should land
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (payload: RegisterPayload) => {
    setIsLoading(true);
    setError(null);
    try {
      // TODO: replace with your real registration call (fetch, NextAuth, Firebase, etc.)
      console.log("Register submitted:", payload);
      await new Promise((resolve) => setTimeout(resolve, 800)); // simulated delay

      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center overflow-hidden">
      {/* Fixed background — never changes between login/register */}
      <Image
        src={authimage}
        alt=""
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-12 px-6 py-16 lg:flex-row lg:items-center">
        {/* Brand / copy panel */}
        <div className="max-w-md text-center text-white lg:text-left">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-white/90">
            Travel
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-4xl font-bold leading-tight sm:text-5xl">
            Explore Horizons
          </h1>
          <p className="mt-4 text-base text-white/85">
            Where your dream destinations become reality.
          </p>
          <p className="mt-2 text-sm text-white/70">
            Embark on a journey where every corner of the world is within
            your reach.
          </p>
        </div>

        {/* Auth card */}
        <div className="w-full max-w-sm rounded-2xl border border-white/30 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
          {/* Both forms are stacked in the same grid cell so the card
              crossfades between them without a layout jump */}
          <div className="grid">
            <div
              className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                mode === "login" ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <LoginForm
                onSubmit={handleLogin}
                isLoading={isLoading && mode === "login"}
                error={mode === "login" ? error : null}
                onSwitchToRegister={() => switchMode("register")}
              />
            </div>

            <div
              className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                mode === "register" ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <RegisterForm
                onSubmit={handleRegister}
                isLoading={isLoading && mode === "register"}
                error={mode === "register" ? error : null}
                onSwitchToLogin={() => switchMode("login")}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}