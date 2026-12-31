"use client";

import { useEffect, useState } from "react";
import CategoryForm from "../../../components/forms/CategoryForm";
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from "../../../services/category.service";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data))
      .catch((err) => setError(err.message));
  }, []);

  async function run(action) {
    setError("");
    try {
      await action();
      const res = await getCategories();
      setCategories(res.data);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleSave(data) {
    const saved = await run(() =>
      editing ? updateCategory(editing._id, data) : createCategory(data),
    );
    if (saved) setEditing(null);
    return saved;
  }

  function handleDelete(category) {
    if (window.confirm(`"${category.name}" delete korbe?`)) {
      run(() => deleteCategory(category._id));
    }
  }

  const parents = categories.filter((c) => !c.parent);
  const parentName = (id) => parents.find((p) => p._id === id)?.name || "-";

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Categories</h1>

      <CategoryForm
        key={editing?._id || "new"}
        category={editing}
        parents={parents}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="overflow-x-auto rounded-xl bg-white">
        <table className="w-full text-left text-sm">
          <thead className="text-slate-500">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Parent</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category._id} className="border-t border-slate-100">
                <td className="flex items-center gap-2 p-3">
                  {category.image && (
                    <img
                      src={category.image.url}
                      alt=""
                      className="size-8 rounded object-cover"
                    />
                  )}
                  {category.name}
                </td>
                <td className="p-3">{parentName(category.parent)}</td>
                <td className="p-3">
                  <button
                    onClick={() =>
                      run(() =>
                        updateCategory(category._id, {
                          isActive: !category.isActive,
                        }),
                      )
                    }
                    className={
                      category.isActive ? "text-emerald-600" : "text-slate-400"
                    }
                  >
                    {category.isActive ? "Active" : "Inactive"}
                  </button>
                </td>
                <td className="space-x-3 p-3">
                  <button
                    onClick={() => setEditing(category)}
                    className="underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(category)}
                    className="text-red-600 underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
