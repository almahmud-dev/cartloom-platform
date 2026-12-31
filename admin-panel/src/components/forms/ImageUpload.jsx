"use client";

import { useState } from "react";
import { uploadImage } from "../../services/upload.service";

export default function ImageUpload({ value, onChange, onBusy }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleChange(e) {
    const input = e.target;
    const file = input.files[0];
    if (!file) return;

    setError("");
    setBusy(true);
    onBusy(true);

    try {
      const res = await uploadImage(file);
      onChange(res.data);
    } catch (err) {
      setError(err.message);
    }

    input.value = "";
    setBusy(false);
    onBusy(false);
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      {value && (
        <img src={value.url} alt="" className="size-10 rounded object-cover" />
      )}
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleChange}
      />
      {busy && <span>Uploading...</span>}
      {value && (
        <button
          type="button"
          onClick={() => onChange(null)}
          className="text-red-600 underline"
        >
          Remove
        </button>
      )}
      {error && <span className="text-red-600">{error}</span>}
    </div>
  );
}
