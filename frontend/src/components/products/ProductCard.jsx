import Link from "next/link";

export default function ProductCard({ product }) {
  const original = Math.min(...product.variants.map((v) => v.price));

  return (
    <Link
      href={`/products/${product.slug}`}
      className="block rounded-lg border border-neutral-200 p-3 hover:shadow-md"
    >
      {product.images[0] ? (
        <img
          src={product.images[0].url}
          alt={product.name}
          className="aspect-square w-full rounded object-cover"
        />
      ) : (
        <div className="aspect-square w-full rounded bg-neutral-100" />
      )}

      <p className="mt-2 text-sm font-medium">{product.name}</p>
      <p className="text-sm">
        <span className="font-semibold">৳ {product.minPrice}</span>
        {product.discount > 0 && (
          <span className="ml-2 text-neutral-400 line-through">
            ৳ {original}
          </span>
        )}
      </p>
      {product.totalStock === 0 && (
        <p className="text-xs text-red-600">Out of stock</p>
      )}
    </Link>
  );
}
