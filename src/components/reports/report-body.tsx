import type { Definition, FootnoteDefinition, PhrasingContent, RootContent } from "mdast";
import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Callout } from "@/components/reports/callout";
import { CodeBlock } from "@/components/reports/code-block";
import { parseCallout } from "@/lib/reports/callouts";
import type { CompiledReport } from "@/lib/reports/markdown";
import { safeExternalUrl } from "@/lib/url";
import { cn } from "@/lib/utils";

const HEADING_CLASS: Record<number, string> = {
  2: "mt-14 mb-4 text-2xl font-medium tracking-tight md:text-[1.75rem]",
  3: "mt-10 mb-3 text-xl font-medium tracking-tight",
  4: "mt-8 mb-2 text-base font-semibold",
  5: "mt-6 mb-2 font-mono text-xs uppercase tracking-wider text-muted-foreground",
};

const LINK_CLASS =
  "text-foreground underline decoration-vermilion/60 underline-offset-4 transition-colors hover:text-vermilion hover:decoration-vermilion";

interface Context {
  compiled: CompiledReport;
  definitions: Map<string, Definition>;
  footnotes: FootnoteDefinition[];
}

function collect<T extends RootContent["type"]>(nodes: RootContent[], type: T) {
  const found: Extract<RootContent, { type: T }>[] = [];
  const stack = [...nodes];
  while (stack.length > 0) {
    const node = stack.pop() as RootContent;
    if (node.type === type) found.push(node as Extract<RootContent, { type: T }>);
    if ("children" in node) stack.push(...(node.children as RootContent[]));
  }
  return found;
}

function link(url: string, children: ReactNode, key: string | number) {
  if (url.startsWith("#")) {
    return (
      <a key={key} href={url} className={LINK_CLASS}>
        {children}
      </a>
    );
  }
  if (url.startsWith("/") && !url.startsWith("//")) {
    return (
      <Link key={key} href={url} className={LINK_CLASS}>
        {children}
      </Link>
    );
  }
  const external = safeExternalUrl(url);
  if (!external) return <Fragment key={key}>{children}</Fragment>;
  return (
    <a key={key} href={external} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
      {children}
    </a>
  );
}

function inline(nodes: PhrasingContent[], ctx: Context): ReactNode[] {
  return nodes.map((node, i) => {
    switch (node.type) {
      case "text":
        return <Fragment key={i}>{node.value}</Fragment>;
      case "strong":
        return (
          <strong key={i} className="font-semibold text-foreground">
            {inline(node.children, ctx)}
          </strong>
        );
      case "emphasis":
        return <em key={i}>{inline(node.children, ctx)}</em>;
      case "delete":
        return <del key={i}>{inline(node.children, ctx)}</del>;
      case "inlineCode":
        return (
          <code
            key={i}
            className="rounded border border-border bg-secondary/70 px-1.5 py-0.5 font-mono text-[0.86em] text-foreground [overflow-wrap:anywhere]"
          >
            {node.value}
          </code>
        );
      case "break":
        return <br key={i} />;
      case "link":
        return link(node.url, inline(node.children, ctx), i);
      case "linkReference": {
        const def = ctx.definitions.get(node.identifier);
        const children = inline(node.children, ctx);
        return def ? link(def.url, children, i) : <Fragment key={i}>{children}</Fragment>;
      }
      case "image":
        return <Fragment key={i}>{node.alt}</Fragment>;
      case "footnoteReference": {
        const n = ctx.footnotes.findIndex((f) => f.identifier === node.identifier) + 1;
        return (
          <sup key={i} className="ml-0.5 font-mono text-[0.7em]">
            <a href={`#fn-${node.identifier}`} id={`fnref-${node.identifier}`} className="text-vermilion">
              {n > 0 ? n : "?"}
            </a>
          </sup>
        );
      }
      default:
        return null;
    }
  });
}

function figure(node: Extract<RootContent, { type: "image" }>, ctx: Context, key: number) {
  const size = ctx.compiled.images.get(node);
  if (!size) return null;
  return (
    <figure key={key} className="my-8">
      <a
        href={node.url}
        target="_blank"
        rel="noopener"
        className="block overflow-hidden rounded-lg border border-border"
      >
        <Image
          src={node.url}
          alt={node.alt ?? ""}
          width={size.width}
          height={size.height}
          unoptimized
          loading="lazy"
          className="h-auto w-full"
        />
      </a>
      {node.alt ? (
        <figcaption className="mt-2 text-center font-mono text-xs text-muted-foreground">
          {node.alt}
        </figcaption>
      ) : null}
    </figure>
  );
}

