"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button, { buttonClass } from "../ui/Button";
import { login } from "../../services/auth.service";

const inputClass =
  "w-full rounded border border-neutral-300 px-4 py-3 outline-none focus:border-neutral-800";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = Object.fromEntries(new FormData(e.currentTarget));

    try {
      await login(form);
      router.push("/account");
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <h1 className="mb-8 text-2xl font-medium text-neutral-700">
        Welcome back
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          className={inputClass}
          type="email"
          name="email"
          placeholder="Email"
          aria-label="Email"
          required
        />
        <input
          className={inputClass}
          type="password"
          name="password"
          placeholder="Password"
          aria-label="Password"
          required
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <Button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>
      </form>

      <Link
        href="/forgot-password"
        className="mt-6 inline-block font-semibold text-blue-600"
      >
        Forgotten your password?
      </Link>

      <hr className="my-12 border-neutral-200" />

      <h2 className="mb-6 text-2xl font-medium text-neutral-700">
        I&apos;m new here
      </h2>
      <Link href="/register" className={buttonClass("outline")}>
        Register
      </Link>

      <div className="mt-12 flex justify-around text-sm text-blue-600">
        <a href="#">Privacy policy</a>
        <a href="#">Terms of use</a>
        <a href="#">Legal notice</a>
      </div>
    </div>
  );
}
