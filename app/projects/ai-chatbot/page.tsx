import type { Metadata } from "next";
import Link from "next/link";
import { BackToTop } from "../../components/back-to-top";
import { SiteHeader } from "../../components/site-header";

export const metadata: Metadata = {
  title: "AI Chatbot Project Case Study",
  description:
    "Explore Asif Khan’s AI chatbot case study: a Next.js chat interface with streaming Groq responses, saved conversations, and Markdown.",
  keywords: ["Next.js AI chatbot", "Groq API", "AI product development", "streaming chat", "AI automation"],
  alternates: { canonical: "/projects/ai-chatbot" },
  openGraph: {
    title: "AI Chatbot Project Case Study | Asif Khan",
    description:
      "A streaming AI chat interface with Groq, browser-saved conversations, selectable personas, and Markdown replies.",
    url: "https://asifkhan-portfolio.vercel.app/projects/ai-chatbot",
    siteName: "Asif Khan®",
    type: "article",
    images: [{ url: "/projects/ai-chatbot/opengraph-image", width: 1200, height: 630, alt: "AI chatbot project by Asif Khan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Chatbot Project Case Study | Asif Khan",
    description: "A streaming AI chat interface with Groq, saved conversations, personas, and Markdown replies.",
    images: ["/projects/ai-chatbot/opengraph-image"],
  },
};

const technologies = [
  { name: "Next.js", detail: "App Router · Route Handler" },
  { name: "React", detail: "Chat interface and client state" },
  { name: "TypeScript", detail: "Typed messages and conversations" },
  { name: "Groq SDK", detail: "Model API requests and streamed output" },
  { name: "react-markdown", detail: "Markdown response rendering" },
  { name: "remark-gfm", detail: "GitHub-flavored Markdown support" },
  { name: "rehype-highlight", detail: "Highlighted code blocks" },
  { name: "localStorage", detail: "Conversation and persona persistence" },
];

const decisions = [
  {
    number: "01",
    title: "Stream the response into the chat",
    description:
      "The browser reads the response body from the Next.js chat endpoint and appends incoming text as it arrives. An AbortController also lets the user stop a response in progress.",
  },
  {
    number: "02",
    title: "Keep conversation history in the browser",
    description:
      "The conversation list and selected assistant persona are persisted in localStorage. This makes returning to saved chats simple without introducing a user account or a server-side chat database.",
  },
  {
    number: "03",
    title: "Give the assistant a few focused modes",
    description:
      "The interface offers default, coding tutor, translator, and explain-like-I’m-five personas. Their prompts are selected by the API route when it builds the Groq request.",
  },
  {
    number: "04",
    title: "Render answers as readable technical content",
    description:
      "Assistant replies are rendered as Markdown, with GitHub-flavored formatting and syntax highlighting for code. The input also accepts image and supported text-file attachments.",
  },
];

export default function AiChatbotCaseStudy() {
  return (
    <>
      <Link className="skip-link" href="#case-study-content">Skip to content</Link>
      <SiteHeader />

      <main id="case-study-content" className="case-study">
        <section className="case-hero page-shell" aria-labelledby="case-title">
          <Link className="case-back" href="/#work">← Back to selected work</Link>
          <p className="section-index">CASE STUDY&nbsp; / &nbsp;AI INTERFACE</p>
          <div className="case-hero-grid">
            <div>
              <h1 id="case-title">AI<span>Chat</span></h1>
              <p className="case-lede">
                A conversational interface built for streamed answers, saved
                chats, and useful ways to work with a response.
              </p>
            </div>
            <div className="case-hero-aside">
              <p>
                I connected a Next.js chat interface to the Groq API, then built
                the surrounding interaction model: streamed text, conversation
                history, assistant personas, and readable Markdown output.
              </p>
              <div className="case-hero-links">
                <a className="button button-primary" href="https://asif-chatbot.vercel.app/" target="_blank" rel="noreferrer">
                  Open the chatbot <span aria-hidden="true">↗</span>
                </a>
                <a className="case-source-link" href="https://github.com/asifkhan-io/AI-Chatbot" target="_blank" rel="noreferrer">
                  Source on GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
          <div className="case-hero-art" aria-hidden="true">
            <div className="case-art-orbit" />
            <div className="case-art-orbit case-art-orbit-two" />
            <div className="case-note-card case-note-card-one">
              <span>CHAT / 001</span>
              <i />
              <i />
              <i />
              <b>STREAMING</b>
            </div>
            <div className="case-note-card case-note-card-two">
              <span>RESPONSE / MD</span>
              <i />
              <i />
              <i />
            </div>
            <div className="case-art-caption">A SMALL INTERFACE AROUND A LIVE MODEL</div>
          </div>
        </section>

        <section className="case-overview page-shell" aria-labelledby="overview-title">
          <p className="section-index">01 — THE PRODUCT</p>
          <div className="case-overview-grid">
            <h2 id="overview-title">A chat window<br /><em>with more range.</em></h2>
            <div>
              <p>
                The application sends messages to a server-side Next.js Route
                Handler, which calls Groq and streams the generated text back to
                the interface. People can keep multiple conversations, choose a
                response persona, stop a generation, and work with formatted
                Markdown replies.
              </p>
              <p className="case-muted">
                Conversation history and the selected persona are stored in the
                current browser. The repository does not implement cross-device
                account sync for chats.
              </p>
            </div>
          </div>
        </section>

        <section className="case-architecture" aria-labelledby="architecture-title">
          <div className="page-shell">
            <p className="section-index">02 — REQUEST FLOW</p>
            <div className="case-section-head">
              <h2 id="architecture-title">Prompt in.<br /><em>Tokens out.</em></h2>
              <p>
                The API key stays in the server-side integration. The browser
                reads the returned stream and updates the active conversation.
              </p>
            </div>
            <div className="architecture-flow" aria-label="AI Chatbot request flow">
              <div className="architecture-node">
                <span>01</span><strong>Chat interface</strong><small>Message · persona · attachments</small>
              </div>
              <div className="architecture-connector" aria-hidden="true">→</div>
              <div className="architecture-node architecture-node-accent">
                <span>02</span><strong>Next.js Route Handler</strong><small>Builds model request</small>
              </div>
              <div className="architecture-connector" aria-hidden="true">→</div>
              <div className="architecture-node">
                <span>03</span><strong>Groq API</strong><small>Generates response stream</small>
              </div>
              <div className="architecture-connector" aria-hidden="true">→</div>
              <div className="architecture-node architecture-node-database">
                <span>04</span><strong>Browser state</strong><small>Rendered reply · local history</small>
              </div>
            </div>
          </div>
        </section>

        <section className="case-implementation page-shell" aria-labelledby="decisions-title">
          <p className="section-index">03 — INTERACTION DECISIONS</p>
          <div className="case-section-head">
            <h2 id="decisions-title">A response<br /><em>is only one part.</em></h2>
            <p>Details below are grounded in the current repository implementation.</p>
          </div>
          <div className="decision-list">
            {decisions.map((decision) => (
              <article className="decision-row" key={decision.number}>
                <span className="decision-number">{decision.number}</span>
                <h3>{decision.title}</h3>
                <p>{decision.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-tech-section" aria-labelledby="tech-title">
          <div className="page-shell">
            <p className="section-index">04 — TECHNOLOGY</p>
            <div className="case-section-head">
              <h2 id="tech-title">The model<br /><em>meets the interface.</em></h2>
              <p>Selected from the repository’s dependencies and implementation.</p>
            </div>
            <ul className="case-tech-grid">
              {technologies.map((technology) => (
                <li key={technology.name}>
                  <strong>{technology.name}</strong>
                  <span>{technology.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="case-contribution page-shell" aria-labelledby="contribution-title">
          <p className="section-index">05 — MY CONTRIBUTION</p>
          <div className="case-overview-grid">
            <h2 id="contribution-title">Built the flow<br /><em>around the model.</em></h2>
            <div>
              <p>
                My repository changes include the streaming chat flow, Markdown
                response rendering, conversation sidebar and browser history,
                persona selection, and voice input. The implementation also
                supports image and text-file attachments in the chat input.
              </p>
              <a className="text-link" href="https://github.com/asifkhan-io/AI-Chatbot/commits/main" target="_blank" rel="noreferrer">
                Review the commit history <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="case-next page-shell" aria-label="Continue exploring">
          <p className="section-index">NEXT — THE FLAGSHIP CASE STUDY</p>
          <div>
            <h2>Booking shaped<br /><em>around real clinic rules.</em></h2>
            <Link className="button button-primary" href="/projects/clinova">
              Explore Clinova <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>

      <footer className="site-footer page-shell">
        <Link className="wordmark" href="/#top">ASIF KHAN<span>®</span></Link>
        <p>DESIGNED WITH INTENTION · BUILT IN ISLAMABAD</p>
        <div className="footer-links">
          <a href="https://github.com/asifkhan-io" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a href="https://linkedin.com/in/asif-khan-547105375" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        </div>
        <BackToTop href="#top" />
      </footer>
    </>
  );
}
