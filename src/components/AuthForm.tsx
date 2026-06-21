"use client";

import { useState, FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

interface AuthFormProps {
  onAuthSuccess: () => void;
}

export default function AuthForm({ onAuthSuccess }: AuthFormProps) {
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const supabase = createClient();

    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: name } },
        });
        if (error) throw error;
        setMessage(
          "Check your email for a confirmation link. You can close this window."
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        onAuthSuccess();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }

  function toggleMode() {
    setMode((m) => (m === "login" ? "signup" : "login"));
    setError("");
    setMessage("");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Fashion AI</h1>
          <p className="text-gray-500 mt-2 text-sm">
            {mode === "signup"
              ? "Create an account to get started"
              : "Sign in to your account"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-full border border-gray-300 px-5 py-3 text-sm outline-none focus:border-black transition-colors"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-full border border-gray-300 px-5 py-3 text-sm outline-none focus:border-black transition-colors"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full rounded-full border border-gray-300 px-5 py-3 text-sm outline-none focus:border-black transition-colors"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-black text-white text-sm font-medium py-3 transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-80"
          >
            {loading
              ? "Please wait..."
              : mode === "signup"
                ? "Create Account"
                : "Sign In"}
          </button>
        </form>

        {error && (
          <p className="mt-4 text-sm text-red-600 text-center">{error}</p>
        )}

        {message && (
          <p className="mt-4 text-sm text-green-600 text-center">{message}</p>
        )}

        <p className="mt-6 text-center text-sm text-gray-500">
          {mode === "signup" ? "Already have an account?" : "No account?"}
          <button
            type="button"
            onClick={toggleMode}
            className="ml-1 text-black underline underline-offset-2 hover:no-underline"
          >
            {mode === "signup" ? "Sign In" : "Create one"}
          </button>
        </p>
      </div>
    </div>
  );
}
