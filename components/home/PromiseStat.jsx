export default function PromiseStat({ big, text }) {
  return <div className="py-2 md:px-8 md:first:pl-0"><b className="block text-4xl font-semibold tracking-tight">{big}</b><span className="text-sm text-base-content/60">{text}</span></div>;
}
