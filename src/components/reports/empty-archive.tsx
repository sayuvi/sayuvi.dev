import Link from "next/link";
import { Enso } from "@/components/graphics/enso";

export function EmptyArchive() {
  return (
    <div className="flex flex-col items-start gap-6 border-y border-border py-16 md:py-24">
      <Enso className="size-24 text-border md:size-32" />
      <div>
        <h2 className="text-2xl font-medium tracking-tight">Nothing here yet</h2>
        <p className="mt-2 max-w-[46ch] leading-relaxed text-muted-foreground">
          The first write-up is still on the bench. Reverse engineering and forensics notes will land here
          once they are clean enough to read.
        </p>
      </div>
      <div className="flex gap-5 font-mono text-sm">
        <Link href="/" className="transition-colors hover:text-vermilion">
          ← Home
        </Link>
        <a href="/reports/feed.xml" className="text-muted-foreground transition-colors hover:text-vermilion">
          RSS
        </a>
      </div>
    </div>
  );
}
