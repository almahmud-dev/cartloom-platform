"use client";

import { useAuth } from "../../../context/AuthContext";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-medium">Welcome, {user.name}</h1>
    </main>
  );
}
