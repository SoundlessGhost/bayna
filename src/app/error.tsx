"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // TODO Phase 6+: pipe to an error-reporting service.
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 items-center justify-center py-24">
      <Container className="text-center">
        <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          Something went wrong
        </h1>
        <p className="mt-3 text-muted">
          An unexpected error occurred. Please try again.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button onClick={reset}>Try again</Button>
          <ButtonLink href="/" variant="outline">
            Go home
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
