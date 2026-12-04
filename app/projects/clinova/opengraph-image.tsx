import { ImageResponse } from "next/og";
import { ProjectSocialCard } from "../../components/project-social-card";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <ProjectSocialCard
      number="01"
      category="Dental booking product"
      name="Clinova"
      summary="Bilingual dental clinic booking with server-validated schedules and clinic operations."
      accent="#91d3b7"
    />,
    size,
  );
}
