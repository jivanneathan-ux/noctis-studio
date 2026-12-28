/** Public origin used for canonical metadata, sitemap and robots.txt. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://noctis.studio"
).replace(/\/$/, "");
