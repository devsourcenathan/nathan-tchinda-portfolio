interface Env {
  RESEND_API_KEY: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.RESEND_API_KEY) {
    return Response.json({ error: "Contact service is not configured." }, { status: 503 });
  }

  let payload: ContactPayload;
  try {
    payload = await request.json<ContactPayload>();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(payload.name || "").trim().slice(0, 120);
  const email = String(payload.email || "").trim().slice(0, 200);
  const subject = String(payload.subject || "").trim().slice(0, 180);
  const message = String(payload.message || "").trim().slice(0, 5000);

  if (!name || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please provide valid contact details." }, { status: 400 });
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [env.CONTACT_TO || "contact@nathantchinda.com"],
      reply_to: email,
      subject: `Portfolio contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`
    })
  });

  if (!response.ok) {
    return Response.json({ error: "Unable to send message." }, { status: 502 });
  }

  return Response.json({ success: true });
};
