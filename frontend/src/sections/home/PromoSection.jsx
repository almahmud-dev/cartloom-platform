import Link from "next/link";

const promos = [
  {
    tag: "Special Offers",
    title: "Great deals for you",
    text: "Check out our latest discounts.",
    button: "Shop Offers",
    color: "bg-gradient-to-r from-orange-600 to-orange-400",
  },
  {
    tag: "New Collection",
    title: "Fresh arrivals",
    text: "Discover the latest trends and styles.",
    button: "Shop Collection",
    color: "bg-gradient-to-r from-neutral-950 to-neutral-800",
  },
];

export default function PromoSection() {
  return (
    <section id="offers" className="grid gap-4 md:grid-cols-2">
      {promos.map((promo) => (
        <div
          key={promo.tag}
          className={`rounded-2xl p-8 text-white ${promo.color}`}
        >
          <p className="text-sm">{promo.tag}</p>
          <p className="mt-1 text-3xl font-bold">{promo.title}</p>
          <p className="mt-2 text-sm text-white/80">{promo.text}</p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-lg bg-white px-5 py-2 text-sm font-semibold text-ink"
          >
            {promo.button}
          </Link>
        </div>
      ))}
    </section>
  );
}
