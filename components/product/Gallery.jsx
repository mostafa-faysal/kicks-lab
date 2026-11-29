"use client";
import { useState } from "react";
import { productImage } from "@/lib/images";
import { VIEWS } from "@/lib/views";
import Badge from "@/components/shop/Badge";
import GalleryThumb from "./GalleryThumb";

export default function Gallery({ product: p, colour }) {
  const [view, setView] = useState(0);
  const v = VIEWS[view];
  const src = productImage(p.id, colour);
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-base-200 md:aspect-[5/6]">
        <img src={src} alt={p.name} className="size-full object-cover transition-transform duration-500" style={{ transform: `scale(${v.scale})`, transformOrigin: v.origin }} />
        <Badge label={p.badge} />
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3">
        {VIEWS.map((x, i) => <GalleryThumb key={x.label} src={src} view={x} active={i === view} onPick={() => setView(i)} />)}
      </div>
    </div>
  );
}
