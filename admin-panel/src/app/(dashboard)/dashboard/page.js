"use client";

import { useEffect, useState } from "react";
import { getCategories } from "../../../services/category.service";
import { useAuth } from "../../../context/AuthContext";

const cards = [
  {
    label: "Total Earning",
    value: "৳ 0",
    color: "bg-emerald-50",
    permission: "reports",
  },
  { label: "Categories", key: "categories", color: "bg-yellow-50" },
  { label: "Total Products", value: 0, color: "bg-orange-50" },
  { label: "In Stock", value: 0, color: "bg-teal-50" },
  { label: "Out of Stock", value: 0, color: "bg-rose-50" },
  { label: "Waiting for Confirmation", value: 0, color: "bg-amber-50" },
  { label: "Processing Orders", value: 0, color: "bg-sky-50" },
  { label: "Ready for Delivery", value: 0, color: "bg-lime-50" },
  { label: "Delivered Orders", value: 0, color: "bg-cyan-50" },
  {
    label: "Refunded",
    value: "৳ 0",
    color: "bg-orange-50",
    permission: "payments",
  },
];

function Panel({ title, children }) {
  return (
    <section className="rounded-xl border border-slate-100 bg-white p-4">
      <h2 className="mb-4 font-medium">{title}</h2>
      <div className="flex h-48 items-center justify-center text-sm text-slate-400">
        {children}
      </div>
    </section>
  );
}

export default function DashboardPage() {
  const { can } = useAuth();
  const [counts, setCounts] = useState({ categories: "..." });

  useEffect(() => {
    getCategories()
      .then((res) => setCounts({ categories: res.data.length }))
      .catch(() => setCounts({ categories: "-" }));
  }, []);

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {cards
          .filter((card) => can(card.permission))
          .map((card) => (
            <div key={card.label} className={`rounded-xl p-4 ${card.color}`}>
              <p className="text-2xl font-semibold">
                {card.key ? counts[card.key] : card.value}
              </p>
              <p className="text-xs text-slate-500">{card.label}</p>
            </div>
          ))}
      </div>

      {can("reports") && <Panel title="Earnings">No sales yet</Panel>}

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Top Selling Products">No data yet</Panel>
        <Panel title="Top Rated Products">No data yet</Panel>
      </div>
    </main>
  );
}
