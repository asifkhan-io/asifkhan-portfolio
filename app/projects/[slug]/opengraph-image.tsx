import { ImageResponse } from "next/og";
import { ProjectSocialCard } from "../../components/project-social-card";
import { compactCaseStudies } from "../case-study-data";
import { projects } from "../../site-data";

export const alt = "Project case study by Asif Khan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = compactCaseStudies.find((item) => item.slug === slug);
  const project = projects.find((item) => item.caseStudy === `/projects/${slug}`);

  if (!study) {
    return new ImageResponse(
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#10110f", color: "#e8e6df", alignItems: "center", justifyContent: "center", fontSize: 52 }}>
        Asif Khan · Project case study
      </div>,
      size,
    );
  }

  return new ImageResponse(
    <ProjectSocialCard
      number={project?.number ?? "00"}
      category={study.category}
      name={study.projectName}
      summary={study.summary}
    />,
    size,
  );
}
