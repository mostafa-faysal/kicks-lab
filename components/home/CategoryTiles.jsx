"use client";
import Container from "@/components/common/Container";
import { useShopStore } from "@/stores/useShopStore";
import CategoryTile from "./CategoryTile";

const TILES = [["Running", "p09", "Running"], ["Lifestyle", "p14", "Lifestyle"], ["Training", "p06", "Training"]];

export default function CategoryTiles() {
  const setCategory = useShopStore((s) => s.setCategory);
  return (
    <Container className="pt-4">
      <div className="grid gap-4 sm:grid-cols-3">
        {TILES.map(([t, img, cat]) => <CategoryTile key={t} title={t} img={img} href="/shop" onPick={() => setCategory(cat)} />)}
      </div>
    </Container>
  );
}
