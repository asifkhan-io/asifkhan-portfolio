import type { MetadataRoute } from "next";
import { projects } from "./site-data";

const siteUrl = "https://asifkhan-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/projects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const caseStudies: MetadataRoute.Sitemap = projects.flatMap(({ caseStudy }) =>
    caseStudy
      ? [{ url: new URL(caseStudy, siteUrl).toString(), changeFrequency: "monthly" as const, priority: 0.8 }]
      : [],
  );

  return [...staticPages, ...caseStudies];
}
