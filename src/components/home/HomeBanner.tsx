import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SearchBar } from "@/components/layout/SearchBar";

export function HomeBanner() {
  return (
    <section className="border-b border-border bg-brand/5">
      <Container className="grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center rounded-full bg-background px-3 py-1 text-xs font-medium text-brand ring-1 ring-border">
            Cash on delivery nationwide
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Everything you need, delivered
          </h1>
          <p className="mt-4 max-w-md text-lg text-muted">
            Shop fashion, books, accessories and more — great prices, fast delivery
            across Bangladesh.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/shop" size="lg">
              Shop all
            </ButtonLink>
            <ButtonLink href="/shop/t-shirt" variant="outline" size="lg">
              Browse T-Shirts
            </ButtonLink>
          </div>
          <div className="mt-6 max-w-md lg:hidden">
            <SearchBar />
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-8 text-white shadow-sm sm:p-10">
            <p className="text-sm font-medium uppercase tracking-widest text-white/80">
              Deals
            </p>
            <p className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Big savings,
              <br />
              every day
            </p>
            <p className="mt-3 max-w-xs text-white/90">
              Discounts across T-shirts, books and more.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-white px-6 text-sm font-medium text-brand transition-colors hover:bg-white/90"
            >
              Shop deals
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
