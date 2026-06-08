import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { categories } from "@/data/categories";

const chip =
  "whitespace-nowrap rounded-full px-3 py-1.5 text-foreground/80 transition-colors hover:bg-background hover:text-brand";

export function CategoryBar() {
  return (
    <div className="border-t border-border bg-surface">
      <Container>
        <nav aria-label="Categories" className="flex items-center gap-1 overflow-x-auto py-2 text-sm">
          <Link href="/shop" className={chip}>
            All
          </Link>
          {categories.map((c) => (
            <Link key={c.slug} href={`/shop/${c.slug}`} className={chip}>
              {c.name}
            </Link>
          ))}
          <span className="ml-auto hidden items-center gap-1 sm:flex">
            <Link href="/about" className={chip}>
              About
            </Link>
            <Link href="/contact" className={chip}>
              Contact
            </Link>
          </span>
        </nav>
      </Container>
    </div>
  );
}
