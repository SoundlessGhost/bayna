import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { digitsOnly } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Track Order",
  description: "Track your cash-on-delivery order. Keep your order ID handy and contact us for status.",
  alternates: { canonical: "/track-order" },
};

export default function TrackOrderPage() {
  const { contact } = siteConfig;
  const waDigits = contact.whatsapp.replace(/\D/g, "");

  return (
    <main className="flex-1">
      <Section>
        <PageHeader
          title="Track your order"
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Track Order" }]}
        />

        <div className="mt-8 max-w-xl rounded-2xl border border-border bg-surface p-6">
          <p className="text-muted">
            After you place an order you&apos;ll receive an{" "}
            <strong className="text-foreground">order ID</strong> (for example,{" "}
            <span className="rounded bg-background px-1.5 py-0.5 font-mono text-sm text-foreground">
              RC-XXXXXX-XXXX
            </span>
            ). To check the status of your cash-on-delivery order, contact us with
            that ID and we&apos;ll update you right away.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={`tel:${digitsOnly(contact.phone)}`}>Call to track</ButtonLink>
            <ButtonLink href={`https://wa.me/${waDigits}`} variant="outline">
              WhatsApp us
            </ButtonLink>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted">
          Tip: keep the confirmation screen or note down your order ID right after
          ordering.
        </p>
      </Section>
    </main>
  );
}
