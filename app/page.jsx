import Hero from "@/components/home/Hero";
import CategoryTiles from "@/components/home/CategoryTiles";
import ProductRow from "@/components/home/ProductRow";
import SaleBanner from "@/components/home/SaleBanner";
import StoryBand from "@/components/home/StoryBand";
import Promises from "@/components/home/Promises";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryTiles />
      <ProductRow eyebrow="Just landed" title="New arrivals" href="/new" badge="New" />
      <SaleBanner />
      <ProductRow eyebrow="Most loved" title="Best sellers" href="/shop" badge="Best seller" />
      <StoryBand />
      <Promises />
    </>
  );
}
