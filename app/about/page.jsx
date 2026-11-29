import TextPage from "@/components/common/TextPage";
import TextHeading from "@/components/common/TextHeading";

export const metadata = { title: "About | Kicks Lab (concept demo)" };

export default function AboutPage() {
  return (
    <TextPage title="Two friends, one garage." eyebrow="About">
      <p>Kicks Lab started in 2022 in a garage in Nasr City. Omar and Salma were tired of paying too much for sneakers that fell apart in a month.</p>
      <blockquote className="rounded-2xl bg-base-200 p-6 text-xl font-medium tracking-tight text-base-content">If we would not wear it, we do not sell it.</blockquote>
      <TextHeading>How we pick</TextHeading>
      <p>Every season we test around forty pairs. We walk in them for a week. Twelve make the cut, and we reorder only what sells.</p>
      <TextHeading>How we price</TextHeading>
      <p>Sale prices are real markdowns from our regular price, and we say so on the page.</p>
      <TextHeading>Who we are</TextHeading>
      <p>Omar Sample, buying. Salma Demo, everything else. Names are fictional.</p>
    </TextPage>
  );
}
