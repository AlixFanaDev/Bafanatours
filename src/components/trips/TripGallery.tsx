"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { Modal } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { TripImage } from "@/types/trip";

/**
 * Gallery: 1 large + 2 stacked thumbs on desktop (swipeable row on mobile),
 * click any image for a keyboard-navigable lightbox.
 */
export function TripGallery({ images, title }: { images: TripImage[]; title: string }) {
  const [active, setActive] = useState<number | null>(null);
  const [selected, setSelected] = useState(0);

  const open = useCallback((index: number) => {
    setSelected(index);
    setActive(index);
  }, []);

  const step = useCallback(
    (delta: number) => {
      setSelected((current) => {
        const next = (current + delta + images.length) % images.length;
        setActive(next);
        return next;
      });
    },
    [images.length],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active, step]);

  if (images.length === 0) return null;

  const hero = images[0];
  if (!hero) return null;
  const rest = images.slice(1);

  return (
    <>
      <div className="grid gap-3 md:grid-cols-3">
        <button
          type="button"
          onClick={() => open(0)}
          className="group relative col-span-full aspect-16/10 overflow-hidden rounded-2xl border border-border md:col-span-2 md:aspect-4/3"
          aria-label={`Open ${hero.alt} in full screen`}
        >
          <Image
            src={hero.url}
            alt={hero.alt}
            fill
            priority
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <span className="absolute right-3 bottom-3 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {images.length} photos
          </span>
        </button>

        {rest.slice(0, 2).map((image, index) => (
          <button
            key={image.url}
            type="button"
            onClick={() => open(index + 1)}
            className="group relative hidden aspect-4/3 overflow-hidden rounded-2xl border border-border md:block"
            aria-label={`Open ${image.alt} in full screen`}
          >
            <Image
              src={image.url}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 30vw, 0vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            />
          </button>
        ))}
      </div>

      {/* mobile: remaining images as a horizontal strip */}
      {rest.length > 0 && (
        <div className="mt-3 scrollbar-none flex gap-3 overflow-x-auto pb-1 md:hidden">
          {rest.map((image, index) => (
            <button
              key={image.url}
              type="button"
              onClick={() => open(index + 1)}
              className="relative aspect-4/3 w-64 shrink-0 overflow-hidden rounded-2xl border border-border"
              aria-label={`Open ${image.alt} in full screen`}
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                sizes="256px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        size="lg"
        title={title}
        description={images[selected]?.caption ?? images[selected]?.alt}
      >
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-surface-2">
          <AnimatePresence mode="wait">
            {images[selected] && (
              <motion.div
                key={images[selected].url}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <Image
                  src={images[selected].url}
                  alt={images[selected].alt}
                  fill
                  sizes="(min-width: 768px) 60vw, 90vw"
                  className="object-cover"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-4 text-sm",
              "text-muted transition-colors hover:border-border-strong hover:text-text",
            )}
          >
            ← Prev
          </button>
          <span className="text-xs text-subtle" aria-live="polite">
            {selected + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={() => step(1)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-4 text-sm",
              "text-muted transition-colors hover:border-border-strong hover:text-text",
            )}
          >
            Next →
          </button>
        </div>
      </Modal>
    </>
  );
}
