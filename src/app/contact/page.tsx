import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";
import { digitsOnly } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} — call, WhatsApp, or email us. Cash on delivery across Bangladesh.`,
  alternates: { canonical: "/contact" },
};

function ContactCard({
  label,
  value,
  href,
  icon,
}: {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
}) {
  return (
    <a
      href={href}
      className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-brand"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-background text-brand">
        {icon}
      </span>
      <span>
        <span className="block text-sm text-muted">{label}</span>
        <span className="block font-medium text-foreground">{value}</span>
      </span>
    </a>
  );
}

const iconCls = "h-5 w-5";

export default function ContactPage() {
  const { contact } = siteConfig;
  const waDigits = contact.whatsapp.replace(/\D/g, "");

  return (
    <main className="flex-1">
      <Section>
        <PageHeader
          title="Contact us"
          subtitle="We're happy to help with sizing, orders, or anything else."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <ContactCard
            label="Call us"
            value={contact.phone}
            href={`tel:${digitsOnly(contact.phone)}`}
            icon={
              <svg viewBox="0 0 24 24" className={iconCls} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
              </svg>
            }
          />
          <ContactCard
            label="WhatsApp"
            value={contact.whatsapp}
            href={`https://wa.me/${waDigits}`}
            icon={
              <svg viewBox="0 0 24 24" className={iconCls} fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15l-1 4 4.1-1A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4-1l-3 .8.8-2.9A8 8 0 1 1 12 20zm4.4-5.6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.2 0-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-1 2.2 5.3 5.3 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c2.3.9 2.3.6 2.7.6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z" />
              </svg>
            }
          />
          <ContactCard
            label="Email"
            value={contact.email}
            href={`mailto:${contact.email}`}
            icon={
              <svg viewBox="0 0 24 24" className={iconCls} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            }
          />
          <ContactCard
            label="Address"
            value={contact.address}
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`}
            icon={
              <svg viewBox="0 0 24 24" className={iconCls} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            }
          />
        </div>

        <p className="mt-8 text-sm text-muted">
          Support hours: Saturday–Thursday, 10:00–20:00 (BST).
        </p>
      </Section>
    </main>
  );
}
