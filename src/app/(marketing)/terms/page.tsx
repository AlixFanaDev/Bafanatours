import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "The terms that apply to using the Bafanatours website and to booking a tour in Morocco with our family agency from Merzouga — bookings, payments, cancellations, liability and disputes.",
  alternates: { canonical: "/terms" },
};

const UPDATED = "8 October 2026";

const SECTIONS: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    paragraphs: [
      "These terms govern your use of this website and any tour you book with Bafanatours, a family-run travel agency operated by the Ait Hammi family, Ksar El Khamlia, Merzouga 52202, Morocco (info@bafanatours.com, +212 611 161 201).",
      "By using the site, submitting an enquiry or confirming a booking, you accept these terms. If you book on behalf of other travellers, you confirm that you're authorised to accept them for everyone in your group.",
      "Where a written booking confirmation says something different from these terms, the confirmation takes priority for that booking.",
    ],
  },
  {
    id: "bookings",
    title: "How a booking is made",
    paragraphs: ["A reservation happens in four steps:"],
    list: [
      "You send an enquiry — through the booking form, email, WhatsApp or phone. An enquiry is a request, not a reservation.",
      "We reply with availability, the price and exactly what is and isn't included (the “offer”), usually within one working day.",
      "You confirm the offer and we send written confirmation by email or WhatsApp. Any deposit we ask for is due at this point.",
      "The booking is confirmed once that confirmation is sent and any requested deposit has been received. You must be at least 18 to book.",
    ],
  },
  {
    id: "prices",
    title: "Prices and payment",
    paragraphs: [
      "Prices are those in the offer for your trip; the tour pages on this site show typical prices for planning. Unless the offer says otherwise, the price includes only what's listed as included, and excludes anything listed as excluded.",
      "This website does not collect card payments and never stores payment details. We send payment instructions — bank transfer or another method we agree with you — directly to you.",
      "Bank charges and currency conversion costs are the traveller's. If taxes, permits or supplier prices change before your booking is confirmed, the price may change; we'll tell you first, and you're free to walk away without penalty if you don't accept the new price.",
    ],
  },
  {
    id: "travellers",
    title: "Your responsibilities as a traveller",
    list: [
      "Travel documents — a valid passport, plus any visa, vaccination or entry requirement that applies to you. Check with the nearest Moroccan consulate before you book flights.",
      "Travel insurance — strongly recommended, covering health, repatriation, and cancellation or interruption of your trip.",
      "Timeliness — be at the agreed meeting points on time; missed departures we've waited for are at your own cost.",
      "Information — tell us when you book about any medical or mobility condition that affects which activities you can join, so we can plan around it.",
      "Follow the instructions of your guide and driver, especially on the road and in the dunes.",
    ],
  },
  {
    id: "changes-by-you",
    title: "Changes and cancellations by you",
    paragraphs: [
      "Ask for a change or cancellation as early as you can, by email or WhatsApp, and we'll confirm receipt in writing.",
      "The cancellation terms for your booking are the ones stated in your booking confirmation. Where they aren't specified, we'll first try to move your dates or find someone to take your place — in most cases that costs you nothing beyond unrecoverable amounts.",
      "If we can't rearrange, amounts we've already committed to on your behalf (accommodation, camps, permits, private transport) may not be recoverable, and we'll show you what they were.",
      "If you don't show up without telling us, that counts as a cancellation.",
    ],
  },
  {
    id: "changes-by-us",
    title: "Changes and cancellations by us",
    paragraphs: [
      "Weather, road closures, desert conditions, strikes, government action or other events outside our control (force majeure) can make part of an itinerary impossible. When that happens we'll substitute an equivalent route, activity or accommodation of similar standard — desert travel is rarely identical twice.",
      "If we cancel a departure because the minimum number of participants stated in the offer isn't met, you get a full refund of what you've paid, with as much notice as we can give.",
      "If we cancel for reasons within our control and no substitute is possible, we refund the amounts you paid for the services we couldn't deliver.",
    ],
  },
  {
    id: "conduct",
    title: "Conduct on tour",
    paragraphs: [
      "Moroccan law and local customs apply throughout the trip — at camps, in villages and on the road. Respect the communities, property and landscapes you visit.",
      "Behaviour that endangers other people, animals or property, or that seriously disrupts the group, can lead to us excluding you from an activity or from the rest of the tour; in that case no refund is due for the unused portion, and any onward arrangements are your own responsibility.",
      "Never take part in driving, camel trekking, quad or dune activities while impaired by alcohol or drugs.",
    ],
  },
  {
    id: "safety",
    title: "Health and safety in the desert",
    paragraphs: [
      "Our tours cross remote country: 4x4 travel on sand tracks, camel treks, walking at night under the stars, and big swings between daytime heat and cold nights. Those risks are inherent to the experience and can't be eliminated.",
      "Follow your guide's instructions, use the equipment we provide, and tell us privately about anything that affects your participation. You're responsible for deciding whether a given day's activity is right for you.",
    ],
  },
  {
    id: "liability",
    title: "Our liability",
    paragraphs: [
      "We carry out our obligations with reasonable care and skill, and we're responsible for what's reasonably within our control.",
      "We're not liable for indirect or consequential losses, for losses caused by you or by third parties we don't control (airlines, railways, hotels booked independently), or for events of force majeure.",
      "Where the law allows liability to be limited, our total liability for any booking is limited to the amounts you paid us for the affected services.",
      "Nothing in these terms limits liability that Moroccan law doesn't allow to be limited — for example for fraud, or for personal injury caused by our negligence.",
      "Flights, trains and other services we don't operate are subject to their own terms and conditions.",
    ],
  },
  {
    id: "reviews",
    title: "Reviews and content you send",
    paragraphs: [
      "Only travellers who booked through us can leave a review, and we check each one against our booking records — that's why reviews say “verified”.",
      "You keep ownership of anything you send us. You grant us a licence to display it on the site and in our marketing, and we'll credit you by first name and country as shown on the review cards.",
      "Don't send content that is unlawful, defamatory, infringing, advertising for someone else, or simply abusive — we may edit or remove it.",
    ],
  },
  {
    id: "ip",
    title: "Intellectual property",
    paragraphs: [
      "The site — its text, layout, logo, illustrations and code — belongs to Bafanatours or is used under licence. Photography is licensed from Unsplash under its own licence terms.",
      "You may view and print pages for your own personal, non-commercial trip planning. Republishing, scraping or reselling our content or images needs written permission first.",
    ],
  },
  {
    id: "links",
    title: "Links to other services",
    paragraphs: [
      "We link out to WhatsApp, Instagram, Facebook, YouTube and other third-party sites for convenience. Their content, terms and privacy policies are outside our control, and following a link means you take their terms on board.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    paragraphs: [
      "How we collect, use and protect your personal data is explained in our privacy policy — which you accept by using this site alongside these terms.",
    ],
  },
  {
    id: "law",
    title: "Governing law and disputes",
    paragraphs: [
      "These terms are governed by the laws of the Kingdom of Morocco. If something goes wrong, please contact us first — most issues are resolved with one email, and we'd much rather fix things than argue.",
      "If we can't settle a dispute amicably, it goes to the competent courts of Morocco (our agency is based in Errachidia province).",
    ],
  },
  {
    id: "changes-terms",
    title: "Changes to these terms",
    paragraphs: [
      "We may update these terms from time to time; the date at the top always shows the latest version. Changes apply to bookings confirmed after the update — we'll always point out material changes when you next book.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      intro="What you can expect from us, and what we expect from you — the terms behind using this site and booking a tour with our family in Merzouga."
      updated={UPDATED}
      sections={SECTIONS}
      related={{ href: "/privacy", label: "Read the privacy policy" }}
    />
  );
}
