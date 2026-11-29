export default function GalleryThumb({ src, view, active, onPick }) {
  return (
    <button onClick={onPick} aria-label={view.label} className={`aspect-square overflow-hidden rounded-xl border-2 bg-base-200 ${active ? "border-neutral" : "border-transparent hover:border-base-300"}`}>
      <img src={src} alt="" loading="lazy" className="size-full object-cover" style={{ transform: `scale(${view.scale})`, transformOrigin: view.origin }} />
    </button>
  );
}
