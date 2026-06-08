import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center py-24">
      <Container className="text-center">
        <Logo className="text-3xl" />
        <p className="mt-6 text-sm font-medium uppercase tracking-widest text-brand">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href="/">Go home</ButtonLink>
          <ButtonLink href="/shop" variant="outline">
            Browse shop
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
