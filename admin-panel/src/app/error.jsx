"use client";

export default function Error({ error, reset }) {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-semibold">Something went wrong!</h2>

        <p className="mt-2 text-gray-500">
          {error?.message || "An unexpected error occurred."}
        </p>

        <button
          onClick={() => reset()}
          className="mt-6 rounded-lg bg-black px-5 py-3 text-white"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
