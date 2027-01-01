import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  if (products.length === 0)
    return <p className="py-8 text-neutral-500">No products found.</p>;

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
