import { NextResponse } from "next/server";
import { getProduct } from "@/lib/repo";

export const dynamic = "force-dynamic";

// GET /api/products/runner-01
export async function GET(_req, { params }) {
  const { id } = await params;
  const p = await getProduct(id);
  return p ? NextResponse.json(p) : NextResponse.json({ error: "Product not found" }, { status: 404 });
}
