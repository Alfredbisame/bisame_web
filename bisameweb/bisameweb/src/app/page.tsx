import Hero from "./components/Hero/Hero";
import CategorySection from "./components/Category/CategorySection";
import TrendingProducts from "./components/Products/TrendingProducts";
import FeaturedProducts from "./components/Products/FeaturedProducts";
import { BottomNavigation } from "./components/BottomNavigation";


export default function Home() {
  return (
    <>
      <Hero />
      <TrendingProducts />
      <CategorySection />
      <FeaturedProducts />
      <BottomNavigation />
    </>
  );
}
