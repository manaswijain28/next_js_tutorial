import FeaturedProducts from "@/components/landing-page/featured-products";
import HeroSection from "@/components/landing-page/hero-section";
import RecentlyLaunchedProducts from "@/components/landing-page/recently-launched-products";
import ProductSkeleton from "@/components/products/product-skeleton";
import { LoaderIcon } from "lucide-react";
import { Suspense } from "react";


export default function Home() {
  return (
    <div>
      <HeroSection></HeroSection>
      <FeaturedProducts></FeaturedProducts>
      <Suspense fallback={<ProductSkeleton></ProductSkeleton>}>
        <RecentlyLaunchedProducts></RecentlyLaunchedProducts>
      </Suspense>
    </div>

  );
}
