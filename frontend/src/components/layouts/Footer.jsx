import Link from "next/link";

const columns = [
  {
    title: "Shop",
    links: [
      ["All Products", "/products"],
      ["New Arrivals", "/#new-arrivals"],
      ["Best Sellers", "/#best-sellers"],
      ["Categories", "/categories"],
      ["Special Offers", "/#offers"],
    ],
  },
  {
    title: "Customer Support",
    links: [
      ["Contact Us", "#"],
      ["FAQs", "#"],
      ["Shipping & Delivery", "#"],
      ["Returns & Refunds", "#"],
      ["Track Order", "/account/orders"],
    ],
  },
  {
    title: "About CartLoom",
    links: [
      ["About Us", "#"],
      ["Privacy Policy", "#"],
      ["Terms & Conditions", "#"],
      ["Careers", "#"],
      ["Blog & Insights", "#"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-12 bg-[#0d0f14] text-slate-400">
      <div className="container-page py-10">
        <a href="#top" className="mb-10 block text-center text-sm text-white">
          ↑ Back to top
        </a>

        <div className="grid gap-8 md:grid-cols-5">
          <div>
            <p className="text-2xl font-bold text-white">CartLoom</p>
            <p className="mt-3 text-sm">
              Shop smarter. Live better. Discover premium products with
              unmatched quality and style.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="mb-3 font-semibold text-white">{column.title}</p>
              <ul className="space-y-2 text-sm">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="hover:text-white">
                      {label} ›
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="space-y-2 text-sm">
            <p className="font-semibold text-white">Need Help?</p>
            <p>support@cartloom.com</p>
            <p>+880 1234 567890</p>
            <p>Savar, Dhaka, Bangladesh</p>
          </div>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-sm">
          © {new Date().getFullYear()} CartLoom. All rights reserved. Made in
          Bangladesh
        </p>
      </div>
    </footer>
  );
}
