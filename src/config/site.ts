export type ProjectStatus = "live" | "wip" | "paused";

export type Project = {
  title: string;
  kana: string;
  summary: string;
  tags: string[];
  status: ProjectStatus;
  href?: string;
  repo?: string;
  accent?: "shu" | "glow";
  wide?: boolean;
};

export type LinkItem = {
  label: string;
  ja: string;
  handle: string;
  href?: string;
  copy?: string;
};

export type StackGroup = { title: string; items: string[] };

export const site = {
  handle: "sayuvi",
  kana: "サユヴィ",
  url: "https://sayuvi.dev", // TODO: real domain
  title: "sayuvi, developer",
  description:
    "Portfolio and links of sayuvi, a developer building web apps, Telegram bots and games.",
  role: "Full-stack developer", // TODO: real role
  vertical: "夜型の開発者",
  tagline: "I build fast, quiet software for the web, Telegram and games.",

  timezone: "Europe/Kyiv", // TODO: real timezone

  discordId: "", // TODO: real Discord ID

  about: [
    "I am sayuvi! I build for the web, for Telegram and for games: small, sharp tools with careful details.",
    "I like fast interfaces, clean code and projects that feel alive when you touch them.",
  ],
  facts: [
    { label: "Focus", value: "Web apps, bots, game development" },
    { label: "Core", value: "TypeScript, Python, C++" },
    { label: "Now", value: "Exploring Unreal Engine 5" },
  ],

  projects: [
    {
      title: "noxath",
      kana: "動画ボット",
      summary:
        "A Telegram bot that downloads video from a link and sends it back. Async Python on aiogram with yt-dlp, released automatically and deployed to a VPS.",
      tags: ["Python", "aiogram", "yt-dlp", "uv", "semantic-release"],
      status: "live",
      accent: "shu",
      wide: true,
      // href: "https://t.me/your_bot", // TODO
      // repo: "owner/noxath-bot", // TODO
    },
    {
      title: "Life sim",
      kana: "生活シム",
      summary:
        "An open-world life simulation in Unreal Engine 5: an apartment, a family, a job, shops, a phone and relationships. Working title.",
      tags: ["Unreal Engine 5", "C++"],
      status: "wip",
      accent: "glow",
    },
    {
      title: "sayuvi.dev",
      kana: "このサイト",
      summary:
        "This site. Next.js and TypeScript, a live Discord status over WebSocket, a command menu and glowing project cards.",
      tags: ["Next.js", "React", "TypeScript"],
      status: "live",
      accent: "glow",
      // repo: "owner/sayuvi", // TODO
    },
  ] satisfies Project[],

  stack: {
    core: [
      { name: "TypeScript", note: "web, tooling" },
      { name: "Python", note: "bots, scripts" },
      { name: "JavaScript", note: "everywhere" },
      { name: "C++", note: "low level, games" },
    ],
    groups: [
      { title: "Web", items: ["Next.js", "React", "Node.js"] },
      { title: "Bots", items: ["aiogram", "yt-dlp"] },
      { title: "Games", items: ["Unreal Engine 5"] },
      { title: "Workflow", items: ["Git", "Linux", "uv", "semantic-release", "Dokploy"] },
    ] satisfies StackGroup[],
  },

  // TODO: replace with real one
  links: [
    { label: "GitHub", ja: "コード", handle: "@sayuvi", href: "https://github.com/sayuvi" },
    { label: "Telegram", ja: "連絡", handle: "@sayuvi", href: "https://t.me/sayuvi" },
    { label: "Discord", ja: "チャット", handle: "sayuvi", copy: "sayuvi" },
    { label: "Email", ja: "メール", handle: "hello@sayuvi.dev", copy: "hello@sayuvi.dev" },
  ] satisfies LinkItem[],
};
