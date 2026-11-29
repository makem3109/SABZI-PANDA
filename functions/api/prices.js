export async function onRequest({ request, env }) {
  if (!env.DB) return Response.json({ error: "Database is not configured yet." }, { status: 503 });
  if (request.method === "GET") {
    const { results = [] } = await env.DB.prepare("SELECT product_id, price, unit, updated_at FROM prices ORDER BY product_id").all();
    return Response.json(Object.fromEntries(results.map(row => [row.product_id, { price: Number(row.price), unit: row.unit, updatedAt: row.updated_at }])), { headers: { "Cache-Control": "no-store" } });
  }
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const supplied = request.headers.get("Authorization") || "";
  const expected = env.ADMIN_PASSWORD || "";
  if (!expected || supplied !== "Bearer " + expected) return Response.json({ error: "Unauthorized" }, { status: 401 });
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "Invalid JSON" }, { status: 400 }); }
  if (!Array.isArray(body.prices) || body.prices.length > 200) return Response.json({ error: "Invalid price list" }, { status: 400 });
  const allowedUnits = new Set(["kg", "500g", "250g", "bunch", "piece", "pack"]);
  const now = new Date().toISOString();
  const stmt = env.DB.prepare("INSERT INTO prices (product_id, price, unit, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(product_id) DO UPDATE SET price=excluded.price, unit=excluded.unit, updated_at=excluded.updated_at");
  const batch = [];
  for (const item of body.prices) {
    if (!/^[a-z0-9-]{2,80}$/.test(item.id) || !Number.isFinite(Number(item.price)) || Number(item.price) < 0 || Number(item.price) > 1000000 || !allowedUnits.has(item.unit)) return Response.json({ error: "Invalid product or price entry" }, { status: 400 });
    batch.push(stmt.bind(item.id, Number(item.price), item.unit, now));
  }
  if (batch.length) await env.DB.batch(batch);
  return Response.json({ ok: true, updated: batch.length });
}