import ProductDetail from "@/components/product/ProductDetail";

export const metadata = { title: "Product | Kicks Lab (concept demo)" };

export default async function ProductPage({ params }) {
  const { id } = await params;
  return <ProductDetail id={id} />;
}
