"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "New Arrivals", href: "/#new-arrivals" },
  { label: "Best Sellers", href: "/#best-sellers" },
  { label: "Offers", href: "/#offers" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-6 overflow-x-auto whitespace-nowrap text-sm font-medium md:gap-10">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`border-b-2 py-3 ${pathname === link.href ? "border-brand text-brand" : "border-transparent text-ink hover:text-brand"}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
