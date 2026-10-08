import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Bafanatours collects, uses and protects your personal data when you contact us or book a tour in Morocco — and your rights under Moroccan Law 09-08 and the GDPR.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "8 October 2026";

const SECTIONS: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    paragraphs: [
      "Bafanatours is a family-run travel agency run by the Ait Hammi family, Ksar El Khamlia, Merzouga 52202, Morocco. For data-protection purposes we are the controller of the personal data described in this policy.",
      "You can reach us at info@bafanatours.com or +212 611 161 201, and through the contact page on this site.",
    ],
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    paragraphs: ["We only ask for what we need to answer you and run your trip:"],
    list: [
      "Messages you send us — the contact form, email or WhatsApp: your name, email address, phone number (if you give it) and the content of your message.",
      "Booking details — the tour, dates and number of travellers, plus your name, email, phone/WhatsApp and anything you write in the notes field.",
      "Records we create — correspondence, booking confirmations, invoices and, when a tour runs, the participant details our guides and local partners need on the day.",
      "Server logs — IP address, browser, pages visited and timestamps, recorded automatically by the host that serves this site.",
      "Your theme preference — dark or light, stored in your browser's local storage under the key “theme”. It stays on your device and is never sent to us.",
    ],
  },
  {
    id: "how-we-use",
    title: "How we use it",
    list: [
      "To answer your questions and prepare a tailored offer.",
      "To arrange, deliver and administer your booking — transport, accommodation, desert camps, guides and activities.",
      "To keep the records a Moroccan travel agency is required to keep (invoices, participant lists).",
      "To keep the site secure, prevent abuse and fix faults.",
      "To improve our tours and our website, using aggregated statistics that cannot identify anyone.",
    ],
  },
  {
    id: "legal-bases",
    title: "Legal bases for processing",
    paragraphs: [
      "We process your data on these bases: your consent, when you submit a form or message us; the contract, when it's needed to arrange and deliver a booking; legal obligations, for accounting and tourism records; and our legitimate interest in running a secure, reliable service and answering pre-contractual questions.",
      "You can withdraw consent at any time — it never affects processing that already happened lawfully.",
    ],
  },
  {
    id: "sharing",
    title: "Who we share it with",
    paragraphs: ["We share data only where a trip or the law requires it:"],
    list: [
      "The people who deliver your trip — hotels, riads, desert camps, drivers, guides and activity providers — and only the details they need (name, contact, dates, dietary or health notes you choose to share).",
      "Our IT providers — hosting, email and image delivery — bound to confidentiality.",
      "Professional advisers, insurers and auditors.",
      "Authorities, when Moroccan law requires it (tourism, police, tax).",
    ],
  },
  {
    id: "transfers",
    title: "International transfers",
    paragraphs: [
      "Some of our providers host or process data outside Morocco (for example in the EU or the US). Where that happens we rely on the safeguards those providers offer — standard contractual clauses, adequacy decisions or certification schemes — and on their contractual commitments.",
      "If you contact us through WhatsApp, Instagram, Facebook or YouTube, that data is processed by those companies under their own privacy policies.",
    ],
  },
  {
    id: "retention",
    title: "How long we keep it",
    list: [
      "Enquiries — up to 24 months after our last exchange.",
      "Booking records and invoices — as long as Moroccan commercial and tax law requires (accounting documents: up to 10 years).",
      "Server logs — a few weeks at our hosting provider, then deleted.",
      "Anything else — deleted or anonymised as soon as it is no longer needed.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies, local storage and tracking",
    paragraphs: ["This site is deliberately light on tracking:"],
    list: [
      "No advertising cookies and no cross-site tracking — nothing follows you around the web.",
      "One local-storage entry (“theme”) remembers your dark/light choice. It never leaves your device.",
      "Photographs are served from image CDNs, which see your IP address when they deliver a file.",
      "You can clear stored data at any time in your browser's site settings; browser cookie controls still apply to anything the CDN sets.",
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    paragraphs: ["Subject to applicable law, you can:"],
    list: [
      "Ask what personal data we hold about you and get a copy.",
      "Correct anything that is inaccurate or incomplete.",
      "Ask for deletion, or for processing to be restricted.",
      "Object to processing, or withdraw consent.",
      "Receive data you gave us in a portable format where that right applies.",
      "Lodge a complaint — with Morocco's CNDP (Commission Nationale de Contrôle de la Protection des Données à Caractère Personnel) or, if you are in the EU/UK, with your local supervisory authority under the GDPR.",
    ],
  },
  {
    id: "security",
    title: "How we protect it",
    paragraphs: [
      "Traffic to this site is encrypted with TLS (https). Access to the systems that hold your data is limited to the family members and providers who need it for the purposes above, and our providers keep backups and access controls.",
      "No method of transmission or storage is perfectly secure, but we review our measures regularly and act promptly if something goes wrong.",
    ],
  },
  {
    id: "children",
    title: "Children's privacy",
    paragraphs: [
      "Our tours are aimed at adults and this site is not directed at children. A booking for anyone under 18 must be made by a parent or guardian, and we don't knowingly collect children's data through our forms — please don't send it.",
    ],
  },
  {
    id: "third-party",
    title: "Links to other services",
    paragraphs: [
      "Our site links to WhatsApp, Instagram, Facebook and YouTube. Those services operate under their own terms and privacy policies, which we don't control. We encourage you to read them.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    paragraphs: [
      "We'll update this page when our practices change and revise the date at the top. If a change materially affects how we use data we already hold, we'll call it out prominently or contact you directly where we can.",
    ],
  },
  {
    id: "contact",
    title: "Contact and complaints",
    paragraphs: [
      "Questions, requests or complaints go to info@bafanatours.com (or +212 611 161 201). We answer within 30 days. If you're not happy with our reply, you can escalate to the CNDP or your local supervisory authority.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="Your data belongs to you. This page explains, in plain language, what Bafanatours collects when you contact us or book a tour, why we collect it, who sees it and how long we keep it."
      updated={UPDATED}
      sections={SECTIONS}
      related={{ href: "/terms", label: "Read the terms of service" }}
    />
  );
}
