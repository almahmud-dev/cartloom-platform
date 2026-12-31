"use client";

const inputClass =
  "rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm";

export default function CategoryForm({ category, parents, onSave, onCancel }) {
  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    const saved = await onSave({
      name: data.name,
      parent: data.parent || null,
    });
    if (saved) form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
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

      <button
        type="submit"
        className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white"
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
