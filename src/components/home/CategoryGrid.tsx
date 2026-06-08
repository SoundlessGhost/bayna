import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui/Section";
import { categories } from "@/data/categories";

export function CategoryGrid() {
  return (
    <Section>
      <SectionHeading eyebrow="Collections" title="Shop by category" />
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/shop/${c.slug}`}
            className="group rounded-2xl border border-border bg-surface p-6 transition-shadow hover:shadow-md"
          >
            <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl bg-background">
              <Image
                src="/products/placeholder.svg"
                alt={c.name}
                fill
                sizes="(min-width:640px) 33vw, 100vw"
                className="object-cover"
                unoptimized
              />
            </div>
            <h3 className="font-display text-xl font-semibold">{c.name}</h3>
            <p className="mt-1 text-sm text-muted">{c.description}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand">
              Explore
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
