import Link from "next/link";

export default function ProductCard({ product, badge }) {
  const original = Math.min(...product.variants.map((v) => v.price));
  const label = product.discount > 0 ? `-${product.discount}%` : badge;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="block rounded-2xl border border-brand-soft bg-white p-3 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-100">
        {product.images[0] && (
          <img
            src={product.images[0].url}
            alt={product.name}
            className="size-full object-cover"
          />
        )}
        {label && (
          <span className="absolute left-2 top-2 rounded-md bg-ink px-2 py-0.5 text-xs text-white">
            {label}
          </span>
        )}
      </div>

      <p className="mt-3 truncate text-sm font-semibold text-ink">
        {product.name}
      </p>
      <p className="text-sm">
        <span className="font-bold">
          ৳{product.minPrice.toLocaleString("en-US")}
        </span>
        {product.discount > 0 && (
          <span className="ml-2 text-muted line-through">
            ৳{original.toLocaleString("en-US")}
          </span>
        )}
      </p>
      {product.totalStock === 0 && (
        <p className="text-xs text-red-600">Out of stock</p>
      )}
    </Link>
  );
}
