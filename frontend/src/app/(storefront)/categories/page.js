import Link from "next/link";
import { getCategories } from "../../../services/category.service";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const { data } = await getCategories();

  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">Categories</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {data.map((c) => (
          <Link
            key={c._id}
            href={`/categories/${c.slug}`}
            className="rounded-lg border border-neutral-200 p-4 text-center"
          >
            {c.image && (
              <img
                src={c.image.url}
                alt=""
                className="mx-auto mb-2 size-24 rounded object-cover"
              />
            )}
            {c.name}
          </Link>
        ))}
      </div>
    </>
  );
}
