import Button from "@/components/common/Button";
import Heading from "@/components/common/Heading";
import Eyebrow from "@/components/common/Eyebrow";

export default function StoryBand() {
  return (
    <section className="mx-auto mt-24 grid max-w-[1240px] items-center gap-10 px-6 md:grid-cols-2 md:px-10">
      <img src="/img/story.jpg" alt="White sneakers on a dark surface" className="aspect-[4/3] w-full rounded-2xl object-cover" />
      <div>
        <Eyebrow className="mb-4">Why eight</Eyebrow>
        <Heading className="text-[clamp(2rem,4vw,3.2rem)]">We test forty pairs. You see eight.</Heading>
        <p className="my-5 max-w-[44ch] text-base-content/65">Every season we walk in each pair for a week. Only the ones we would keep make the shelf. No fake discounts, no filler.</p>
        <Button href="/about" variant="outline">Read how we pick</Button>
      </div>
    </section>
  );
}
