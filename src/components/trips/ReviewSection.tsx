"use client";

import { useState } from "react";
import { Button, Modal, Textarea, Input, CheckIconLarge } from "@/components/ui";
import { RatingStars } from "@/components/trips/RatingStars";
import { FadeIn } from "@/components/animations";
import { formatDate } from "@/lib/utils";
import type { Review } from "@/types/user";

interface ReviewSectionProps {
  reviews: Review[];
  rating: number;
  reviewCount: number;
  tripTitle: string;
}

/** Aggregate score + review list + a Modal-based "write a review" form. */
export function ReviewSection({
  reviews,
  rating,
  reviewCount,
  tripTitle,
}: ReviewSectionProps) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(5);
  const [comment, setComment] = useState("");
  const [author, setAuthor] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (comment.trim().length < 10) {
      setError("Please write at least a sentence so others benefit.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const close = () => {
    setOpen(false);
    // reset shortly after exit animation so the form is fresh next time
    setTimeout(() => {
      setSubmitted(false);
      setComment("");
      setAuthor("");
      setScore(5);
      setError(null);
    }, 300);
  };

  return (
    <section aria-labelledby="reviews-heading" className="scroll-mt-28">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="font-display text-4xl font-semibold text-gold">
            {rating.toFixed(1)}
          </span>
          <div>
            <RatingStars rating={rating} size="md" />
            <p className="mt-0.5 text-xs text-subtle">
              based on {reviewCount} verified reviews
            </p>
          </div>
        </div>

        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
          Write a review
        </Button>
      </div>

      <h2 id="reviews-heading" className="sr-only">
        Traveler reviews
      </h2>

      <div className="mt-6 space-y-4">
        {reviews.length === 0 && (
          <p className="rounded-2xl border border-dashed border-border p-6 text-sm text-muted">
            No reviews for this trip yet — you could be the first.
          </p>
        )}

        {reviews.map((review) => (
          <FadeIn key={review.id}>
            <figure className="rounded-2xl border border-border bg-surface p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-accent-soft font-display text-sm font-semibold text-accent-ink">
                    {review.authorName.charAt(0)}
                  </span>
                  <div>
                    <figcaption className="text-sm font-medium">
                      {review.authorName}
                    </figcaption>
                    <p className="text-xs text-subtle">
                      {review.country ?? "Morocco traveler"}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <RatingStars rating={review.rating} />
                  <p className="mt-0.5 text-[11px] text-subtle">
                    {formatDate(review.createdAt)}
                  </p>
                </div>
              </div>
              <blockquote className="mt-3 text-sm leading-relaxed text-muted">
                “{review.comment}”
              </blockquote>
            </figure>
          </FadeIn>
        ))}
      </div>

      <Modal
        open={open}
        onClose={close}
        title={submitted ? "Thank you!" : `Review ${tripTitle}`}
        description={
          submitted
            ? "Your review is queued — we publish it after a quick check that you traveled with us."
            : "Reviews only come from travelers who booked through BafanaTours."
        }
      >
        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-4 text-center">
            <span className="grid size-14 place-items-center rounded-full bg-success-soft text-success">
              <CheckIconLarge className="size-7" />
            </span>
            <Button variant="gold" size="md" onClick={close}>
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5">
            <div>
              <span className="text-sm font-medium">Your rating</span>
              <div className="mt-2 flex gap-2" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={score === value}
                    onClick={() => setScore(value)}
                    aria-label={`${value} star${value > 1 ? "s" : ""}`}
                    className={
                      score >= value
                        ? "text-gold transition-transform hover:scale-110"
                        : "text-border-strong transition-transform hover:scale-110"
                    }
                  >
                    <svg
                      className="size-7"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="m10 1.6 2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.6l-5.1 2.7 1-5.7-4.1-4 5.7-.8Z" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            <Input
              label="Your name"
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              placeholder="Claire M."
              required
            />

            <Textarea
              label="Your review"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="What stood out? What would you tell someone before they book?"
              rows={4}
              error={error ?? undefined}
              required
            />

            <div className="flex justify-end gap-3 border-t border-border pt-4">
              <Button variant="ghost" size="md" onClick={close}>
                Cancel
              </Button>
              <Button type="submit" variant="gold" size="md">
                Submit review
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </section>
  );
}
