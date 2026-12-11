export type ProjectKind = "Security" | "Embedded" | "Software" | "Games" | "Web";
export type ProjectStatus = "Live" | "In progress" | "Prototype" | "Concept";

export interface Project {
  id: string;
  name: string;
  kanji: string;
  year: string;
  kind: ProjectKind;
  status: ProjectStatus;
  summary: string;
  tags: readonly string[];
  href?: string;
}

export interface ToolGroup {
  title: string;
  items: readonly string[];
}

export interface SocialLink {
  name: string;
  handle: string;
  href: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface Timezone {
  label: string;
  tz: string;
}

export interface Profile {
  handle: string;
  kana: string;
  verticalText: string;
  tagline: string;
  focus: string;
  email: string;
  timezones: readonly Timezone[];
  lead: string;
  facts: readonly Fact[];
  statements: readonly string[];
}
