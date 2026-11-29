import ProductCard from "./ProductCard";

export default function ProductGrid({ products, loading }) {
  if (loading) return <p className="py-10 text-sm text-base-content/50">Loading...</p>;
  if (!products?.length) return <p className="py-10 text-sm text-base-content/50">Nothing here yet.</p>;
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
