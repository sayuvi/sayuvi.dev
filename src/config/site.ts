function resolveSiteUrl(): URL {
  try {
    return new URL(process.env.SITE_URL ?? "http://localhost:3000");
  } catch {
    return new URL("http://localhost:3000");
  }
}

export const siteUrl = resolveSiteUrl();

export const site = {
  name: "sayuvi! - Software Engineer",
  description:
    "sayuvi! - software engineer from Ukraine. Breaks binaries, pokes at kernels <3. Builds quiet, fast software in C/C++, Rust, TypeScript and Python.",
  themeColor: "#0b0a09",
} as const;