function blocks(nodes: RootContent[], ctx: Context): ReactNode[] {
  return nodes.map((node, i) => {
    switch (node.type) {
      case "heading": {
        const info = ctx.compiled.headings.get(node);
        if (!info) return null;
        const Tag = `h${info.level}` as "h2";
        return (
          <Tag key={i} id={info.id} className={cn("scroll-mt-28", HEADING_CLASS[info.level])}>
            {inline(node.children, ctx)}
          </Tag>
        );
      }
      case "paragraph": {
        const only = node.children.length === 1 ? node.children[0] : undefined;
        if (only?.type === "image") return figure(only, ctx, i);
        return (
          <p key={i} className="my-5">
            {inline(node.children, ctx)}
          </p>
        );
      }
      case "code": {
        const lines = ctx.compiled.code.get(node);
        return lines ? <CodeBlock key={i} node={node} lines={lines} /> : null;
      }
      case "blockquote": {
        const callout = parseCallout(node);
        if (callout) {
          return (
            <Callout
              key={i}
              kind={callout.kind}
              fold={callout.fold}
              hasTitle={callout.title.length > 0}
              title={inline(callout.title, ctx)}
            >
              {callout.body.length > 0 ? blocks(callout.body, ctx) : undefined}
            </Callout>
          );
        }
        return (
          <blockquote key={i} className="my-6 border-l-2 border-border pl-5 text-muted-foreground italic">
            {blocks(node.children, ctx)}
          </blockquote>
        );
      }
      case "list": {
        const Tag = node.ordered ? "ol" : "ul";
        return (
          <Tag
            key={i}
            start={node.ordered && node.start && node.start !== 1 ? node.start : undefined}
            className={cn(
              "my-5 space-y-2 pl-6 marker:text-muted-foreground",
              node.ordered ? "list-decimal" : "list-disc",
            )}
          >
            {node.children.map((item, j) => (
              <li key={j} className={cn("pl-1", item.checked != null && "-ml-6 list-none pl-0")}>
                {item.checked != null ? (
                  <input
                    type="checkbox"
                    checked={item.checked}
                    disabled
                    aria-label={item.checked ? "Done" : "Open"}
                    className="mr-2 accent-vermilion"
                  />
                ) : null}
                {tight(item.children, ctx)}
              </li>
            ))}
          </Tag>
        );
      }
      case "table":
        return (
          <div key={i} className="my-7 max-w-full overflow-x-auto rounded-lg border border-border">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-secondary/60">
                <tr>
                  {node.children[0]?.children.map((cell, c) => (
                    <th
                      key={c}
                      scope="col"
                      style={{ textAlign: node.align?.[c] ?? undefined }}
                      className="whitespace-nowrap border-b border-border px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
                    >
                      {inline(cell.children, ctx)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {node.children.slice(1).map((row, r) => (
                  <tr key={r} className="border-b border-border last:border-0">
                    {row.children.map((cell, c) => (
                      <td
                        key={c}
                        style={{ textAlign: node.align?.[c] ?? undefined }}
                        className="px-3 py-2 align-top"
                      >
                        {inline(cell.children, ctx)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "thematicBreak":
        return <hr key={i} className="my-12 border-border" />;
      default:
        return null;
    }
  });
}

function tight(nodes: RootContent[], ctx: Context): ReactNode[] {
  return nodes.map((node, i) =>
    node.type === "paragraph" ? (
      <Fragment key={i}>{inline(node.children, ctx)}</Fragment>
    ) : (
      blocks([node], ctx)[0]
    ),
  );
}

export function ReportBody({ compiled }: { compiled: CompiledReport }) {
  const nodes = compiled.tree.children;
  const definitions = new Map(collect(nodes, "definition").map((d) => [d.identifier, d]));
  const footnotes = collect(nodes, "footnoteDefinition").reverse();
  const ctx: Context = { compiled, definitions, footnotes };

  return (
    <div className="report-body text-[1.0625rem] leading-[1.8] text-foreground/90 [&>*:first-child]:mt-0">
      {blocks(nodes, ctx)}
      {footnotes.length > 0 ? (
        <section
          aria-label="Footnotes"
          className="mt-14 border-t border-border pt-5 text-sm text-muted-foreground"
        >
          <ol className="list-decimal space-y-2 pl-5">
            {footnotes.map((f) => (
              <li key={f.identifier} id={`fn-${f.identifier}`}>
                {tight(f.children, ctx)}{" "}
                <a href={`#fnref-${f.identifier}`} className="text-vermilion" aria-label="Back to text">
                  ↩
                </a>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </div>
  );
}
