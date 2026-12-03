import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/*
 * Every crawler may read the whole site: search engines, AI search and answer engines (so the pages can be cited),
 * and AI training crawlers. Nothing is blocked. The named groups repeat the default on purpose, so the intent is
 * explicit for crawlers that look for their own name. To block a crawler later, add `disallow: "/"` to its group.
 */
const crawlers = [
  "Googlebot",
  "Bingbot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "Amazonbot",
  "meta-externalagent",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...crawlers.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
