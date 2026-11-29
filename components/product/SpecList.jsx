const SPECS = [["Upper", "Recycled knit"], ["Sole", "Natural rubber"], ["Weight", "260 g"], ["Drop", "8 mm"], ["Returns", "14 days"]];

export default function SpecList() {
  return (
    <dl className="mt-8 text-sm">
      {SPECS.map(([k, v]) => <div key={k} className="flex justify-between border-t border-base-300 py-3"><dt className="text-base-content/55">{k}</dt><dd>{v}</dd></div>)}
    </dl>
  );
}
