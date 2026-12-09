import { cacheLife } from "next/cache";
import { profile } from "@/content/profile";
import { Container } from "./container";

export async function Footer() {
  "use cache";
  cacheLife("days");

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col gap-2 font-mono text-[11px] text-muted-foreground sm:flex-row sm:justify-between">
        <span>
          © {year} · {profile.handle} · 制作
        </span>
        <span>静 · Stillness in code</span>
      </Container>
    </footer>
  );
}
