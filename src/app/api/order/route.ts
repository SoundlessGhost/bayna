import type { NextRequest } from "next/server";
import { orderSchema } from "@/lib/validation/order";
import { rateLimit } from "@/lib/rate-limit";
import { getProduct } from "@/data/products";
import { noopChannel, type OrderNotification } from "@/lib/notifications";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export const runtime = "nodejs";

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") ?? "unknown";
}

function makeOrderId(): string {
  const ts = Date.now().toString(36).toUpperCase();
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `RC-${ts}-${rnd}`;
}

export async function POST(req: NextRequest) {
  // 1) Rate limit by IP (anti-spam).
  const limit = rateLimit(`order:${clientIp(req)}`);
  if (!limit.ok) {
    return Response.json(
      { ok: false, error: "Too many requests. Please wait a moment and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  // 2) Parse JSON body.
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // 3) Validate.
  const parsed = orderSchema.safeParse(raw);
  if (!parsed.success) {
    return Response.json(
      {
        ok: false,
        error: "Please check the form and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }
  const data = parsed.data;

  // 4) Honeypot — silently accept bots without notifying the client.
  if (data.company && data.company.length > 0) {
    return Response.json({ ok: true, orderId: makeOrderId() });
  }

  // 5) Resolve each item server-side (authoritative name + price, stock check).
  const resolvedItems: OrderNotification["items"] = [];
  for (const item of data.items) {
    const product = getProduct(item.slug);
    if (!product || !product.inStock) {
      return Response.json(
        { ok: false, error: "One or more items are no longer available." },
        { status: 409 },
      );
    }
    const opts = item.options ? Object.values(item.options).filter(Boolean) : [];
    resolvedItems.push({
      name: product.name + (opts.length ? ` (${opts.join(", ")})` : ""),
      qty: item.quantity,
      price: product.price,
    });
  }

  // 6) Server-authoritative delivery charge + totals.
  const subtotal = resolvedItems.reduce((sum, r) => sum + r.price * r.qty, 0);
  const deliveryCharge =
    data.deliveryArea === "inside_dhaka"
      ? siteConfig.delivery.insideDhaka
      : siteConfig.delivery.outsideDhaka;
  const total = subtotal + deliveryCharge;

  const orderId = makeOrderId();
  const notification: OrderNotification = {
    orderId,
    customerName: data.customerName,
    customerPhone: data.phone,
    address: data.address,
    items: resolvedItems,
    subtotal,
    deliveryArea: data.deliveryArea,
    deliveryCharge,
    total,
    placedAt: new Date().toISOString(),
  };

  // Structured order log — appears in server/hosting logs so orders are never
  // silently lost before Phase 6 notifications are wired.
  console.info("[order]", JSON.stringify(notification));

  // 7) Notify client. Phase 6 wires real SMS + email; no-op for now.
  //    A notification failure must NEVER fail a COD order.
  try {
    await noopChannel.send(notification);
  } catch {
    // TODO Phase 6: log notification failures for retry.
  }

  return Response.json({
    ok: true,
    orderId,
    subtotal: formatPrice(subtotal),
    deliveryCharge: formatPrice(deliveryCharge),
    total: formatPrice(total),
  });
}
