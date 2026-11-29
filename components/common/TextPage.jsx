import Heading from "./Heading";
import Eyebrow from "./Eyebrow";

export default function TextPage({ title, eyebrow, children }) {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 md:py-28">
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <Heading as="h1" className="mb-10 text-[clamp(2.4rem,6vw,4.2rem)]">{title}</Heading>
      <div className="space-y-5 text-[17px] leading-relaxed text-base-content/75">{children}</div>
    </div>
  );
}
