
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";

import Button from "../ui/Button";
import { register } from "../../services/auth.service";

const inputClass =
  "w-full rounded border border-neutral-300 px-4 py-3 outline-none focus:border-neutral-800";

export default function RegisterForm() {
  const router = useRouter();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = Object.fromEntries(new FormData(e.currentTarget));

    try {
      await register(form);
      router.push("/account");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <h1 className="mb-8 text-2xl font-medium text-neutral-700">
        Create account
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          className={inputClass}
          name="name"
          placeholder="Name"
          aria-label="Name"
          minLength={2}
          required
        />

        <input
          className={inputClass}
          type="email"
          name="email"
          placeholder="Email"
          aria-label="Email"
          required
        />

        <div className="relative">
          <input
            className={`${inputClass} pr-12`}
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password (min 8)"
            aria-label="Password"
            minLength={8}
            required
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 transition-colors hover:text-neutral-800"
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
          >
            {showPassword ? (
              <FiEyeOff size={20} />
            ) : (
              <FiEye size={20} />
            )}
          </button>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <Button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Register"}
        </Button>
      </form>

      <p className="mt-6 text-neutral-600">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-blue-600">
          Login
        </Link>
      </p>
    </div>
  );
}
