"use client";

import { useState, type FormEvent } from "react";

type FormStatus = {
  type: "success" | "error";
  message: string;
};

export function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<FormStatus | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSending(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          company: formData.get("company"),
        }),
      });

      const result: unknown = await response.json();
      const responseMessage =
        typeof result === "object" &&
        result !== null &&
        "message" in result &&
        typeof result.message === "string"
          ? result.message
          : "Something went wrong. Please email me directly instead.";

      if (!response.ok) {
        setStatus({ type: "error", message: responseMessage });
        return;
      }

      form.reset();
      setStatus({ type: "success", message: responseMessage });
    } catch {
      setStatus({
        type: "error",
        message: "I couldn’t send that just now. Please email me directly instead.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="contact-name">Your name</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          inputMode="text"
          enterKeyHint="next"
          minLength={2}
          maxLength={80}
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-email">Your email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          enterKeyHint="next"
          maxLength={254}
          required
        />
      </div>
      <div className="form-field form-field-message">
        <label htmlFor="contact-message">What would you like to build?</label>
        <textarea
          id="contact-message"
          name="message"
          minLength={20}
          maxLength={5000}
          rows={5}
          autoComplete="off"
          enterKeyHint="enter"
          required
        />
      </div>
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-company">Leave this field empty</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="contact-form-bottom">
        <button className="button button-primary" type="submit" disabled={isSending}>
          {isSending ? "Sending…" : "Send your message"}
          <span aria-hidden="true">↗</span>
        </button>
        <p
          className={`form-status${status ? ` form-status-${status.type}` : ""}`}
          role={status?.type === "error" ? "alert" : "status"}
          aria-live={status?.type === "error" ? "assertive" : "polite"}
        >
          {status?.message ?? "Your message goes straight to my inbox."}
        </p>
      </div>
    </form>
  );
}
