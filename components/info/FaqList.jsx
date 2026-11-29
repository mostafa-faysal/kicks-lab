import { FAQ } from "@/lib/seed";

export default function FaqList() {
  return (
    <div className="not-prose">
      {FAQ.map(([q, a]) => (
        <div key={q} className="collapse collapse-plus border-b border-base-300 rounded-none">
          <input type="checkbox" aria-label={q} />
          <div className="collapse-title font-medium text-base-content">{q}</div>
          <div className="collapse-content text-sm"><p>{a}</p></div>
        </div>
      ))}
    </div>
  );
}
