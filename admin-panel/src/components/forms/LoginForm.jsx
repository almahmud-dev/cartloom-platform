"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login } from "../../services/auth.service";

const inputClass =
  "w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-indigo-950";

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = Object.fromEntries(new FormData(e.currentTarget));

    try {
      await login(form);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-8 text-center">
        <h1 className="text-3xl text-slate-900">Login to your account</h1>
        <p className="mt-2 text-sm text-slate-500">
          Enter your details to login.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm text-slate-700">
          Email
          <input
            className={`${inputClass} mt-1`}
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />
        </label>

        <label className="block text-sm text-slate-700">
          Password
          <input
            className={`${inputClass} mt-1`}
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
            required
          />
        </label>

        <div className="flex justify-between text-sm text-slate-600">
          <button type="button" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Hide password" : "Show password"}
          </button>
          <Link href="/forgot-password">Forgot password?</Link>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-indigo-950 py-2.5 text-white hover:bg-indigo-900 disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}
