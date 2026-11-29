import Button from "@/components/common/Button";
import Heading from "@/components/common/Heading";

export default function SaleBanner() {
  return (
    <section className="mx-auto mt-20 max-w-[1240px] px-6 md:px-10">
      <div className="grid overflow-hidden rounded-2xl bg-neutral text-neutral-content md:grid-cols-2">
        <div className="flex flex-col justify-center gap-4 p-10 md:p-14">
          <span className="text-xs uppercase tracking-[0.2em] text-neutral-content/60">Season sale</span>
          <Heading className="text-4xl text-white md:text-5xl">Up to 25% off selected pairs.</Heading>
          <p className="text-neutral-content/70">While sizes last. Free returns on every order.</p>
          <div><Button href="/sale" variant="accent">Shop the sale</Button></div>
        </div>
        <img src="/img/p11.jpg" alt="Sand Slip sneakers" loading="lazy" className="h-72 w-full object-cover md:h-full" />
      </div>
    </section>
  );
}
