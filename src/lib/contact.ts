import { profile } from "../data";

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Direct frontend submission endpoint.
 * Defaults to FormSubmit's AJAX endpoint (no API key, no serverless function).
 * The first submission sends an activation e-mail to the destination inbox.
 * You can override it with VITE_CONTACT_ENDPOINT (Formspree, Web3Forms, etc.).
 */
const DEFAULT_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`;

export function getContactEndpoint(): string {
  const configured = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
  return configured || DEFAULT_ENDPOINT;
}

export function buildMailtoUrl(payload: ContactPayload): string {
  const subject = encodeURIComponent(`Portfolio — ${payload.subject}`);
  const body = encodeURIComponent(
    `${payload.message}\n\n—\n${payload.name}\n${payload.email}`
  );
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  const response = await fetch(getContactEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      subject: payload.subject,
      message: payload.message,
      _replyto: payload.email,
      _subject: `Portfolio — ${payload.subject}`,
      _template: "table",
      _captcha: "false"
    })
  });

  if (!response.ok) {
    throw new Error(`Contact request failed (${response.status})`);
  }

  const data = (await response.json().catch(() => null)) as
    | { success?: boolean | string; message?: string }
    | null;

  if (data && (data.success === false || data.success === "false")) {
    throw new Error(data.message || "Contact request was rejected");
  }
}
