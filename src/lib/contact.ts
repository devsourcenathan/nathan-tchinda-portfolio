import { profile } from "../data";

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export function buildMailtoUrl(payload: ContactPayload): string {
  const subject = encodeURIComponent(`Portfolio — ${payload.subject}`);
  const body = encodeURIComponent(
    `${payload.message}\n\n—\n${payload.name}\n${payload.email}`
  );
  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`Contact request failed (${response.status})`);
  }

  const result = (await response.json().catch(() => null)) as
    | { success?: boolean }
    | null;
  if (result?.success !== true) {
    throw new Error("Contact request was not confirmed");
  }
}
