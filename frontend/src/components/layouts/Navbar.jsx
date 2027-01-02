import Link from "next/link";
import Icon from "@/components/common/Icon";
import NavLinks from "./NavLinks";
import { getCategories } from "@/services/category.service";

export default async function Navbar() {
  const { data } = await getCategories().catch(() => ({ data: [] }));
  const categories = data.filter((c) => !c.parent);

  return (
    <header className="border-b border-brand-soft bg-white">
      <p className="bg-brand py-2 text-center text-xs text-white">
        Free shipping on orders over ৳50
      </p>

      <div className="container-page flex flex-wrap items-center gap-4 py-4">
        <Link href="/" className="text-3xl font-extrabold text-ink">
          Cartloom<span className="text-brand">.</span>
        </Link>

        <form
          action="/search"
          className="order-last flex w-full items-center gap-2 rounded-full bg-brand-soft/60 px-4 py-2 md:order-none md:mx-8 md:w-auto md:flex-1"
        >
          <Icon name="search" />
          <input
            name="search"
            type="search"
            placeholder="Search for products..."
            className="min-w-0 flex-1 bg-transparent py-1 text-sm outline-none"
          />
          <select
            name="category"
            className="hidden rounded-full bg-white px-3 py-1 text-sm sm:block"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </form>

        <div className="ml-auto flex items-center gap-5 text-ink">
          <Link href="/wishlist" aria-label="Wishlist">
            <Icon name="heart" className="size-6" />
          </Link>
          <Link href="/account" className="flex items-center gap-1 text-sm">
            <Icon name="user" className="size-6" /> Account
          </Link>
          <Link href="/cart" aria-label="Cart">
            <Icon name="cart" className="size-6" />
          </Link>
        </div>
      </div>

      <div className="container-page flex items-center gap-8">
        <details className="relative hidden md:block">
          <summary className="cursor-pointer list-none py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
            ☰ All Categories
          </summary>
          <div className="absolute z-20 w-52 rounded-xl border border-brand-soft bg-white p-2 shadow-lg">
            {categories.map((c) => (
              <a
                key={c._id}
                href={`/categories/${c.slug}`}
                className="block rounded-lg px-3 py-2 text-sm hover:bg-brand-soft"
              >
                {c.name}
              </a>
            ))}
          </div>
        </details>
        <NavLinks />
      </div>
    </header>
  );
}
