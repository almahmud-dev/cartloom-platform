import BestSellingProducts from "@/sections/home/BestSellingProducts";
import CategoriesSection from "@/sections/home/CategoriesSection";
import FeaturedProducts from "@/sections/home/FeaturedProducts";
import HeroSection from "@/sections/home/HeroSection";
import NewArrivals from "@/sections/home/NewArrivals";
import NewsletterSection from "@/sections/home/NewsletterSection";
import PromoSection from "@/sections/home/PromoSection";

export default function HomePage() {
  return (
    <>
      <HeroSection/>
      <CategoriesSection/>
      <FeaturedProducts/>
      <PromoSection/>
      <NewArrivals/>
      <BestSellingProducts/>
      <NewsletterSection/>
    </>
  );
}