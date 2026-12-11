const FALLBACK = process.env.NODE_ENV === "production" ? "https://sayuvi.dev" : "http://localhost:3000";

function resolveSiteUrl(): URL {
  try {
    return new URL(process.env.SITE_URL ?? FALLBACK);
  } catch {
    return new URL(FALLBACK);
  }
}

export const siteUrl = resolveSiteUrl();

export const site = {
  name: "sayuvi! - Software Engineer",
  description:
    "sayuvi! - software engineer from Ukraine. Breaks binaries, pokes at kernels <3. Builds quiet, fast software in C/C++, Rust, TypeScript and Python.",
  themeColor: "#0b0a09",
} as const;
