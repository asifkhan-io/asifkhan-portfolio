export type Project = {
  number: string;
  name: string;
  type: string;
  description: string;
  outcome: string;
  stack: string;
  image: string;
  href?: string;
  caseStudy?: string;
  source?: string;
  visual: string;
  category: "Web App" | "AI" | "E-commerce" | "Automation";
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Clinova",
    type: "FLAGSHIP · DENTAL BOOKING PRODUCT",
    description:
      "A bilingual dental-clinic booking product with public appointment flows, clinic operations screens, and server-validated scheduling.",
    outcome: "Lets patients request appointments while clinics manage schedules and booking rules.",
    stack: "Next.js · PostgreSQL · Drizzle · Better Auth",
    image: "/projects/clinova-preview.svg",
    href: "https://clinova-beta.vercel.app/",
    caseStudy: "/projects/clinova",
    visual: "clinova",
    category: "Web App",
  },
  {
    number: "02",
    name: "Notes app",
    type: "FULL-STACK WEB APP",
    description:
      "A signed-in notes workspace built on user-scoped PostgreSQL data, Drizzle queries, and a server-rendered Next.js interface.",
    outcome: "Gives signed-in users a private place to create and organize notes.",
    stack: "Next.js · TypeScript · PostgreSQL · Drizzle",
    image: "/projects/notes-preview.svg",
    href: "https://notes-app-black-five-88.vercel.app/",
    caseStudy: "/projects/notes-app",
    source: "https://github.com/asifkhan-io/NotesApp",
    visual: "notes",
    category: "Web App",
  },
  {
    number: "03",
    name: "AI Chatbot",
    type: "AI PRODUCT",
    description:
      "A streaming Groq chat with browser-saved conversations, selectable assistant personas, Markdown replies, and image or text attachments.",
    outcome: "Streams AI replies and keeps conversations available in the browser.",
    stack: "Next.js · React · Groq API · Markdown",
    image: "/projects/chatbot-preview.svg",
    href: "https://asif-chatbot.vercel.app/",
    caseStudy: "/projects/ai-chatbot",
    source: "https://github.com/asifkhan-io/AI-Chatbot",
    visual: "chat",
    category: "AI",
  },
  {
    number: "04",
    name: "BoldStride",
    type: "SHOPIFY STOREFRONT",
    description:
      "A live storefront shaped through Dawn theme customization, with tailored product pages, variants, and metafields built in Liquid.",
    outcome: "Presents a customized Shopify storefront with tailored product details and variants.",
    stack: "Shopify · Liquid · Dawn",
    image: "/projects/boldstride-preview.svg",
    caseStudy: "/projects/boldstride",
    href: "https://boldstride.shop/",
    visual: "shop",
    category: "E-commerce",
  },
  {
    number: "05",
    name: "Travel Me",
    type: "WEB EXPERIENCE",
    description:
      "A Next.js rebuild of the Jadoo travel landing-page experience, with responsive editorial sections and Supabase-backed sign-up and account routes.",
    outcome: "Connects a responsive travel landing page with sign-up and account routes.",
    stack: "Next.js · React · Supabase Auth",
    image: "/projects/travel-me-preview.svg",
    href: "https://travel-me-lilac.vercel.app/",
    caseStudy: "/projects/travel-me",
    source: "https://github.com/asifkhan-io/travel-me",
    visual: "travel",
    category: "Web App",
  },
  {
    number: "06",
    name: "NodeMedCore",
    type: "BUSINESS WEBSITE",
    description:
      "A healthcare services website composed from React sections for services, process, supporting information, and contact, with responsive navigation.",
    outcome: "Brings healthcare services, process information, and contact into one responsive site.",
    stack: "React · Vite · CSS",
    image: "/projects/nodemedcore-preview.svg",
    href: "https://nodemedcore.com/",
    caseStudy: "/projects/nodemedcore",
    source: "https://github.com/asifkhan-io/nodemedcore-react",
    visual: "med",
    category: "Web App",
  },
  {
    number: "07",
    name: "Restaurant Reservations Automation",
    type: "AUTOMATION WORKFLOW",
    description:
      "A Make.com workflow that captures reservations in Airtable and Google Sheets, then sends AI-written SMS messages.",
    outcome: "Routes reservation details into Airtable and Sheets, then prepares SMS follow-ups.",
    stack: "Make.com · Airtable · Google Sheets · OpenAI",
    image: "/projects/reservations-preview.svg",
    caseStudy: "/projects/restaurant-reservations",
    visual: "flow",
    category: "Automation",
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
