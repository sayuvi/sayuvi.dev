import type { Code } from "mdast";
import { CopyButton } from "@/components/reports/copy-button";
import type { HighlightedLines } from "@/lib/reports/highlight";

const TITLE = /(?:^|\s)title=(?:"([^"]*)"|'([^']*)')/;

function titleFrom(meta: string | null | undefined) {
  const m = meta ? TITLE.exec(meta) : null;
  return m?.[1] ?? m?.[2];
}

export function CodeBlock({ node, lines }: { node: Code; lines: HighlightedLines }) {
  const title = titleFrom(node.meta);
  const label = title ?? node.lang ?? "text";

  return (
    <figure className="my-7 overflow-hidden rounded-lg border border-border bg-card">
      <figcaption className="flex items-center justify-between gap-3 border-b border-border px-3 py-1">
        <span className="truncate font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {label}
          {title && node.lang ? <span className="ml-2 normal-case opacity-60">{node.lang}</span> : null}
        </span>
        <CopyButton text={node.value} />
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-[1.7] text-[#d9d4c7] md:text-[13px]">
        <code>
          {lines.map((line, row) => (
            <span key={row} className="block min-h-[1.7em] whitespace-pre">
              {line.map((t, i) => (
                <span
                  key={i}
                  style={{
                    color: t.color,
                    fontStyle: t.italic ? "italic" : undefined,
                    fontWeight: t.bold ? 600 : undefined,
                  }}
                >
                  {t.text}
                </span>
              ))}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
