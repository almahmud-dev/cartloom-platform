"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "../../constants/navigation";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar({ onNavigate }) {
  const pathname = usePathname();
  const { can } = useAuth();

  const items = navigation.filter((item) => can(item.permission));
  const groups = [...new Set(items.map((item) => item.group))];

  return (
    <aside className="h-full w-60 overflow-y-auto bg-[#1b1c2e] p-4 text-slate-300">
      <p className="mb-6 text-xl font-bold text-white">
        Cart<span className="text-emerald-400">Loom</span>
      </p>

      {groups.map((group) => (
        <div key={group} className="mb-4">
          <p className="mb-1 px-3 text-[11px] uppercase text-slate-500">
            {group}
          </p>

          {items
            .filter((item) => item.group === group)
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`block rounded-lg px-3 py-2 text-sm ${
                  pathname.startsWith(item.href)
                    ? "bg-white/5 text-emerald-400"
                    : "hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
        </div>
      ))}
    </aside>
  );
}
