export type CompactCaseStudy = {
  slug: string;
  projectName: string;
  category: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  learned: string;
  live?: string;
  source?: string;
};

export const compactCaseStudies: CompactCaseStudy[] = [
  {
    slug: "boldstride",
    projectName: "BoldStride",
    category: "E-COMMERCE · SHOPIFY",
    title: "A storefront shaped around the product.",
    summary: "A Shopify storefront customized from Dawn with Liquid product details, variants, and metafields.",
    problem: "The storefront needed product pages that could present tailored details alongside selectable product variants.",
    solution: "I customized Shopify’s Dawn theme with Liquid, shaping the product pages and using metafields for additional product content.",
    stack: ["Shopify", "Liquid", "Dawn theme", "Metafields"],
    learned: "Theme customization works best when product content and merchandising needs inform the page structure from the start.",
    live: "https://boldstride.shop/",
  },
  {
    slug: "travel-me",
    projectName: "Travel Me",
    category: "WEB EXPERIENCE · NEXT.JS",
    title: "A travel landing page with account flows.",
    summary: "A responsive Next.js rebuild of the Jadoo travel landing-page experience, with Supabase-backed sign-up and account routes.",
    problem: "The project called for a responsive rebuild of a travel landing-page experience, alongside sign-up and account routes.",
    solution: "I rebuilt the page in Next.js and connected the account routes to Supabase Auth.",
    stack: ["Next.js", "React", "Supabase Auth"],
    learned: "A landing page and account flow have different jobs; keeping their structure clear helps the presentation stay focused while the app supports sign-up.",
    live: "https://travel-me-lilac.vercel.app/",
    source: "https://github.com/asifkhan-io/travel-me",
  },
  {
    slug: "nodemedcore",
    projectName: "NodeMedCore",
    category: "BUSINESS WEBSITE · HEALTHCARE",
    title: "Healthcare services, clearly organized.",
    summary: "A responsive healthcare services website built from React sections for services, process, supporting information, and contact.",
    problem: "The site needed to bring service information, an explanation of the process, supporting details, and a contact path together.",
    solution: "I composed the site from reusable React sections and added responsive navigation to move between its content areas.",
    stack: ["React", "Vite", "CSS"],
    learned: "For service websites, clear information hierarchy and responsive navigation are central to making the content easy to explore.",
    live: "https://nodemedcore.com/",
    source: "https://github.com/asifkhan-io/nodemedcore-react",
  },
  {
    slug: "restaurant-reservations",
    projectName: "Restaurant Reservations Automation",
    category: "AUTOMATION · RESERVATIONS",
    title: "Reservation details into a follow-up workflow.",
    summary: "A Make.com workflow that records reservations in Airtable and Google Sheets, then prepares AI-written SMS messages.",
    problem: "Reservation information needed to be captured in the connected records and carried into a guest follow-up message.",
    solution: "The Make.com scenario sends reservation details to Airtable and Google Sheets, then uses OpenAI to draft SMS follow-ups.",
    stack: ["Make.com", "Airtable", "Google Sheets", "OpenAI"],
    learned: "Automation depends on passing consistent reservation details between each service, so each step needs a clear input and output.",
  },
];
