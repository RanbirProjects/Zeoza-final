// Shared by the browser form and the API route.
export type Enquiry = { name: string; email: string; phone: string; company: string; service: string; message: string };
export type Errors = Partial<Record<keyof Enquiry, string>>;
export const LIMITS: Record<keyof Enquiry, number> = { name: 80, email: 120, phone: 20, company: 120, service: 60, message: 2000 };

export function validate(d: Enquiry, services: string[]): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = "Enter a valid email address.";
  const digits = d.phone.replace(/\D/g, "");
  if (!/^[+\d\s()-]+$/.test(d.phone.trim()) || digits.length < 10 || digits.length > 15) e.phone = "Enter a phone number with 10 to 15 digits.";
  if (d.company.trim().length < 2) e.company = "Enter your company name.";
  if (!services.includes(d.service)) e.service = "Choose a service.";
  if (d.message.trim().length < 10) e.message = "Tell us a little more (at least 10 characters).";
  (Object.keys(LIMITS) as (keyof Enquiry)[]).forEach((k) => { if (d[k].length > LIMITS[k]) e[k] = `Keep this under ${LIMITS[k]} characters.`; });
  return e;
}
