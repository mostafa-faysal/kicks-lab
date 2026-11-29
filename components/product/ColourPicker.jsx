export default function ColourPicker({ colors, value, onPick }) {
  const current = colors.find((c) => c.key === value);
  return (
    <div className="mt-5">
      <p className="mb-2 text-xs"><b className="font-medium uppercase tracking-[0.2em]">Colour</b> <span className="ml-2 text-base-content/60">{current?.name}</span></p>
      <div className="flex gap-3">
        {colors.map((c) => (
          <button key={c.key} onClick={() => onPick(c.key)} aria-label={c.name} title={c.name} className={`size-9 rounded-full border-2 p-0.5 transition-colors ${value === c.key ? "border-neutral" : "border-transparent hover:border-base-300"}`}>
            <span className="block size-full rounded-full border border-base-300" style={{ background: c.hex }} />
          </button>
        ))}
      </div>
    </div>
  );
}
