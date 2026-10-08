"use client";

import { useState } from "react";
import { Button, Input, Select, Textarea, CheckIconLarge } from "@/components/ui";

/** Contact form — validates locally and shows an inline success state. */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    // Wire to POST /api/v1/messages when the contact endpoint lands (phase 3).
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 600);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-success/30 bg-success-soft p-6">
        <span className="grid size-11 place-items-center rounded-full bg-success text-white">
          <CheckIconLarge className="size-6" />
        </span>
        <div>
          <h2 className="font-display text-lg font-semibold">Message on its way</h2>
          <p className="mt-1 text-sm text-muted">
            A guide from the family replies within one working day — usually much sooner.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setSent(false)}>
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-border bg-surface p-6"
    >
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
        <Select label="I'm interested in" name="topic" defaultValue="trip">
          <option value="trip">A specific trip</option>
          <option value="custom">A custom / private itinerary</option>
          <option value="guide">Becoming a guide with us</option>
          <option value="other">Something else</option>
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
        <p className="text-xs text-subtle">We never share your details.</p>
        <Button type="submit" variant="gold" size="md" loading={submitting}>
          Send message
        </Button>
      </div>
    </form>
  );
}
