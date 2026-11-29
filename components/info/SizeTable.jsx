import { SIZE_CHART } from "@/lib/seed";

export default function SizeTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-base-300">
      <table className="table">
        <thead><tr><th>EU</th><th>Foot length (cm)</th><th>US (men)</th></tr></thead>
        <tbody>{SIZE_CHART.map(([eu, cm, us]) => <tr key={eu}><td className="font-medium">{eu}</td><td>{cm}</td><td>{us}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
