"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "../../constants/navigation";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar({ onNavigate }) {
  const pathname = usePathname();
  const { can } = useAuth();

  return (
    <aside className="h-full w-60 bg-indigo-950 p-4 text-white">
      <p className="mb-6 text-xl font-semibold">CartLoom</p>

      <nav className="space-y-1">
        {navigation
          .filter((item) => can(item.permission))
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`block rounded px-3 py-2 text-sm ${
                pathname.startsWith(item.href)
                  ? "bg-white/15"
                  : "hover:bg-white/10"
              }`}
            >
              {item.label}
            </Link>
          ))}
      </nav>
    </aside>
  );
}
