import Link from "next/link";
import Icon from "@/components/common/Icon";

function HeroCard({ product, badge, className }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={`relative block overflow-hidden rounded-2xl bg-white shadow-sm ${className}`}
    >
      {product.images[0] && (
        <img
          src={product.images[0].url}
          alt={product.name}
          className="absolute inset-0 size-full object-cover"
        />
      )}
      <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand">
        {badge}
      </span>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-white/80 p-4">
        <div>
          <p className="text-sm font-medium text-ink">{product.name}</p>
          <p className="font-bold text-ink">
            ৳{product.minPrice.toLocaleString("en-US")}
          </p>
        </div>
        <span className="rounded-full bg-white p-2 text-brand shadow">
          <Icon name="arrow" />
        </span>
      </div>
    </Link>
  );
}

export default function HeroSection({ products }) {
  const [main, ...rest] = products;

  return (
    <section className="full-bleed -mt-6 bg-gradient-to-br from-white to-brand-soft py-10">
      <div className="container-page grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="inline-block rounded-full bg-brand-soft px-4 py-2 text-xs font-bold uppercase text-brand">
            Your world of shopping
          </p>
          <h1 className="heading-hero mt-5">
            Everything You Need,{" "}
            <span className="text-brand">All in One Place.</span>
          </h1>
          <p className="text-body mt-5 max-w-lg">
            Explore a world of products across your favorite categories.
            Discover quality, great deals, and everyday essentials.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/products" className="btn btn-primary">
              Explore Products <Icon name="arrow" />
            </Link>
            <Link href="/categories" className="btn btn-outline">
              Browse Categories
            </Link>
          </div>
        </div>

        {main && (
          <div className="grid gap-4 sm:grid-cols-3">
            <HeroCard
              product={main}
              badge="Featured"
              className="h-96 sm:col-span-2 sm:h-[28rem]"
            />
            <div className="grid gap-4">
              {rest.slice(0, 2).map((product, i) => (
                <HeroCard
                  key={product._id}
                  product={product}
                  badge={i === 0 ? "Trending" : "Popular"}
                  className="h-52"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
