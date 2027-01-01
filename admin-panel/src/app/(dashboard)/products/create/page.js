import ProductForm from "../../../../components/products/ProductForm";

export default function CreateProductPage() {
  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Add product</h1>
      <ProductForm />
    </main>
  );
}
