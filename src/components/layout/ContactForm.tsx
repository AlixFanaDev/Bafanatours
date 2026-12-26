"use client";

import { useState } from "react";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { enquiryLinks, type EnquiryLinks } from "@/lib/enquiry";

/** Contact form — hands the message to WhatsApp, pre-filled. */
export function ContactForm() {
  const [links, setLinks] = useState<EnquiryLinks | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    // `required` accepts spaces, which would send an empty message
    const blank = Array.from(
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        "input[required], textarea[required]",
      ),
    ).find((control) => !control.value.trim());
    if (blank) {
      blank.setCustomValidity("Please fill out this field.");
      blank.reportValidity();
      return;
    }

    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const phone = field("phone");

    const next = enquiryLinks(`Website enquiry: ${field("topic")}`, [
      `Name: ${field("name")}`,
      `Email: ${field("email")}`,
      phone && `Phone: ${phone}`,
      `Message: ${field("message")}`,
    ]);
    setLinks(next);
    window.open(next.whatsapp, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      onInput={(event) => (event.target as HTMLInputElement).setCustomValidity("")}
      className="space-y-5 rounded-2xl border border-border bg-surface p-6"
    >
      <p className="text-xs text-subtle">Fields marked * are required.</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Name"
          name="name"
          placeholder="Claire Moreau"
          required
          autoComplete="name"
        />
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
          autoComplete="email"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Phone / WhatsApp"
          name="phone"
          type="tel"
          placeholder="+33 6 …"
          autoComplete="tel"
        />
        <Select label="I'm interested in" name="topic" defaultValue="A specific trip">
          <option>A specific trip</option>
          <option>A custom / private itinerary</option>
          <option>Becoming a guide with us</option>
          <option>Something else</option>
        </Select>
      </div>

      <Textarea
        label="Message"
        name="message"
        rows={5}
        required
        placeholder="Dates you're considering, group size, what you'd like the trip to feel like…"
        hint="The more detail, the more useful our first reply."
      />

      <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
        <p className="text-xs text-subtle">Opens WhatsApp with your message ready.</p>
        <Button type="submit" variant="gold" size="md">
          Continue in WhatsApp
        </Button>
      </div>

      <div role="status">
        {links && (
          <p className="rounded-xl border border-border bg-surface-2 p-4 text-sm leading-relaxed text-muted">
            <strong className="font-medium text-text">
              Press send in WhatsApp to deliver your message.
            </strong>{" "}
            Didn&apos;t open?{" "}
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-ink underline underline-offset-4"
            >
              Open WhatsApp
            </a>{" "}
            or{" "}
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="text-accent-ink underline underline-offset-4"
            >
              call {siteConfig.phone}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
