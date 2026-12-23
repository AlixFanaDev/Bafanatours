import { siteConfig } from "@/config/site";

/**
 * Pre-filled WhatsApp and email links for an enquiry. The site has no backend:
 * nothing is delivered until the visitor presses send in their own app, so UI
 * built on this must never claim a message was sent. Empty lines are dropped.
 */
export function enquiryLinks(subject: string, lines: (string | false | undefined)[]) {
  const body = lines.filter(Boolean).join("\n");
  return {
    whatsapp: `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`,
    email: `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}

export type EnquiryLinks = ReturnType<typeof enquiryLinks>;
