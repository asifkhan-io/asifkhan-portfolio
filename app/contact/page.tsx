import type { Metadata } from "next";
import Link from "next/link";
import { BackToTop } from "../components/back-to-top";
import { ContactForm } from "../components/contact-form";
import { SiteHeader } from "../components/site-header";

export const metadata: Metadata = {
  title: { absolute: "Contact Asif Khan | Full-Stack Developer" },
  description:
    "Contact Asif Khan, a BS Software Engineering student and full-stack developer in Islamabad, Pakistan, about projects, collaboration, or remote opportunities.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Asif Khan | Full-Stack Developer",
    description:
      "Get in touch with Asif Khan about full-stack web development, projects, and remote opportunities.",
    url: "https://asifkhan-portfolio.vercel.app/contact",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Contact Asif Khan, full-stack developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Asif Khan | Full-Stack Developer",
    description:
      "Get in touch with Asif Khan about full-stack web development, projects, and remote opportunities.",
    images: ["/twitter-image"],
  },
};

export default function ContactPage() {
  return (
    <>
      <Link className='skip-link' href='#main-content'>
        Skip to content
      </Link>
      <SiteHeader />
      <main id='main-content' className='content-page'>
        <header className='content-page-heading page-shell'>
          <p className='section-index'>CONTACT ASIF KHAN</p>
          <h1 className='content-page-title'>
            Let&apos;s build
            <br />
            <span>something that matters.</span>
          </h1>
          <p className='content-page-lede'>
            I’m open to remote opportunities, thoughtful collaborations, and
            conversations about useful web products and practical AI
            automations. I’m based in Islamabad, Pakistan.
          </p>
          <div className='content-page-links'>
            <a
              className='text-link'
              href='mailto:asif5781861@gmail.com'
              target='_blank'
              rel='noreferrer'
              aria-label='Email Asif Khan'
            >
              Email Asif <span aria-hidden='true'>↗</span>
            </a>
            <a
              className='text-link'
              href='https://wa.me/923359763990?text=Hi%20Asif%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20connect.'
              target='_blank'
              rel='noreferrer'
            >
              WhatsApp <span aria-hidden='true'>↗</span>
            </a>
          </div>
        </header>
        <section
          className='content-page-body page-shell'
          aria-labelledby='contact-form-title'
        >
          <div className='section-heading'>
            <div>
              <p className='section-index'>SEND A MESSAGE</p>
              <h2 id='contact-form-title'>
                Tell me a little
                <br />
                <em>about your project.</em>
              </h2>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className='site-footer page-shell'>
        <Link className='wordmark' href='#main-content'>
          ASIF KHAN<span>®</span>
        </Link>
        <p>DESIGNED WITH INTENTION · BUILT IN ISLAMABAD</p>
        <div className='footer-links'>
          <a
            href='https://github.com/asifkhan-io'
            target='_blank'
            rel='noreferrer'
          >
            GITHUB ↗
          </a>
          <a
            href='https://linkedin.com/in/asif-khan-547105375'
            target='_blank'
            rel='noreferrer'
          >
            LINKEDIN ↗
          </a>
        </div>
        <BackToTop href='#main-content' />
      </footer>
    </>
  );
}
