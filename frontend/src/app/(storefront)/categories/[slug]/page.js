import { notFound } from "next/navigation";
import ProductListing from "../../../../sections/products/ProductListing";
import { getCategories } from "../../../../services/category.service";

export default async function CategoryPage({ params, searchParams }) {
  const slug = decodeURIComponent((await params).slug);
  const { data } = await getCategories();
  const category = data.find((c) => c.slug === slug);

  if (!category) notFound();

  return (
    <ProductListing
      title={category.name}
      basePath={`/categories/${category.slug}`}
      category={category.slug}
      query={await searchParams}
    />
  );
}
