import Container from "@/components/common/Container";
import Heading from "@/components/common/Heading";
import { REVIEWS } from "@/lib/seed";

export default function ReviewList() {
  return (
    <Container className="border-t border-base-300 py-14">
      <Heading className="mb-8 text-3xl">Reviews</Heading>
      <div className="grid gap-6 md:grid-cols-3">
        {REVIEWS.map((r) => (
          <figure key={r.name} className="rounded-xl bg-base-200 p-6">
            <div className="mb-2 text-secondary">{"★".repeat(r.rating)}</div>
            <blockquote className="mb-4 text-sm">{r.text}</blockquote>
            <figcaption className="text-xs text-base-content/60"><b className="text-base-content">{r.name}</b> · {r.fit}</figcaption>
          </figure>
        ))}
      </div>
    </Container>
  );
}
