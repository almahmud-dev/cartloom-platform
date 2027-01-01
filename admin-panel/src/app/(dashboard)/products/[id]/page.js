"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProductForm from "../../../../components/products/ProductForm";
import { getProduct } from "../../../../services/product.service";

export default function EditProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getProduct(id)
      .then((res) => setProduct(res.data))
      .catch((err) => setError(err.message));
  }, [id]);

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Edit product</h1>
      {error && <p className="text-red-600">{error}</p>}
      {product && <ProductForm product={product} />}
    </main>
  );
}
