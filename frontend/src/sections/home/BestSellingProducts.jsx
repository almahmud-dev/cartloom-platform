import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";

export default function BestSellingProducts({ products }) {
  if (products.length === 0) return null;

  return (
    <section id="best-sellers">
      <SectionHeading title="Best Sellers" href="/products" />
      <div className="grid gap-4 md:grid-cols-3">
        {products.slice(0, 3).map((product) => (
          <div
            key={product._id}
            className="flex gap-4 rounded-2xl bg-slate-50 p-4"
          >
            <div className="size-32 shrink-0 overflow-hidden rounded-xl bg-white">
              {product.images[0] && (
                <img
                  src={product.images[0].url}
                  alt={product.name}
                  className="size-full object-cover"
                />
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold text-ink">{product.name}</p>
              <p className="font-bold">
                ৳{product.minPrice.toLocaleString("en-US")}
              </p>
              <p className="mt-1 line-clamp-2 text-xs text-muted">
                {product.description}
              </p>
              <Link
                href={`/products/${product.slug}`}
                className="mt-2 inline-block rounded-lg bg-ink px-4 py-2 text-xs text-white"
              >
                View product
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
