import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">
        <Link href="/" className="text-xl font-bold">
          CartLoom
        </Link>

        <form
          action="/search"
          className="order-last w-full sm:order-none sm:w-auto sm:flex-1"
        >
          <input
            name="search"
            type="search"
            placeholder="Search products"
            className="w-full rounded border border-neutral-300 px-4 py-2 text-sm"
          />
        </form>

        <nav className="ml-auto flex gap-4 text-sm">
          <Link href="/products">Products</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/account">Account</Link>
        </nav>
      </div>
    </header>
  );
}
