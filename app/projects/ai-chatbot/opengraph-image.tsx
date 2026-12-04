import { ImageResponse } from "next/og";
import { ProjectSocialCard } from "../../components/project-social-card";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <ProjectSocialCard
      number="03"
      category="AI product"
      name="AI Chatbot"
      summary="Streaming Groq chat with saved conversations, assistant personas, and Markdown replies."
      accent="#d7b184"
    />,
    size,
  );
}
