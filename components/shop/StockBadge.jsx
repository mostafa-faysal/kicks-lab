export default function StockBadge({ stock }) {
  if (stock === 0) return <span className="text-xs font-medium text-error">Sold out</span>;
  if (stock <= 5) return <span className="text-xs font-medium text-warning">Only {stock} left</span>;
  return <span className="text-xs text-base-content/50">In stock</span>;
}
