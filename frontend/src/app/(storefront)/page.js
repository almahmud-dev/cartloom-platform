// import BestSellingProducts from "@/sections/home/BestSellingProducts";
// import CategoriesSection from "@/sections/home/CategoriesSection";
// import FeaturedProducts from "@/sections/home/FeaturedProducts";
// import HeroSection from "@/sections/home/HeroSection";
// import NewArrivals from "@/sections/home/NewArrivals";
// import NewsletterSection from "@/sections/home/NewsletterSection";
// import PromoSection from "@/sections/home/PromoSection";

// export default function HomePage() {
//   return (
//     <>
//       <HeroSection/>
//       <CategoriesSection/>
//       <FeaturedProducts/>
//       <PromoSection/>
//       <NewArrivals/>
//       <BestSellingProducts/>
//       <NewsletterSection/>
//     </>
//   );
// }

import Link from "next/link";
import ProductGrid from "../../components/products/ProductGrid";
import { getCategories } from "../../services/category.service";
import { getProducts } from "../../services/product.service";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, featured, latest] = await Promise.all([
    getCategories(),
    getProducts({ featured: "true", limit: 4 }),
    getProducts({ limit: 8 }),
  ]);

  return (
    <div className="space-y-10">
      <section className="rounded-xl bg-neutral-900 p-10 text-white">
        <h1 className="text-3xl font-bold">Shop smarter with CartLoom</h1>
        <Link
          href="/products"
          className="mt-4 inline-block rounded bg-white px-5 py-2 text-sm text-neutral-900"
        >
          Shop now
        </Link>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Categories</h2>
        <div className="flex flex-wrap gap-2">
          {categories.data
            .filter((c) => !c.parent)
            .map((c) => (
              <Link
                key={c._id}
                href={`/categories/${c.slug}`}
                className="rounded-full border border-neutral-300 px-4 py-2 text-sm"
              >
                {c.name}
              </Link>
            ))}
        </div>
      </section>

      {featured.data.items.length > 0 && (
        <section>
          <h2 className="mb-3 text-xl font-semibold">Featured</h2>
          <ProductGrid products={featured.data.items} />
        </section>
      )}

      <section>
        <h2 className="mb-3 text-xl font-semibold">New arrivals</h2>
        <ProductGrid products={latest.data.items} />
      </section>
    </div>
  );
}
