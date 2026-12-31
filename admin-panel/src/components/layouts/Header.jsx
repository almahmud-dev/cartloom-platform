"use client";

import { useAuth } from "../../context/AuthContext";

export default function Header({ onMenuClick }) {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center gap-4 border-b border-slate-200 bg-white px-4 py-3">
      <button onClick={onMenuClick} className="text-sm md:hidden">
        Menu
      </button>

      <input
        type="search"
        placeholder="Type to search..."
        className="hidden w-64 text-sm outline-none sm:block"
      />

      <div className="ml-auto flex items-center gap-3">
        <div className="text-right text-sm leading-tight">
          <p className="font-medium">{user.name}</p>
          <p className="text-xs capitalize text-slate-500">{user.role}</p>
        </div>
        <span className="flex size-9 items-center justify-center rounded-full bg-emerald-100 font-semibold uppercase text-emerald-700">
          {user.name[0]}
        </span>
        <button
          onClick={logout}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
