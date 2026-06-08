import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/brand/Logo";
import { MobileNav } from "./MobileNav";
import { SearchBar } from "./SearchBar";
import { CategoryBar } from "./CategoryBar";
import { CartButton } from "@/components/cart/CartButton";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <Container>
        <div className="flex h-16 items-center gap-3">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Bayna home">
            <Logo className="text-2xl sm:text-3xl" />
          </Link>

          <SearchBar className="mx-2 hidden flex-1 md:block" />

          <div className="ml-auto flex items-center gap-1">
            <Link
              href="/track-order"
              className="hidden rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface lg:inline-flex"
            >
              Track Order
            </Link>
            <CartButton />
            <MobileNav />
          </div>
        </div>

        <div className="pb-3 md:hidden">
          <SearchBar />
        </div>
      </Container>

      <CategoryBar />
    </header>
  );
}
