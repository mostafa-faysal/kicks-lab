import Container from "@/components/common/Container";
import PromiseStat from "./PromiseStat";

const ITEMS = [["Delivered in 2 days", "Cairo and Giza, free over EGP 1,500."], ["14-day returns", "Unworn pairs, collected from your door."], ["True to size", "Not sure? Go up one, or use the size guide."], ["Real support", "Two people reply, usually within the hour."]];

export default function Promises() {
  return (
    <Container className="pt-20">
      <div className="grid gap-8 border-y border-base-300 py-10 sm:grid-cols-2 lg:grid-cols-4">{ITEMS.map(([t, x]) => <PromiseStat key={t} title={t} text={x} />)}</div>
    </Container>
  );
}
