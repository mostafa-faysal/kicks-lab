import { productImage } from "@/lib/images";

// Photo on a soft grey tile. Cover-crops so mixed photos sit evenly in a grid.
export default function ProductImage({ id, name, colour = "a", className = "" }) {
  return (
    <div className={`overflow-hidden bg-base-200 ${className}`}>
      <img src={productImage(id, colour)} alt={name} loading="lazy" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
    </div>
  );
}
