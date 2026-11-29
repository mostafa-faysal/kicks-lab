import { PRODUCTS } from "./seed";

// Data layer. Uses Neon Postgres when DATABASE_URL is set (persistent), otherwise an in-memory store (demo).
const g = globalThis;
if (!g.__kicks) g.__kicks = { products: PRODUCTS.map((p) => ({ ...p })), orders: [] };
const mem = g.__kicks;

export const makeCode = () => "KL-" + Math.random().toString(36).slice(2, 8).toUpperCase();
export const usingDatabase = () => Boolean(process.env.DATABASE_URL);

let sqlClient;
async function sql() {
  if (!sqlClient) {
    const { neon } = await import("@neondatabase/serverless");
    sqlClient = neon(process.env.DATABASE_URL);
  }
  return sqlClient;
}

let ready;
async function ensureSchema() {
  if (!ready) ready = (async () => {
    const q = await sql();
    await q`CREATE TABLE IF NOT EXISTS products (id text PRIMARY KEY, name text NOT NULL, category text NOT NULL, price int NOT NULL, stock int NOT NULL, color text, accent text)`;
    await q`CREATE TABLE IF NOT EXISTS orders (code text PRIMARY KEY, customer jsonb NOT NULL, items jsonb NOT NULL, subtotal int NOT NULL, shipping int NOT NULL, total int NOT NULL, created_at timestamptz DEFAULT now())`;
    for (const p of PRODUCTS) await q`INSERT INTO products (id,name,category,price,stock,color,accent) VALUES (${p.id},${p.name},${p.category},${p.price},${p.stock},${p.color},${p.accent}) ON CONFLICT DO NOTHING`;
  })();
  return ready;
}

// Database rows hold price and stock. Everything else (photo, badge, colours) comes from seed.js. Rows not in the seed are ignored.
const enrich = (row) => { const base = PRODUCTS.find((p) => p.id === row.id); return base ? { ...base, price: row.price, stock: row.stock } : null; };

export async function listProducts(category) {
  if (usingDatabase()) {
    await ensureSchema(); const q = await sql();
    return category && category !== "All"
      ? (await q`SELECT * FROM products WHERE category = ${category} ORDER BY price`).map(enrich).filter(Boolean)
      : (await q`SELECT * FROM products ORDER BY price`).map(enrich).filter(Boolean);
  }
  return mem.products.filter((p) => !category || category === "All" || p.category === category);
}

export async function getProduct(id) {
  if (usingDatabase()) { await ensureSchema(); const q = await sql(); const row = (await q`SELECT * FROM products WHERE id = ${id}`)[0]; return row ? enrich(row) : null; }
  return mem.products.find((p) => p.id === id) ?? null;
}

// Reserves stock atomically per line; if one line fails, earlier lines are put back.
export async function reserveStock(lines) {
  const done = [];
  for (const { id, qty } of lines) {
    let ok;
    if (usingDatabase()) {
      const q = await sql();
      ok = (await q`UPDATE products SET stock = stock - ${qty} WHERE id = ${id} AND stock >= ${qty} RETURNING id`).length > 0;
    } else {
      const p = mem.products.find((x) => x.id === id);
      ok = p && p.stock >= qty; if (ok) p.stock -= qty;
    }
    if (!ok) { await releaseStock(done); return { ok: false, failedId: id }; }
    done.push({ id, qty });
  }
  return { ok: true };
}

async function releaseStock(lines) {
  for (const { id, qty } of lines) {
    if (usingDatabase()) { const q = await sql(); await q`UPDATE products SET stock = stock + ${qty} WHERE id = ${id}`; }
    else { const p = mem.products.find((x) => x.id === id); if (p) p.stock += qty; }
  }
}

export async function saveOrder(order) {
  if (usingDatabase()) {
    const q = await sql();
    await q`INSERT INTO orders (code,customer,items,subtotal,shipping,total) VALUES (${order.code},${JSON.stringify(order.customer)},${JSON.stringify(order.items)},${order.subtotal},${order.shipping},${order.total})`;
  } else mem.orders.push(order);
  return order;
}

export async function getOrder(code) {
  if (usingDatabase()) {
    await ensureSchema(); const q = await sql();
    const r = (await q`SELECT code, customer, items, subtotal, shipping, total, created_at AS "createdAt" FROM orders WHERE code = ${code}`)[0];
    return r ?? null;
  }
  return mem.orders.find((o) => o.code === code) ?? null;
}
