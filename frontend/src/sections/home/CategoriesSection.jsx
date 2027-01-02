import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";

export default function CategoriesSection({ categories }) {
  if (categories.length === 0) return null;

  return (
    <section>
      <SectionHeading title="Shop by Categories" href="/categories" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {categories.slice(0, 6).map((c) => (
          <Link
            key={c._id}
            href={`/categories/${c.slug}`}
            className="relative block aspect-[3/4] overflow-hidden rounded-2xl bg-slate-100"
          >
            {c.image && (
              <img
                src={c.image.url}
                alt=""
                className="size-full object-cover"
              />
            )}
            <span className="absolute inset-x-2 bottom-2 rounded-xl bg-white/90 p-2 text-sm font-semibold text-ink">
              {c.name}
              <span className="block text-xs font-normal text-muted">
                Shop Now →
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
