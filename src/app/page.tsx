import { HeroSlider } from "@/components/HeroSlider";
import { CategoryStrip } from "@/components/CategoryStrip";
import { ProductShowcase } from "@/components/ProductShowcase";
import { UseCases } from "@/components/UseCases";
import { BlogTeaser } from "@/components/BlogTeaser";
import { HowToUse } from "@/components/HowToUse";
import { VideoSection } from "@/components/VideoSection";
import { FAQ } from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <CategoryStrip />
      <ProductShowcase />
      <UseCases />
      <HowToUse />
      <VideoSection />
      <BlogTeaser />
      <FAQ />
    </>
  );
}
