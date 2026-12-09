import { profile } from "@/content/profile";
import { Container } from "./container";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col gap-2 font-mono text-[11px] text-muted-foreground">
        <span>© 2026 {profile.handle}</span>
      </Container>
    </footer>
  );
}
