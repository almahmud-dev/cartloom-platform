import ProductListing from "../../../sections/products/ProductListing";

export default async function ProductsPage({ searchParams }) {
  return (
    <ProductListing
      title="All products"
      basePath="/products"
      query={await searchParams}
    />
  );
}
