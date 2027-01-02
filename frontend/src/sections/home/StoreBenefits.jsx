import Icon from "@/components/common/Icon";

const benefits = [
  { icon: "truck", title: "Free Shipping", text: "On orders over ৳50" },
  { icon: "shield", title: "Secure Payments", text: "100% protected checkout" },
  { icon: "box", title: "Easy Returns", text: "30-day return policy" },
  { icon: "headset", title: "24/7 Support", text: "Always here to help" },
];

export default function StoreBenefits() {
  return (
    <section className="grid gap-4 rounded-3xl border border-brand-soft bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
      {benefits.map((item) => (
        <div key={item.title} className="flex items-center gap-4">
          <span className="rounded-full bg-brand-soft p-3 text-brand">
            <Icon name={item.icon} className="size-6" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">{item.title}</p>
            <p className="text-xs text-muted">{item.text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
