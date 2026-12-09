"use client";

import { RefreshCcwIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-svh place-items-center">
      <Container className="text-center">
        <p className="font-serif text-6xl text-vermilion">乱</p>
        <h1 className="mt-6 text-3xl font-medium tracking-tight">The thread snapped</h1>
        <p className="mt-3 text-muted-foreground">Something broke on our end</p>
        <Button className="mt-8 font-mono text-sm" onClick={reset}>
          <HugeiconsIcon icon={RefreshCcwIcon} />
          Try again
        </Button>
      </Container>
    </main>
  );
}
