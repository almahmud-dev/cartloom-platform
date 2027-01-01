import { notFound } from "next/navigation";
import VariantPicker from "../../../../components/products/VariantPicker";
import { getProduct } from "../../../../services/product.service";

export default async function ProductPage({ params }) {
  const slug = decodeURIComponent((await params).slug);
  const res = await getProduct(slug).catch(() => null);

  if (!res) notFound();
  const product = res.data;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-2">
        {product.images.map((image) => (
          <img
            key={image.publicId}
            src={image.url}
            alt={product.name}
            className="w-full rounded-lg"
          />
        ))}
      </div>

      <div className="space-y-4">
        <p className="text-sm text-neutral-500">
          {product.category.name}
          {product.brand && ` | ${product.brand.name}`}
        </p>
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <VariantPicker
          variants={product.variants}
          discount={product.discount}
        />
        <p className="whitespace-pre-line text-sm">{product.description}</p>
      </div>
    </div>
  );
}
