"use server";

export type ContactField = "name" | "email" | "subject" | "message";

export type ContactState = {
  status: "idle" | "success" | "error" | "invalid" | "not_configured";
  message: string;
  fieldErrors: Partial<Record<ContactField, string>>;
  /** Echo of submitted values so the form keeps them after a failed submit. */
  values: Partial<Record<ContactField, string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS: Record<ContactField, number> = { name: 100, email: 200, subject: 150, message: 5000 };

function read(formData: FormData, key: ContactField) {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/**
 * Sends the contact form through Resend's HTTP API. It only sends when both
 * RESEND_API_KEY and CONTACT_TO_EMAIL are set; otherwise it reports
 * "not_configured" so the UI never claims a message was delivered.
 */
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: read(formData, "name"),
    email: read(formData, "email"),
    subject: read(formData, "subject"),
    message: read(formData, "message"),
  };

  // Honeypot: real visitors never see or fill this field.
  if (read(formData, "company" as ContactField)) {
    return { status: "success", message: "Thanks — your message has been sent.", fieldErrors: {}, values: {} };
  }

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (values.name.length < 2) fieldErrors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email)) fieldErrors.email = "Please enter a valid email address.";
  if (values.subject.length < 3) fieldErrors.subject = "Please add a short subject.";
  if (values.message.length < 10) fieldErrors.message = "Please write at least 10 characters.";
  for (const key of Object.keys(LIMITS) as ContactField[]) {
    if (values[key].length > LIMITS[key]) fieldErrors[key] = `Please keep this under ${LIMITS[key]} characters.`;
  }
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "invalid", message: "Please fix the highlighted fields.", fieldErrors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return {
      status: "not_configured",
      message: "The contact form isn't connected to an email service yet, so nothing was sent.",
      fieldErrors: {},
      values,
    };
  }

  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: `[Portfolio] ${values.subject}`,
        text: `From: ${values.name} <${values.email}>\n\n${values.message}`,
        html: `<p><strong>From:</strong> ${escapeHtml(values.name)} &lt;${escapeHtml(values.email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(values.message)}</p>`,
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("Contact form: Resend responded with", res.status);
      return {
        status: "error",
        message: "Something went wrong while sending. Please try again, or use a direct contact link.",
        fieldErrors: {},
        values,
      };
    }
  } catch (err) {
    console.error("Contact form: request failed", err);
    return {
      status: "error",
      message: "Couldn't reach the email service. Please try again in a moment.",
      fieldErrors: {},
      values,
    };
  }

  return { status: "success", message: "Thanks — your message has been sent. I'll reply soon.", fieldErrors: {}, values: {} };
}
