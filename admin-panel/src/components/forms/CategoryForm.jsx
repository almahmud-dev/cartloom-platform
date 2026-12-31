"use client";

import { useState } from "react";
import ImageUpload from "./ImageUpload";

const inputClass =
  "rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm";

export default function CategoryForm({ category, parents, onSave, onCancel }) {
  const [image, setImage] = useState(category?.image || null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    const saved = await onSave({
      name: data.name,
      parent: data.parent || null,
      image,
    });
    if (saved) {
      form.reset();
      setImage(null);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
      <input
        className={inputClass}
        name="name"
        placeholder="Category name"
        defaultValue={category?.name}
        minLength={2}
        required
      />

      <select
        className={inputClass}
        name="parent"
        defaultValue={category?.parent || ""}
      >
        <option value="">No parent (main category)</option>
        {parents
          .filter((p) => p._id !== category?._id)
          .map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
      </select>

      <ImageUpload value={image} onChange={setImage} onBusy={setBusy} />

      <button
        type="submit"
        disabled={busy}
        className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white disabled:opacity-60"
      >
        {category ? "Update" : "Add category"}
      </button>

      {category && (
        <button type="button" onClick={onCancel} className="text-sm underline">
          Cancel
        </button>
      )}
    </form>
  );
}
