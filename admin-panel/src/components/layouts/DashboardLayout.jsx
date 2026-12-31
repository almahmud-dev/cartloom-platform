"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { navigation } from "../../constants/navigation";
import { useAuth } from "../../context/AuthContext";

export default function DashboardLayout({ children }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { can } = useAuth();

  const page = navigation.find((item) => pathname.startsWith(item.href));

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="hidden bg-indigo-950 md:block">
        <Sidebar />
      </div>

      {open && (
        <div className="fixed inset-0 z-10 flex md:hidden">
          <Sidebar onNavigate={() => setOpen(false)} />
          <button
            aria-label="Close menu"
            className="flex-1 bg-black/40"
            onClick={() => setOpen(false)}
          />
        </div>
      )}

      <div className="flex-1">
        <Header onMenuClick={() => setOpen(true)} />
        {can(page?.permission) ? (
          children
        ) : (
          <p className="p-8">Permission nai</p>
        )}
      </div>
    </div>
  );
}
