import PromiseStat from "./PromiseStat";
import Container from "@/components/common/Container";

export default function Promises() {
  return (
    <Container className="mt-24">
      <div className="grid gap-6 border-y border-base-300 py-10 md:grid-cols-3 md:divide-x md:divide-base-300">
        <PromiseStat big="2 days" text="delivery in Cairo and Giza" />
        <PromiseStat big="14 days" text="to return, collected from your door" />
        <PromiseStat big="8 pairs" text="per season, never more" />
      </div>
    </Container>
  );
}
