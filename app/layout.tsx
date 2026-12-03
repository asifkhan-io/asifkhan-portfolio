import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://asifkhan-portfolio.vercel.app"),
  title: "Asif Khan® — Full-Stack Developer & AI Automation Builder",
  description:
    "Asif Khan is a full-stack developer and software engineering student building thoughtful web products, commerce experiences, and AI-powered workflows.",
  openGraph: {
    title: "Asif Khan® — Full-Stack Developer & AI Automation Builder",
    description:
      "Thoughtful software, built to feel human. Selected work across web products, commerce, and AI-powered workflows.",
    url: "https://asifkhan-portfolio.vercel.app",
    siteName: "Asif Khan®",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Asif Khan® — Full-Stack Developer & AI Automation Builder",
    description:
      "Thoughtful software, built to feel human. Selected work across web products, commerce, and AI-powered workflows.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
