import type { MetadataRoute } from "next";

const siteUrl = "https://asifkhan-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/projects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/projects/clinova`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/projects/notes-app`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/projects/ai-chatbot`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
