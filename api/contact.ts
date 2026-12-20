interface ContactEnvironment {
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
}

interface ContactMessage {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_LENGTH = 16_384;

function jsonResponse(body: Record<string, boolean | string>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

function cleanText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getRuntimeEnvironment(): ContactEnvironment {
  const runtime = globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  };
  return runtime.process?.env ?? {};
}

export async function POST(request: Request): Promise<Response> {
  const origin = request.headers.get("Origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return jsonResponse({ error: "invalid-origin" }, 403);
      }
    } catch {
      return jsonResponse({ error: "invalid-origin" }, 403);
    }
  }

  if (!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/json")) {
    return jsonResponse({ error: "expected-json" }, 415);
  }

  const declaredLength = Number(request.headers.get("Content-Length") || 0);
  if (declaredLength > MAX_BODY_LENGTH) {
    return jsonResponse({ error: "message-too-large" }, 413);
  }

  let body: ContactMessage;
  try {
    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_LENGTH) {
      return jsonResponse({ error: "message-too-large" }, 413);
    }
    body = JSON.parse(rawBody) as ContactMessage;
  } catch {
    return jsonResponse({ error: "invalid-json" }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonResponse({ error: "invalid-json" }, 400);
  }

  // Silently accept automated submissions caught by the honeypot.
  if (cleanText(body.website)) return jsonResponse({ success: true });

  const name = cleanText(body.name);
  const email = cleanText(body.email).toLowerCase();
  const subject = cleanText(body.subject).replace(/[\r\n]+/g, " ");
  const message = cleanText(body.message);

  if (
    !name || name.length > 120 ||
    !EMAIL_PATTERN.test(email) || email.length > 254 ||
    !subject || subject.length > 160 ||
    !message || message.length > 8_000
  ) {
    return jsonResponse({ error: "invalid-fields" }, 400);
  }

  const env = getRuntimeEnvironment();
  const apiKey = env.RESEND_API_KEY?.trim();
  const from = env.RESEND_FROM_EMAIL?.trim();
  const to = env.CONTACT_TO_EMAIL?.trim();
  if (!apiKey || !from || !to) {
    return jsonResponse({ error: "email-service-not-configured" }, 503);
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");
  const emailText = [
    `Nom : ${name}`,
    `E-mail : ${email}`,
    `Sujet : ${subject}`,
    "",
    message
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio — ${subject}`,
        html: `<h2>Nouveau message depuis le portfolio</h2><p><strong>Nom :</strong> ${safeName}<br><strong>E-mail :</strong> ${safeEmail}</p><p><strong>Sujet :</strong> ${escapeHtml(subject)}</p><p>${safeMessage}</p>`,
        text: emailText
      })
    });

    if (!response.ok) {
      console.error("Resend rejected a portfolio contact message", response.status);
      return jsonResponse({ error: "email-delivery-failed" }, 502);
    }
  } catch (error) {
    console.error("Could not reach Resend", error);
    return jsonResponse({ error: "email-delivery-failed" }, 502);
  }

  return jsonResponse({ success: true });
}
