"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  deleteProduct,
  getProducts,
  updateProduct,
} from "../../../services/product.service";

export default function ProductsPage() {
  const [result, setResult] = useState({ items: [], pages: 1 });
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts({ search, page, limit: 10 })
      .then((res) => setResult(res.data))
      .catch((err) => setError(err.message));
  }, [search, page, reload]);

  async function run(action) {
    setError("");
    try {
      await action();
      setReload((n) => n + 1);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Products</h1>
        <Link
          href="/products/create"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white"
        >
          Add product
        </Link>
      </div>

      <input
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
        placeholder="Search by name"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <ul className="divide-y divide-slate-100 rounded-xl bg-white px-4">
        {result.items.map((p) => (
          <li key={p._id} className="flex items-center gap-3 py-3 text-sm">
            {p.images[0] && (
              <img
                src={p.images[0].url}
                alt=""
                className="size-10 rounded object-cover"
              />
            )}
            <div className="flex-1">
              <p className="font-medium">{p.name}</p>
              <p className="text-slate-500">
                {p.category?.name} | ৳ {p.minPrice} | Stock: {p.totalStock}
              </p>
            </div>
            <button
              onClick={() =>
                run(() => updateProduct(p._id, { isActive: !p.isActive }))
              }
              className={p.isActive ? "text-emerald-600" : "text-slate-400"}
            >
              {p.isActive ? "Active" : "Inactive"}
            </button>
            <Link href={`/products/${p._id}`} className="underline">
              Edit
            </Link>
            <button
              onClick={() =>
                window.confirm(`"${p.name}" delete korbe?`) &&
                run(() => deleteProduct(p._id))
              }
              className="text-red-600 underline"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3 text-sm">
        <button
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
          className="disabled:opacity-40"
        >
          Previous
        </button>
        <span>
          {page} / {result.pages || 1}
        </span>
        <button
          disabled={page >= result.pages}
          onClick={() => setPage(page + 1)}
          className="disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </main>
  );
}
