import { connection } from "next/server";
import { siteUrl } from "@/config/site";
import { profile } from "@/content/profile";

const VALID_DAYS = 365;

export async function GET() {
  await connection();
  const expires = new Date(Date.now() + VALID_DAYS * 24 * 60 * 60 * 1000).toISOString();
  const body = [
    `Contact: mailto:${profile.email}`,
    `Expires: ${expires}`,
    "Preferred-Languages: en, ru, uk",
    `Canonical: ${new URL("/.well-known/security.txt", siteUrl).toString()}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
}
