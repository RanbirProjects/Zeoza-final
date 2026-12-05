import { NextResponse } from "next/server";
import { SERVICES } from "@/lib/site";
import { LIMITS, validate, type Enquiry } from "@/lib/validate";

export const runtime = "nodejs";

// Best-effort per-instance rate limit. Use a shared store or WAF rule for serious abuse protection.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 5;
}
const fail = (status: number, error: string, extra: object = {}) => NextResponse.json({ ok: false, error, ...extra }, { status });

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.includes("application/json")) return fail(415, "Unsupported request.");
  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 10_000) return fail(413, "Message is too large.");
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
  } catch { return fail(400, "Invalid request."); }

  if (body.website) return fail(400, "Invalid request."); // honeypot field
  const data = Object.fromEntries(Object.keys(LIMITS).map((k) => [k, typeof body[k] === "string" ? (body[k] as string).trim() : ""])) as Enquiry;
  const errors = validate(data, SERVICES);
  if (Object.keys(errors).length) return fail(422, "Please correct the highlighted fields.", { errors });
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local")) return fail(429, "Too many enquiries. Please try again in a few minutes.");

  const { RESEND_API_KEY, ENQUIRY_FROM, ENQUIRY_TO, LEADS_API_URL } = process.env;
  const text = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nCompany: ${data.company}\nService: ${data.service}\n\n${data.message}`;
  try {
    let res: Response;
    if (RESEND_API_KEY && ENQUIRY_FROM && ENQUIRY_TO) {
      res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: ENQUIRY_FROM, to: [ENQUIRY_TO], reply_to: data.email, subject: `ZeOza enquiry: ${data.service}`, text }),
        signal: AbortSignal.timeout(10_000),
      });
    } else if (LEADS_API_URL) {
      // The Spring API only accepts a 10-digit Indian mobile number.
      res = await fetch(`${LEADS_API_URL.replace(/\/$/, "")}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name, phone: data.phone.replace(/\D/g, "").slice(-10), email: data.email, service: data.service, message: text }),
        signal: AbortSignal.timeout(10_000),
      });
    } else {
      return fail(503, "Online enquiries are not configured yet (server credentials missing). Please use email or WhatsApp below.");
    }
    if (!res.ok) { console.error("Enquiry delivery failed with status", res.status); return fail(502, "We could not deliver your enquiry. Please use email or WhatsApp below."); }
  } catch (err) {
    console.error("Enquiry delivery error", err);
    return fail(502, "We could not deliver your enquiry. Please use email or WhatsApp below.");
  }
  return NextResponse.json({ ok: true });
}
