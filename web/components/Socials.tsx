import { Mail, MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

export default function Socials() {
  return (
    <div className="socials">
      <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><span aria-hidden="true" className="font-display text-lg font-extrabold">in</span></a>
      <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle aria-hidden="true" /></a>
      <a href={`mailto:${SITE.email}`} aria-label="Email"><Mail aria-hidden="true" /></a>
      <a href={`tel:${SITE.tel}`} aria-label="Call"><Phone aria-hidden="true" /></a>
    </div>
  );
}
