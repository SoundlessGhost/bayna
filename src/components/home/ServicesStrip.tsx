import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type Service = { title: string; desc: string; icon: ReactNode };

const iconProps = {
  className: "h-6 w-6",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const services: Service[] = [
  {
    title: "Cash on Delivery",
    desc: "Pay when you receive",
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Fast Shipping",
    desc: "Delivery across Bangladesh",
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7z" />
        <circle cx="7" cy="18" r="1.6" />
        <circle cx="17" cy="18" r="1.6" />
      </svg>
    ),
  },
  {
    title: "Easy Returns",
    desc: "Hassle-free exchange",
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M3 8a8 8 0 0 1 14-3" />
        <path d="M17 3v4h-4" />
        <path d="M21 16a8 8 0 0 1-14 3" />
        <path d="M7 21v-4h4" />
      </svg>
    ),
  },
  {
    title: "Support",
    desc: "We're here to help",
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M4 12a8 8 0 0 1 16 0v5a2 2 0 0 1-2 2h-2v-6h4M4 12v5a2 2 0 0 0 2 2h2v-6H4" />
      </svg>
    ),
  },
];

export function ServicesStrip() {
  return (
    <section className="border-b border-border bg-background">
      <Container className="grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
        {services.map((s) => (
          <div key={s.title} className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-brand">
              {s.icon}
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">{s.title}</p>
              <p className="text-xs text-muted">{s.desc}</p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}
