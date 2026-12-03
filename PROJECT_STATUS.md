# Project Status

## Current checkpoint

- The existing dark editorial homepage and project links are in place.
- The NotesApp case study is available at `/projects/notes-app` and is linked from the homepage.
- The back-to-top control appears after scrolling past 420px and is shared by the homepage and case study.
- The contact section now offers direct email, WhatsApp, and a validated contact form.
- The contact form uses a server-side Next.js Route Handler, Zod validation, and Resend. The Resend API key stays on the server.
- The three Resend environment variables are configured locally; their values are intentionally kept out of this document.

## Verification

- `npm run lint` passes.
- `npx tsc --noEmit` passes.
- `npm run build` passes and includes `/api/contact` as a dynamic route.
- Local API checks return HTTP 400 for invalid input and HTTP 503 when Resend settings are missing.
- A live email delivery has not been tested. Local variables are present, but successful delivery and the sender-domain configuration have not been verified.

## Remaining before enabling live email

1. Confirm the sender domain in Resend and configure the same environment variables in Vercel.
2. Send an authorized test message and confirm it reaches the configured inbox.
3. Add platform-level rate limiting or a challenge provider if the public form receives spam.

## Next portfolio work

- Create About and remaining project detail pages.
- Check the contact and case-study layouts at narrow mobile widths.
- Review accessibility, metadata, and performance across the full portfolio before deployment.
