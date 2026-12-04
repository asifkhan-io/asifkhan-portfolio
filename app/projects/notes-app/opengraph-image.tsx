import { ImageResponse } from "next/og";
import { ProjectSocialCard } from "../../components/project-social-card";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <ProjectSocialCard
      number="02"
      category="Full-stack web application"
      name="Notes app"
      summary="A signed-in notes workspace with user-owned PostgreSQL data and server-side access."
    />,
    size,
  );
}
