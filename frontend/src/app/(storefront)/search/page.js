import ProductListing from "../../../sections/products/ProductListing";

export default async function SearchPage({ searchParams }) {
  return (
    <ProductListing
      title="Search results"
      basePath="/search"
      query={await searchParams}
    />
  );
}
