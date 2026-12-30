"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { logout, refresh } from "../../../services/auth.service";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    refresh()
      .then((res) => setUser(res.data.user))
      .catch(() => router.replace("/login"));
  }, [router]);

  async function handleLogout() {
    await logout();
    router.replace("/login");
  }

  if (!user) return <p className="p-8">Loading...</p>;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-medium">Hi, {user.name}</h1>
      <p className="mb-4">Role: {user.role}</p>
      <button onClick={handleLogout} className="underline">
        Logout
      </button>
    </main>
  );
}
