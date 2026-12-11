import type { Blockquote, PhrasingContent, RootContent } from "mdast";

export type Fold = "open" | "closed" | null;

export interface Callout {
  kind: string;
  fold: Fold;
  title: PhrasingContent[];
  body: RootContent[];
}

const MARKER = /^\[!([A-Za-z][\w-]*)\]([+-])?[ \t]*/;

export function parseCallout(quote: Blockquote): Callout | null {
  const [first, ...rest] = quote.children;
  if (first?.type !== "paragraph") return null;
  const [lead, ...inline] = first.children;
  if (lead?.type !== "text") return null;

  const match = MARKER.exec(lead.value);
  if (!match) return null;

  const title: PhrasingContent[] = [];
  const remainder: PhrasingContent[] = [];
  let onTitleLine = true;

  const afterMarker = lead.value.slice(match[0].length);
  for (const node of [{ ...lead, value: afterMarker }, ...inline] as PhrasingContent[]) {
    if (!onTitleLine) {
      remainder.push(node);
      continue;
    }
    if (node.type === "text" && node.value.includes("\n")) {
      const at = node.value.indexOf("\n");
      if (at > 0) title.push({ ...node, value: node.value.slice(0, at) });
      const tail = node.value.slice(at + 1);
      if (tail) remainder.push({ ...node, value: tail });
      onTitleLine = false;
    } else if (node.type === "break") {
      onTitleLine = false;
    } else if (!(node.type === "text" && node.value === "")) {
      title.push(node);
    }
  }

  const body: RootContent[] = [];
  if (remainder.length > 0) body.push({ type: "paragraph", children: remainder });
  body.push(...rest);

  const flag = match[2];
  return {
    kind: (match[1] as string).toLowerCase(),
    fold: flag === "-" ? "closed" : flag === "+" ? "open" : null,
    title,
    body,
  };
}
