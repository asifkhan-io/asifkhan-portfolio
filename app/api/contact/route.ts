import { Resend } from "resend";
import { createHash } from "node:crypto";
import * as z from "zod";

const contactMessageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .refine((value) => !/[\r\n]/.test(value)),
  email: z.string().trim().max(254).pipe(z.email()),
  message: z.string().trim().min(20).max(5000),
});

const MAX_BODY_LENGTH = 8_000;
const RATE_LIMIT = 5;
const RATE_WINDOW_SECONDS = 15 * 60;
const localRateLimits = new Map<string, { count: number; expiresAt: number }>();
let upstashWarningLogged = false;

type RateLimitResult = { allowed: boolean; retryAfter: number };

function getRateLimitKey(request: Request) {
  const address =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";
  const digest = createHash("sha256").update(address).digest("hex");
  return `portfolio:contact:${digest}`;
}

function consumeLocalRateLimit(key: string): RateLimitResult {
  const now = Date.now();
  const existing = localRateLimits.get(key);

  if (!existing || existing.expiresAt <= now) {
    localRateLimits.set(key, {
      count: 1,
      expiresAt: now + RATE_WINDOW_SECONDS * 1000,
    });
    return { allowed: true, retryAfter: 0 };
  }

  if (existing.count >= RATE_LIMIT) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((existing.expiresAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfter: 0 };
}

async function consumeRateLimit(request: Request): Promise<RateLimitResult> {
  const key = getRateLimitKey(request);
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) return consumeLocalRateLimit(key);

  const script = [
    `local count = redis.call("INCR", KEYS[1])`,
    `if count == 1 then redis.call("EXPIRE", KEYS[1], ARGV[1]) end`,
    `return { count, redis.call("TTL", KEYS[1]) }`,
  ].join("\n");

  try {
    const response = await fetch(url.replace(/\/+$/, ""), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        "EVAL",
        script,
        "1",
        key,
        String(RATE_WINDOW_SECONDS),
      ]),
      cache: "no-store",
      signal: AbortSignal.timeout(1500),
    });
    const result: unknown = await response.json();
    if (
      !response.ok ||
      typeof result !== "object" ||
      result === null ||
      !("result" in result)
    ) {
      throw new Error("Rate-limit store returned an invalid response.");
    }

    const values = result.result;
    if (!Array.isArray(values) || values.length < 2) {
      throw new Error("Rate-limit store returned an invalid counter.");
    }

    const count = Number(values[0]);
    const retryAfter = Math.max(1, Number(values[1]) || RATE_WINDOW_SECONDS);
    return {
      allowed: count <= RATE_LIMIT,
      retryAfter: count <= RATE_LIMIT ? 0 : retryAfter,
    };
  } catch {
    if (!upstashWarningLogged) {
      console.error(
        "Contact rate-limit store is unavailable; using a per-instance fallback.",
      );
      upstashWarningLogged = true;
    }
    return consumeLocalRateLimit(key);
  }
}

function json(message: string, status: number) {
  return Response.json({ message }, { status });
}

export async function POST(request: Request) {
  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .includes("application/json")
  ) {
    return json("Send the form using the contact page.", 415);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return json("The message could not be read. Please try again.", 400);
  }

  if (rawBody.length > MAX_BODY_LENGTH) {
    return json(
      "Your message is too long. Please shorten it and try again.",
      413,
    );
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return json(
      "The form data is invalid. Please check it and try again.",
      400,
    );
  }

  if (
    typeof payload === "object" &&
    payload !== null &&
    "company" in payload &&
    typeof payload.company === "string" &&
    payload.company.trim().length > 0
  ) {
    return json("Thanks for reaching out. I’ll be in touch soon.", 200);
  }

  const rateLimit = await consumeRateLimit(request);
  if (!rateLimit.allowed) {
    return Response.json(
      {
        message:
          "You’ve sent several messages recently. Please try again in a few minutes.",
      },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfter) } },
    );
  }

  const result = contactMessageSchema.safeParse(payload);
  if (!result.success) {
    return json("Check your name, email, and message, then try again.", 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    return json(
      "The form is not configured yet. Please email asif5781861@gmail.com directly.",
      503,
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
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
      return json(
        "I couldn’t send that just now. Please email me directly instead.",
        502,
      );
    }

    return json("Thanks for reaching out. I’ll be in touch soon.", 200);
  } catch {
    console.error("Portfolio contact email delivery failed.");
    return json(
      "I couldn’t send that just now. Please email me directly instead.",
      502,
    );
  }
}
