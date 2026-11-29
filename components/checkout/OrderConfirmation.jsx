import Link from "next/link";
import Heading from "@/components/common/Heading";
import { egp } from "@/lib/format";

export default function OrderConfirmation({ order }) {
  return (
    <div className="rounded-2xl bg-base-200 p-8">
      <Heading className="text-4xl">Order placed.</Heading>
      <p className="mt-4">Code: <b>{order.code}</b></p>
      <p className="text-base-content/70">{order.items.map((i) => `${i.name} (${i.size}) x${i.qty}`).join(", ")}</p>
      <p>Total {egp(order.total)} ({order.shipping ? "incl. delivery" : "free delivery"})</p>
      <p className="mt-3 text-sm text-base-content/60">Look it up at <code>/api/orders?code={order.code}</code>. Concept demo: nothing will be shipped and no payment was taken.</p>
      <Link href="/shop" className="mt-4 inline-block underline">Keep shopping</Link>
    </div>
  );
}
