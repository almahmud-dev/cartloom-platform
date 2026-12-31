"use client";

import { useAuth } from "../../context/AuthContext";

export default function Header({ onMenuClick }) {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
      <button onClick={onMenuClick} className="text-sm md:invisible">
        Menu
      </button>

      <div className="flex items-center gap-4 text-sm">
        <span>
          {user.name} ({user.role})
        </span>
        <button
          onClick={logout}
          className="rounded border border-slate-300 px-3 py-1"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
