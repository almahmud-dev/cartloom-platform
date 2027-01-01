"use client";

import { useState } from "react";

export default function VariantPicker({ variants, discount }) {
  const [selected, setSelected] = useState(variants[0]);
  const price = Math.round(selected.price * (1 - discount / 100));

  return (
    <div className="space-y-3">
      <p className="text-2xl font-semibold">
        ৳ {price}
        {discount > 0 && (
          <span className="ml-3 text-base text-neutral-400 line-through">
            ৳ {selected.price}
          </span>
        )}
      </p>

      <div className="flex flex-wrap gap-2">
        {variants.map((v) => (
          <button
            key={v._id}
            onClick={() => setSelected(v)}
            className={`rounded border px-3 py-1 text-sm ${v._id === selected._id ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-300"}`}
          >
            {v.name}
          </button>
        ))}
      </div>

      <p className="text-sm text-neutral-500">
        {selected.stock > 0 ? `${selected.stock} in stock` : "Out of stock"}
      </p>
    </div>
  );
}
