# Asif Khan Portfolio

## Getting Started

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form email setup

The contact form sends email through Resend from a server-side Route Handler. The Resend API key is never sent to the browser.

1. Create a Resend account, verify the domain you will send from, and create an API key with sending permission restricted to that domain.
2. Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL`.
3. Add the same variables to the Vercel project’s environment settings before deploying.
4. Restart the local development server after changing `.env.local`.

The inbox address in `.env.example` is the contact email already published on this portfolio. Update it if you want messages delivered elsewhere. Do not commit `.env.local` or expose the Resend key with a `NEXT_PUBLIC_` prefix.
