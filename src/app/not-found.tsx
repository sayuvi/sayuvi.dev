import Link from "next/link";
import { Container } from "@/components/layout/container";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center">
      <Container className="text-center">
        <p className="font-serif text-6xl text-vermilion">無</p>
        <h1 className="mt-6 text-3xl font-medium tracking-tight">You’ve wandered off the map</h1>
        <p className="mt-3 text-muted-foreground">Looks like this page got lost</p>
        <Link href="/" className="mt-8 inline-block font-mono text-sm hover:text-vermilion">
          ← 帰る / Back home
        </Link>
      </Container>
    </main>
  );
}
