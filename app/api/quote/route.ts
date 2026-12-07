import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  let sameOrigin = false;
  try { sameOrigin = !!origin && new URL(origin).host === request.headers.get("host"); } catch {}
  if (!sameOrigin) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  if (Number(request.headers.get("content-length")) > 6 * 1024 * 1024) return NextResponse.json({ error: "Your attachment is too large." }, { status: 413 });
  try {
    const data = await request.formData();
    if (data.get("website")) return NextResponse.json({ ok: true });
    const fields = ["name", "phone", "email", "location", "service", "description"] as const;
    const values = Object.fromEntries(fields.map(key => [key, String(data.get(key) || "").trim()])) as Record<typeof fields[number], string>;
    if (fields.some(key => !values[key]) || values.description.length < 20 || values.description.length > 5000 || fields.filter(k => k !== "description").some(k => values[k].length > 250) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || !/^[+\d\s().-]{7,30}$/.test(values.phone) || data.get("consent") !== "on") return NextResponse.json({ error: "Please check your contact details and project description." }, { status: 400 });
    const file = data.get("attachment");
    const attachments: { filename: string; content: string }[] = [];
    if (file instanceof File && file.size) {
      if (file.size > 5 * 1024 * 1024 || !["application/pdf", "image/jpeg", "image/png", "image/webp"].includes(file.type)) return NextResponse.json({ error: "Upload a PDF, JPG, PNG or WebP file smaller than 5 MB." }, { status: 400 });
      attachments.push({ filename: file.name.replace(/[^a-zA-Z0-9._-]/g, "_"), content: Buffer.from(await file.arrayBuffer()).toString("base64") });
    }
    const { RESEND_API_KEY, QUOTE_FROM_EMAIL, QUOTE_TO_EMAIL, TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM_NUMBER, COMPANY_SMS_NUMBER } = process.env;
    if (!RESEND_API_KEY || !QUOTE_FROM_EMAIL || !QUOTE_TO_EMAIL) return NextResponse.json({ error: "Online enquiries are not yet connected. Please try again once company contact details are available." }, { status: 503 });
    const delivered = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: QUOTE_FROM_EMAIL, to: [QUOTE_TO_EMAIL], reply_to: values.email, subject: `Project enquiry — ${values.service}`, text: fields.map(key => `${key.toUpperCase()}: ${values[key]}`).join("\n\n"), attachments }), signal: AbortSignal.timeout(15000) });
    if (!delivered.ok) return NextResponse.json({ error: "We couldn’t deliver your enquiry. Please try again shortly." }, { status: 502 });
    if (TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN && TWILIO_FROM_NUMBER && COMPANY_SMS_NUMBER) {
      try {
        const sms = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`, { method: "POST", headers: { Authorization: `Basic ${Buffer.from(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`).toString("base64")}`, "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ From: TWILIO_FROM_NUMBER, To: COMPANY_SMS_NUMBER, Body: `New Vijay enquiry: ${values.name}\n${values.phone}\n${values.email}\n${values.location}\n${values.service}\n${values.description.slice(0, 350)}\nFull details sent by email.` }), signal: AbortSignal.timeout(10000) });
        if (!sms.ok) console.error("Quote delivered by email; SMS provider returned", sms.status);
      } catch { console.error("Quote delivered by email; SMS notification failed."); }
    }
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "Unable to process your enquiry. Please try again." }, { status: 500 }); }
}
