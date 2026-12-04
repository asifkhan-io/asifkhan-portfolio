import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compactCaseStudies } from "../case-study-data";
import { CompactCaseStudyPage } from "../case-study-template";

export function generateStaticParams() {
  return compactCaseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = compactCaseStudies.find((item) => item.slug === slug);
  if (!study) return {};
  return {
    title: `${study.projectName} Project Case Study`,
    description: study.summary,
    alternates: { canonical: `/projects/${study.slug}` },
    openGraph: {
      title: `${study.projectName} Project Case Study | Asif Khan`,
      description: study.summary,
      url: `https://asifkhan-portfolio.vercel.app/projects/${study.slug}`,
      type: "article",
      images: [{
        url: `/projects/${study.slug}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${study.projectName} case study by Asif Khan`,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.projectName} Project Case Study | Asif Khan`,
      description: study.summary,
      images: [`/projects/${study.slug}/opengraph-image`],
    },
  };
}

export default async function ProjectCaseStudy({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const study = compactCaseStudies.find((item) => item.slug === slug);
  if (!study) notFound();
  return <CompactCaseStudyPage study={study} />;
}
