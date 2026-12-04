export type Project = {
  number: string;
  name: string;
  type: string;
  description: string;
  stack: string;
  href?: string;
  caseStudy?: string;
  source?: string;
  visual: string;
  label: string;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Clinova",
    type: "FLAGSHIP · DENTAL BOOKING PRODUCT",
    description:
      "A bilingual dental-clinic booking product with public appointment flows, clinic operations screens, and server-validated scheduling.",
    stack: "Next.js · PostgreSQL · Drizzle · Better Auth",
    href: "https://clinova-beta.vercel.app/",
    caseStudy: "/projects/clinova",
    visual: "clinova",
    label: "CARE / 01",
  },
  {
    number: "02",
    name: "Notes, with a proper foundation",
    type: "FULL-STACK WEB APP",
    description:
      "A signed-in notes workspace built on user-scoped PostgreSQL data, Drizzle queries, and a server-rendered Next.js interface.",
    stack: "Next.js · TypeScript · PostgreSQL · Drizzle",
    href: "https://notes-app-black-five-88.vercel.app/",
    caseStudy: "/projects/notes-app",
    source: "https://github.com/asifkhan-io/NotesApp",
    visual: "notes",
    label: "N / 02",
  },
  {
    number: "03",
    name: "A conversational AI interface",
    type: "AI PRODUCT",
    description:
      "A streaming Groq chat with browser-saved conversations, selectable assistant personas, Markdown replies, and image or text attachments.",
    stack: "Next.js · React · Groq API · Markdown",
    href: "https://asif-chatbot.vercel.app/",
    caseStudy: "/projects/ai-chatbot",
    source: "https://github.com/asifkhan-io/AI-Chatbot",
    visual: "chat",
    label: "AI / 03",
  },
  {
    number: "04",
    name: "BoldStride",
    type: "SHOPIFY STOREFRONT",
    description:
      "A live storefront shaped through Dawn theme customization, with tailored product pages, variants, and metafields built in Liquid.",
    stack: "Shopify · Liquid · Dawn",
    href: "https://boldstride.shop/",
    visual: "shop",
    label: "SHOP / 04",
  },
  {
    number: "05",
    name: "Travel Me",
    type: "WEB EXPERIENCE",
    description:
      "A Next.js rebuild of the Jadoo travel landing-page experience, with responsive editorial sections and Supabase-backed sign-up and account routes.",
    stack: "Next.js · React · Supabase Auth",
    href: "https://travel-me-lilac.vercel.app/",
    source: "https://github.com/asifkhan-io/travel-me",
    visual: "travel",
    label: "WEB / 05",
  },
  {
    number: "06",
    name: "NodeMedCore",
    type: "BUSINESS WEBSITE",
    description:
      "A healthcare services website composed from React sections for services, process, supporting information, and contact, with responsive navigation.",
    stack: "React · Vite · CSS",
    href: "https://nodemedcore.com/",
    source: "https://github.com/asifkhan-io/nodemedcore-react",
    visual: "med",
    label: "WEB / 06",
  },
  {
    number: "07",
    name: "Restaurant reservations, connected",
    type: "AUTOMATION WORKFLOW",
    description:
      "A Make.com workflow that captures reservations in Airtable and Google Sheets, then sends AI-written SMS messages.",
    stack: "Make.com · Airtable · Google Sheets · OpenAI",
    visual: "flow",
    label: "FLOW / 07",
  },
];

export const capabilities = [
  "TypeScript",
  "React",
  "Next.js App Router",
  "Shopify & Liquid",
  "PostgreSQL",
  "Drizzle ORM",
  "Supabase",
  "LLM integrations",
  "Make.com",
];
