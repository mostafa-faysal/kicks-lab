import { NextResponse } from "next/server";
import { listProducts, usingDatabase } from "@/lib/repo";

export const dynamic = "force-dynamic";

// GET /api/products?category=Running -> products with live stock
export async function GET(request) {
  const category = new URL(request.url).searchParams.get("category");
  const products = await listProducts(category);
  return NextResponse.json({ currency: "EGP", persistent: usingDatabase(), products });
}
