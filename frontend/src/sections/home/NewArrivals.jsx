import SectionHeading from "@/components/common/SectionHeading";
import ProductCard from "@/components/products/ProductCard";

export default function NewArrivals({ products }) {
  if (products.length === 0) return null;

  return (
    <section id="new-arrivals">
      <SectionHeading title="New Arrivals" href="/products" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} badge="New" />
        ))}
      </div>
    </section>
  );
}
