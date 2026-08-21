import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return [
    { url: base, changeFrequency: "daily", priority: 1 },
    { url: `${base}/jobs`, changeFrequency: "hourly", priority: 0.9 },
    { url: `${base}/companies`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${base}/career-guide`, changeFrequency: "weekly", priority: 0.5 }
  ];
}