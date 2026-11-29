"use client";
import Field from "@/components/common/Field";
import TextInput from "@/components/common/TextInput";
import Button from "@/components/common/Button";
import ErrorAlert from "@/components/common/ErrorAlert";
import { useCartStore } from "@/stores/useCartStore";
import { usePlaceOrder } from "@/hooks/usePlaceOrder";
import OrderSummary from "./OrderSummary";
import OrderConfirmation from "./OrderConfirmation";
import Link from "next/link";

export default function CheckoutForm() {
  const lines = useCartStore((s) => s.lines);
  const m = usePlaceOrder();

  if (m.isSuccess) return <OrderConfirmation order={m.data} />;
  if (lines.length === 0) return <p>Your cart is empty. <Link href="/shop" className="underline">Go shopping</Link></p>;

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    m.mutate({ customer: { name: f.get("name"), phone: f.get("phone"), address: f.get("address") }, items: lines.map((l) => ({ id: l.id, size: l.size, qty: l.qty })) });
  }
  const err = m.error?.response?.data ?? (m.isError ? { error: "Network error" } : null);
  return (
    <div className="grid items-start gap-8 md:grid-cols-2">
      <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-base-300 p-6">
        <Field label="Name"><TextInput name="name" required /></Field>
        <Field label="Phone"><TextInput name="phone" required inputMode="tel" /></Field>
        <Field label="Delivery address"><TextInput name="address" required /></Field>
        {err && <ErrorAlert error={err.error} details={err.details} />}
        <Button type="submit" disabled={m.isPending}>{m.isPending ? "Placing..." : "Place order (demo)"}</Button>
      </form>
      <OrderSummary />
    </div>
  );
}
