const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Asif Khan",
  url: "https://asifkhan-portfolio.vercel.app/",
  jobTitle: "Full-Stack Developer and AI Automation Enthusiast",
  description:
    "BS Software Engineering student at International Islamic University Islamabad and full-stack developer based in Islamabad, Pakistan.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  sameAs: [
    "https://github.com/asifkhan-io",
    "https://linkedin.com/in/asif-khan-547105375",
  ],
  knowsAbout: [
    "Full-stack web development",
    "Next.js",
    "React",
    "TypeScript",
    "PostgreSQL",
    "AI automation",
    "Shopify and Liquid",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Asif Khan Portfolio",
  url: "https://asifkhan-portfolio.vercel.app/",
  inLanguage: "en",
  publisher: {
    "@type": "Person",
    name: "Asif Khan",
    url: "https://asifkhan-portfolio.vercel.app/",
  },
};

export function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
