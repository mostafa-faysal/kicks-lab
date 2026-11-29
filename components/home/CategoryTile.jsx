import Link from "next/link";

export default function CategoryTile({ title, img, href, onPick }) {
  return (
    <Link href={href} onClick={onPick} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-base-200">
      <img src={`/img/${img}.jpg`} alt={title} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-5 text-xl font-semibold text-white">{title}</span>
    </Link>
  );
}
