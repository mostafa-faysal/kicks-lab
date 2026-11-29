export default function ErrorAlert({ error, details }) {
  return (
    <div role="alert" className="rounded-lg bg-error/10 p-3 text-sm text-error">
      <b>{error}</b>{details && <ul className="ml-4 mt-1 list-disc">{details.map((d) => <li key={d}>{d}</li>)}</ul>}
    </div>
  );
}
