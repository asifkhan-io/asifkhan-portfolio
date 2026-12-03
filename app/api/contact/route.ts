import { Resend } from "resend";
import * as z from "zod";

const contactMessageSchema = z.object({
  name: z.string().trim().min(2).max(80).refine((value) => !/[\r\n]/.test(value)),
  email: z.email().max(254),
  message: z.string().trim().min(20).max(5000),
});

const MAX_BODY_LENGTH = 8_000;

function json(message: string, status: number) {
  return Response.json({ message }, { status });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return json("Send the form using the contact page.", 415);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return json("The message could not be read. Please try again.", 400);
  }

  if (rawBody.length > MAX_BODY_LENGTH) {
    return json("Your message is too long. Please shorten it and try again.", 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return json("The form data is invalid. Please check it and try again.", 400);
  }

  if (
    typeof payload === "object" &&
    payload !== null &&
    "website" in payload &&
    typeof payload.website === "string" &&
    payload.website.trim().length > 0
  ) {
    return json("Thanks for reaching out. I’ll be in touch soon.", 200);
  }

  const result = contactMessageSchema.safeParse(payload);
  if (!result.success) {
    return json("Check your name, email, and message, then try again.", 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    return json(
      "The form is not configured yet. Please email asifk.code@gmail.com directly.",
      503,
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: result.data.email,
      subject: `Portfolio inquiry from ${result.data.name}`,
      text: [
        `Name: ${result.data.name}`,
        `Email: ${result.data.email}`,
        "",
        result.data.message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend rejected a portfolio contact email.");
      return json("I couldn’t send that just now. Please email me directly instead.", 502);
    }

    return json("Thanks for reaching out. I’ll be in touch soon.", 200);
  } catch {
    console.error("Portfolio contact email delivery failed.");
    return json("I couldn’t send that just now. Please email me directly instead.", 502);
  }
}
