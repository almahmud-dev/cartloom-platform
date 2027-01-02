import BestSellingProducts from "@/sections/home/BestSellingProducts";
import CategoriesSection from "@/sections/home/CategoriesSection";
import HeroSection from "@/sections/home/HeroSection";
import NewArrivals from "@/sections/home/NewArrivals";
import PromoSection from "@/sections/home/PromoSection";
import StoreBenefits from "@/sections/home/StoreBenefits";
import { getCategories } from "@/services/category.service";
import { getProducts } from "@/services/product.service";

export default async function HomePage() {
  const [categories, featured, latest] = await Promise.all([
    getCategories(),
    getProducts({ featured: "true", limit: 6 }),
    getProducts({ limit: 6 }),
  ]);

  return (
    <div className="space-y-10">
      <HeroSection products={featured.data.items.slice(0, 3)} />
      <StoreBenefits />
      <CategoriesSection
        categories={categories.data.filter((c) => !c.parent)}
      />
      <NewArrivals products={latest.data.items} />
      <BestSellingProducts
        products={
          featured.data.items.slice(3).length
            ? featured.data.items.slice(3)
            : featured.data.items
        }
      />
      <PromoSection />
    </div>
  );
}
