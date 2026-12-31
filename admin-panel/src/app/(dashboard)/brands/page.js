"use client";

import { useEffect, useState } from "react";
import {
  createBrand,
  deleteBrand,
  getBrands,
  updateBrand,
} from "../../../services/brand.service";

export default function BrandsPage() {
  const [brands, setBrands] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getBrands()
      .then((res) => setBrands(res.data))
      .catch((err) => setError(err.message));
  }, []);

  async function run(action) {
    setError("");
    try {
      await action();
      const res = await getBrands();
      setBrands(res.data);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  function resetForm() {
    setName("");
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const saved = await run(() =>
      editingId ? updateBrand(editingId, { name }) : createBrand({ name }),
    );
    if (saved) resetForm();
  }

  function startEdit(brand) {
    setEditingId(brand._id);
    setName(brand.name);
  }

  function handleDelete(brand) {
    if (window.confirm(`"${brand.name}" delete korbe?`)) {
      run(() => deleteBrand(brand._id));
    }
  }

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Brands</h1>

      <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
        <input
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
          placeholder="Brand name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          minLength={2}
          required
        />
        <button
          type="submit"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white"
        >
          {editingId ? "Update" : "Add brand"}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={resetForm}
            className="text-sm underline"
          >
            Cancel
          </button>
        )}
      </form>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <ul className="divide-y divide-slate-100 rounded-xl bg-white px-4">
        {brands.map((brand) => (
          <li
            key={brand._id}
            className="flex items-center justify-between py-3 text-sm"
          >
            <span>{brand.name}</span>
            <div className="space-x-3">
              <button
                onClick={() =>
                  run(() =>
                    updateBrand(brand._id, { isActive: !brand.isActive }),
                  )
                }
                className={
                  brand.isActive ? "text-emerald-600" : "text-slate-400"
                }
              >
                {brand.isActive ? "Active" : "Inactive"}
              </button>
              <button onClick={() => startEdit(brand)} className="underline">
                Edit
              </button>
              <button
                onClick={() => handleDelete(brand)}
                className="text-red-600 underline"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
