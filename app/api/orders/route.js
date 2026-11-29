import { NextResponse } from "next/server";
import { getProduct, reserveStock, saveOrder, getOrder, makeCode } from "@/lib/repo";
import { SIZES, FREE_SHIPPING_OVER, SHIPPING_FEE } from "@/lib/seed";

export const dynamic = "force-dynamic";

// GET /api/orders?code=KL-XXXXXX
export async function GET(request) {
  const code = new URL(request.url).searchParams.get("code")?.toUpperCase();
  if (!code) return NextResponse.json({ error: "code is required" }, { status: 400 });
  const o = await getOrder(code);
  return o ? NextResponse.json(o) : NextResponse.json({ error: "Order not found" }, { status: 404 });
}

// POST /api/orders { customer:{name,phone,address}, items:[{id,size,qty}] }
// Prices and totals are computed on the server from the product table, never trusted from the client.
export async function POST(request) {
  let b;
  try { b = await request.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  const { customer, items } = b ?? {};
  const errors = [];
  if (!customer?.name || customer.name.trim().length < 2) errors.push("customer.name is required");
  if (!customer?.phone || customer.phone.replace(/\D/g, "").length < 7) errors.push("customer.phone looks too short");
  if (!customer?.address || customer.address.trim().length < 6) errors.push("customer.address is required");
  if (!Array.isArray(items) || items.length === 0 || items.length > 20) errors.push("items must have 1 to 20 lines");
  if (errors.length) return NextResponse.json({ error: "Validation failed", details: errors }, { status: 422 });

  const lines = [];
  for (const it of items) {
    const qty = Number(it.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > 5) return NextResponse.json({ error: "Validation failed", details: [`qty for ${it.id} must be 1 to 5`] }, { status: 422 });
    if (!SIZES.includes(Number(it.size))) return NextResponse.json({ error: "Validation failed", details: [`size for ${it.id} must be one of ${SIZES.join(", ")}`] }, { status: 422 });
    const p = await getProduct(it.id);
    if (!p) return NextResponse.json({ error: `Unknown product ${it.id}` }, { status: 422 });
    lines.push({ id: p.id, name: p.name, size: Number(it.size), qty, unitPrice: p.price });
  }
  // merge duplicate product ids for the stock check
  const need = Object.values(lines.reduce((a, l) => ((a[l.id] = a[l.id] ?? { id: l.id, qty: 0 }).qty += l.qty, a), {}));
  const reserved = await reserveStock(need);
  if (!reserved.ok) return NextResponse.json({ error: `Sorry, ${reserved.failedId} does not have enough stock.`, productId: reserved.failedId }, { status: 409 });

  const subtotal = lines.reduce((a, l) => a + l.unitPrice * l.qty, 0);
  const shipping = subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  const order = await saveOrder({ code: makeCode(), customer: { name: customer.name.trim(), phone: customer.phone.trim(), address: customer.address.trim() }, items: lines, subtotal, shipping, total: subtotal + shipping, createdAt: new Date().toISOString() });
  return NextResponse.json(order, { status: 201 });
}
