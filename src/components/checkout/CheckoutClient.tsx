"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/lib/cart/CartContext";
import { customerFieldsSchema, type DeliveryArea } from "@/lib/validation/order";
import { cn, formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { PhoneInput } from "@/components/ui/PhoneInput";
import { Field } from "@/components/ui/Field";

type FieldErrors = Partial<
  Record<"customerName" | "phone" | "address" | "email", string[]>
>;

const AREAS: { value: DeliveryArea; label: string; charge: number }[] = [
  { value: "inside_dhaka", label: "Inside Dhaka", charge: siteConfig.delivery.insideDhaka },
  { value: "outside_dhaka", label: "Outside Dhaka", charge: siteConfig.delivery.outsideDhaka },
];

function optionsLabel(options: Record<string, string> | null): string {
  return options ? Object.values(options).join(", ") : "";
}

export function CheckoutClient() {
  const { items, subtotal, clear, hydrated, setQty, remove } = useCart();
  const [area, setArea] = useState<DeliveryArea>("inside_dhaka");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ orderId: string; total: string } | null>(
    null,
  );

  const deliveryCharge =
    area === "inside_dhaka"
      ? siteConfig.delivery.insideDhaka
      : siteConfig.delivery.outsideDhaka;
  const total = subtotal + deliveryCharge;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const fd = new FormData(e.currentTarget);
    const fields = {
      customerName: String(fd.get("customerName") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      address: String(fd.get("address") ?? ""),
      email: String(fd.get("email") ?? ""),
    };

    const check = customerFieldsSchema.safeParse(fields);
    if (!check.success) {
      setErrors(check.error.flatten().fieldErrors as FieldErrors);
      return;
    }
    if (items.length === 0) {
      setServerError("Your cart is empty.");
      return;
    }
    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          items: items.map((i) => ({
            slug: i.slug,
            options: i.options,
            quantity: i.quantity,
          })),
          deliveryArea: area,
          paymentMethod: "cod",
          company: String(fd.get("company") ?? ""), // honeypot
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        if (json.fieldErrors) setErrors(json.fieldErrors as FieldErrors);
        setServerError(json.error ?? "Something went wrong. Please try again.");
        return;
      }
      clear();
      setSuccess({ orderId: json.orderId, total: json.total ?? formatPrice(total) });
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <Container className="py-16 text-center sm:py-24">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h1 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">Order placed!</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Your order <span className="font-medium text-foreground">{success.orderId}</span> is
          confirmed. We&apos;ll call you shortly to arrange delivery. Pay{" "}
          <span className="font-medium text-foreground">{success.total}</span> on delivery (COD).
        </p>
        <div className="mt-8">
          <ButtonLink href="/shop">Continue shopping</ButtonLink>
        </div>
      </Container>
    );
  }

  if (hydrated && items.length === 0) {
    return (
      <Container className="py-16 text-center sm:py-24">
        <h1 className="font-display text-2xl font-semibold sm:text-3xl">Your cart is empty</h1>
        <p className="mt-3 text-muted">Add something to get started.</p>
        <div className="mt-8">
          <ButtonLink href="/shop">Browse shop</ButtonLink>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-10 sm:py-14">
      <PageHeader title="Checkout" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Checkout" }]} />

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        {/* Delivery details */}
        <form onSubmit={handleSubmit} noValidate className="order-2 space-y-4 lg:order-1">
          <h2 className="font-display text-lg font-semibold">Delivery details</h2>

          <Field label="Full name" name="customerName" required error={errors.customerName} autoComplete="name" />

          <div>
            <label className="text-sm font-medium">
              Phone Number<span className="text-red-500"> *</span>
            </label>
            <PhoneInput error={errors.phone} />
          </div>

          <Field label="Delivery address" name="address" as="textarea" required error={errors.address} autoComplete="street-address" />

          <Field label="Email" name="email" type="email" error={errors.email} autoComplete="email" />

          <fieldset>
            <legend className="text-sm font-medium">
              Delivery area<span className="text-red-500"> *</span>
            </legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {AREAS.map((a) => (
                <label
                  key={a.value}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-sm transition-colors",
                    area === a.value ? "border-brand bg-surface" : "border-border hover:bg-surface",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="deliveryArea"
                      value={a.value}
                      checked={area === a.value}
                      onChange={() => setArea(a.value)}
                      className="accent-brand"
                    />
                    {a.label}
                  </span>
                  <span className="font-medium text-foreground">{formatPrice(a.charge)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Honeypot */}
          <div aria-hidden="true" className="hidden">
            <label>
              Company
              <input name="company" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-muted">
            Payment: <span className="font-medium text-foreground">Cash on Delivery</span>
          </div>

          {serverError && (
            <p role="alert" className="text-sm text-red-600">
              {serverError}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? "Placing order…" : `Place order · ${formatPrice(total)}`}
          </Button>
        </form>

        {/* Order summary */}
        <div className="order-1 lg:order-2">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <h2 className="font-display text-lg font-semibold">Order summary</h2>
            <ul className="mt-4 divide-y divide-border">
              {items.map((it) => {
                const opt = optionsLabel(it.options);
                return (
                  <li key={`${it.slug}-${opt}`} className="flex gap-3 py-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-background">
                      <Image src={it.image} alt={it.name} fill sizes="64px" className="object-cover" unoptimized />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-medium">{it.name}</p>
                          {opt && <p className="text-xs text-muted">{opt}</p>}
                        </div>
                        <p className="shrink-0 font-medium text-foreground">
                          {formatPrice(it.price * it.quantity)}
                        </p>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-border">
                          <button type="button" onClick={() => setQty(it.slug, it.options, it.quantity - 1)} className="flex h-8 w-8 items-center justify-center hover:bg-background" aria-label="Decrease quantity">
                            −
                          </button>
                          <span className="w-8 text-center text-sm">{it.quantity}</span>
                          <button type="button" onClick={() => setQty(it.slug, it.options, it.quantity + 1)} className="flex h-8 w-8 items-center justify-center hover:bg-background" aria-label="Increase quantity">
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(it.slug, it.options)}
                          aria-label={`Remove ${it.name}`}
                          className="inline-flex items-center gap-1 text-sm text-muted hover:text-red-600"
                        >
                          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" />
                          </svg>
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <dl className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="font-medium text-foreground">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">
                  Delivery ({area === "inside_dhaka" ? "Inside Dhaka" : "Outside Dhaka"})
                </dt>
                <dd className="font-medium text-foreground">{formatPrice(deliveryCharge)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-2 text-base">
                <dt className="font-semibold">Total</dt>
                <dd className="font-semibold text-brand">{formatPrice(total)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs text-muted">Pay in cash on delivery.</p>
          </div>
        </div>
      </div>
    </Container>
  );
}
