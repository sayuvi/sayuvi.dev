import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import { sayuviTheme } from "./theme";

export interface Token {
  text: string;
  color?: string;
  italic?: boolean;
  bold?: boolean;
}
export type HighlightedLines = Token[][];

const GRAMMARS = {
  asm: () => import("@shikijs/langs/asm"),
  bash: () => import("@shikijs/langs/bash"),
  c: () => import("@shikijs/langs/c"),
  cpp: () => import("@shikijs/langs/cpp"),
  csharp: () => import("@shikijs/langs/csharp"),
  diff: () => import("@shikijs/langs/diff"),
  go: () => import("@shikijs/langs/go"),
  ini: () => import("@shikijs/langs/ini"),
  java: () => import("@shikijs/langs/java"),
  javascript: () => import("@shikijs/langs/javascript"),
  json: () => import("@shikijs/langs/json"),
  llvm: () => import("@shikijs/langs/llvm"),
  lua: () => import("@shikijs/langs/lua"),
  powershell: () => import("@shikijs/langs/powershell"),
  python: () => import("@shikijs/langs/python"),
  rust: () => import("@shikijs/langs/rust"),
  sql: () => import("@shikijs/langs/sql"),
  toml: () => import("@shikijs/langs/toml"),
  typescript: () => import("@shikijs/langs/typescript"),
  xml: () => import("@shikijs/langs/xml"),
  yaml: () => import("@shikijs/langs/yaml"),
} as const;

type Grammar = keyof typeof GRAMMARS;

const ALIASES: Record<string, Grammar> = {
  "c++": "cpp",
  cc: "cpp",
  h: "c",
  hpp: "cpp",
  x86: "asm",
  nasm: "asm",
  masm: "asm",
  x64: "asm",
  assembly: "asm",
  s: "asm",
  py: "python",
  rs: "rust",
  sh: "bash",
  shell: "bash",
  zsh: "bash",
  ps1: "powershell",
  js: "javascript",
  ts: "typescript",
  yml: "yaml",
  cs: "csharp",
  html: "xml",
  ll: "llvm",
};

export function resolveGrammar(lang: string | null | undefined): Grammar | null {
  const key = (lang ?? "").toLowerCase();
  const name = ALIASES[key] ?? key;
  return name in GRAMMARS ? (name as Grammar) : null;
}

let highlighter: Promise<HighlighterCore> | undefined;

const getHighlighter = () => {
  highlighter ??= createHighlighterCore({
    themes: [sayuviTheme],
    langs: [],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
  return highlighter;
};

const FONT_ITALIC = 1;
const FONT_BOLD = 2;

export async function highlight(code: string, lang: string | null | undefined): Promise<HighlightedLines> {
  const grammar = resolveGrammar(lang);
  if (!grammar) return code.split("\n").map((line) => [{ text: line }]);

  const shiki = await getHighlighter();
  if (!shiki.getLoadedLanguages().includes(grammar)) await shiki.loadLanguage(GRAMMARS[grammar]());

  const { tokens } = shiki.codeToTokens(code, { lang: grammar, theme: "sayuvi" });
  return tokens.map((line) =>
    line.map((t) => ({
      text: t.content,
      color: t.color,
      italic: ((t.fontStyle ?? 0) & FONT_ITALIC) !== 0 || undefined,
      bold: ((t.fontStyle ?? 0) & FONT_BOLD) !== 0 || undefined,
    })),
  );
}
