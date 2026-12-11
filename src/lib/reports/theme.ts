import type { ThemeRegistration } from "shiki";

const scopes = (list: string[], foreground: string, fontStyle?: string) => ({
  scope: list,
  settings: { foreground, ...(fontStyle ? { fontStyle } : {}) },
});

export const sayuviTheme: ThemeRegistration = {
  name: "sayuvi",
  type: "dark",
  colors: { "editor.background": "#12100e", "editor.foreground": "#d9d4c7" },
  settings: [
    scopes(["comment", "punctuation.definition.comment"], "#7d7767", "italic"),
    scopes(["string", "punctuation.definition.string", "constant.character"], "#a3c294"),
    scopes(["constant.character.escape"], "#d9b44a"),
    scopes(["constant.numeric", "constant.language", "constant.other"], "#7fb4cf"),
    scopes(["variable.other.constant", "entity.name.constant"], "#7fb4cf"),
    scopes(
      ["keyword", "storage", "keyword.control", "support.type.builtin", "keyword.control.asm"],
      "#ef7a64",
    ),
    scopes(["keyword.operator", "punctuation", "meta.brace"], "#9a9484"),
    scopes(
      ["entity.name.function", "support.function", "meta.function-call entity.name.function"],
      "#e6c98f",
    ),
    scopes(["entity.name.type", "entity.name.class", "support.type", "support.class"], "#c9b1e8"),
    scopes(["variable.parameter", "variable.language", "variable.parameter.register"], "#e8e3d6"),
    scopes(
      ["meta.preprocessor", "entity.name.function.preprocessor", "keyword.control.directive"],
      "#d49a7a",
    ),
    scopes(["entity.name.label", "entity.name.function.label"], "#e6c98f", "bold"),
    scopes(["markup.inserted", "meta.diff.header.to-file"], "#a3c294"),
    scopes(["markup.deleted", "meta.diff.header.from-file"], "#ef7a64"),
    scopes(["invalid"], "#ef5a40"),
  ],
};
