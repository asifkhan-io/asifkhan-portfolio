import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CustomCursorLoader } from "./components/custom-cursor-loader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f3ec" },
    { media: "(prefers-color-scheme: dark)", color: "#10110f" },
  ],
};
export const metadata: Metadata = {
  metadataBase: new URL("https://asifkhan-portfolio.vercel.app"),
  title: {
    default: "Asif Khan | Full-Stack & Next.js Developer",
    template: "%s | Asif Khan",
  },
  description:
    "Asif Khan is an Islamabad-based BS Software Engineering student and full-stack developer. Explore Next.js apps and practical AI automation projects.",
  applicationName: "Asif Khan Portfolio",
  authors: [{ name: "Asif Khan", url: "https://asifkhan-portfolio.vercel.app" }],
  creator: "Asif Khan",
  publisher: "Asif Khan",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Asif Khan | Full-Stack & Next.js Developer",
    description:
      "BS Software Engineering student and full-stack developer in Islamabad. Explore Next.js projects, web applications, and AI automation workflows.",
    url: "https://asifkhan-portfolio.vercel.app/",
    siteName: "Asif Khan®",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Asif Khan, full-stack developer and software engineering student",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Asif Khan | Full-Stack Developer",
    description:
      "BS Software Engineering student and full-stack developer building Next.js products and practical AI automations.",
    images: ["/twitter-image"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <CustomCursorLoader />
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
