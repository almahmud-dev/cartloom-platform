import Link from "next/link";
import ProductGrid from "../../components/products/ProductGrid";
import { getBrands, getProducts } from "../../services/product.service";

const fieldClass = "rounded border border-neutral-300 px-3 py-2 text-sm";

export default async function ProductListing({
  title,
  basePath,
  query,
  category,
}) {
  const filters = Object.fromEntries(
    Object.entries(query).filter(
      ([, value]) => typeof value === "string" && value,
    ),
  );

  const [{ data }, brands] = await Promise.all([
    getProducts(category ? { ...filters, category } : filters),
    getBrands(),
  ]);

  const pageLink = (page) =>
    `${basePath}?${new URLSearchParams({ ...filters, page })}`;

  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">{title}</h1>

      <form
        key={JSON.stringify(filters)}
        action={basePath}
        className="mb-4 flex flex-wrap items-center gap-2"
      >
        {filters.search && (
          <input type="hidden" name="search" value={filters.search} />
        )}

        <select
          name="brand"
          defaultValue={filters.brand || ""}
          className={fieldClass}
        >
          <option value="">All brands</option>
          {brands.data.map((b) => (
            <option key={b._id} value={b.slug}>
              {b.name}
            </option>
          ))}
        </select>
        <input
          name="minPrice"
          type="number"
          min="0"
          placeholder="Min price"
          defaultValue={filters.minPrice}
          className={`${fieldClass} w-28`}
        />
        <input
          name="maxPrice"
          type="number"
          min="0"
          placeholder="Max price"
          defaultValue={filters.maxPrice}
          className={`${fieldClass} w-28`}
        />
        <select
          name="sort"
          defaultValue={filters.sort || "newest"}
          className={fieldClass}
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
        <label className="text-sm">
          <input
            type="checkbox"
            name="inStock"
            value="true"
            defaultChecked={filters.inStock === "true"}
          />{" "}
          In stock
        </label>
        <button className="rounded bg-neutral-800 px-4 py-2 text-sm text-white">
          Apply
        </button>
      </form>

      <ProductGrid products={data.items} />

      {data.pages > 1 && (
        <div className="mt-6 flex justify-center gap-4 text-sm">
          {data.page > 1 && (
            <Link href={pageLink(data.page - 1)}>Previous</Link>
          )}
          <span>
            {data.page} / {data.pages}
          </span>
          {data.page < data.pages && (
            <Link href={pageLink(data.page + 1)}>Next</Link>
          )}
        </div>
      )}
    </>
  );
}
