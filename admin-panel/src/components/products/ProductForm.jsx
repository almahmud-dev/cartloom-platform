"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ImageUpload from "../forms/ImageUpload";
import { getBrands } from "../../services/brand.service";
import { getCategories } from "../../services/category.service";
import { createProduct, updateProduct } from "../../services/product.service";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm";

const emptyVariant = () => ({
  key: crypto.randomUUID(),
  name: "Default",
  sku: "",
  price: "",
  stock: "",
});

export default function ProductForm({ product }) {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [images, setImages] = useState(product?.images || []);
  const [variants, setVariants] = useState(
    product
      ? product.variants.map((v) => ({ ...v, key: v._id }))
      : () => [emptyVariant()],
  );
  const [category, setCategory] = useState(product?.category || "");
  const [brand, setBrand] = useState(product?.brand || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getCategories(), getBrands()])
      .then(([c, b]) => {
        setCategories(c.data);
        setBrands(b.data);
      })
      .catch((err) => setError(err.message));
  }, []);

  function changeVariant(key, field, value) {
    setVariants((list) =>
      list.map((v) => (v.key === key ? { ...v, [field]: value } : v)),
    );
  }

  const categoryLabel = (c) => {
    const parent = categories.find((p) => p._id === c.parent);
    return parent ? `${parent.name} / ${c.name}` : c.name;
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    const form = new FormData(e.currentTarget);
    const body = {
      name: form.get("name"),
      description: form.get("description"),
      discount: Number(form.get("discount")),
      isFeatured: form.has("isFeatured"),
      category,
      brand: brand || null,
      images,
      variants: variants.map((v) => ({
        _id: v._id,
        name: v.name,
        sku: v.sku,
        price: Number(v.price),
        stock: Number(v.stock),
      })),
    };

    try {
      if (product) await updateProduct(product._id, body);
      else await createProduct(body);
      router.push("/products");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-4">
      <input
        className={inputClass}
        name="name"
        placeholder="Product name"
        defaultValue={product?.name}
        required
      />
      <textarea
        className={inputClass}
        name="description"
        placeholder="Description"
        rows={4}
        defaultValue={product?.description}
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <select
          className={inputClass}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {categoryLabel(c)}
            </option>
          ))}
        </select>
        <select
          className={inputClass}
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        >
          <option value="">No brand</option>
          {brands.map((b) => (
            <option key={b._id} value={b._id}>
              {b.name}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm">
          Discount %
          <input
            className={inputClass}
            type="number"
            name="discount"
            min="0"
            max="90"
            defaultValue={product?.discount || 0}
          />
        </label>
      </div>

      <div className="space-y-2">
        <p className="font-medium">Variants (name, SKU, price, stock)</p>

        {variants.map((v) => (
          <div key={v.key} className="flex gap-2">
            <input
              className={inputClass}
              placeholder="Name"
              value={v.name}
              onChange={(e) => changeVariant(v.key, "name", e.target.value)}
              required
            />
            <input
              className={inputClass}
              placeholder="SKU"
              value={v.sku}
              onChange={(e) => changeVariant(v.key, "sku", e.target.value)}
              minLength={2}
              required
            />
            <input
              className={inputClass}
              type="number"
              min="0"
              placeholder="Price"
              value={v.price}
              onChange={(e) => changeVariant(v.key, "price", e.target.value)}
              required
            />
            <input
              className={inputClass}
              type="number"
              min="0"
              placeholder="Stock"
              value={v.stock}
              onChange={(e) => changeVariant(v.key, "stock", e.target.value)}
              required
            />
            {variants.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setVariants((list) => list.filter((x) => x.key !== v.key))
                }
                className="text-sm text-red-600"
              >
                Remove
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            setVariants((list) => [...list, { ...emptyVariant(), name: "" }])
          }
          className="text-sm underline"
        >
          + Add variant
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex gap-2">
          {images.map((image) => (
            <button
              type="button"
              key={image.publicId}
              title="Remove"
              onClick={() =>
                setImages((list) => list.filter((i) => i !== image))
              }
            >
              <img
                src={image.url}
                alt=""
                className="size-16 rounded object-cover"
              />
            </button>
          ))}
        </div>
        {images.length < 5 && (
          <ImageUpload
            value={null}
            onChange={(image) => setImages((list) => [...list, image])}
            onBusy={setBusy}
          />
        )}
        <p className="text-xs text-slate-500">
          Sorbochcho 5 ta image. Soratে image e click koro.
        </p>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="isFeatured"
          defaultChecked={product?.isFeatured}
        />{" "}
        Featured product
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={busy}
        className="rounded-lg bg-emerald-600 px-5 py-2 text-sm text-white disabled:opacity-60"
      >
        {product ? "Update product" : "Create product"}
      </button>
    </form>
  );
}
