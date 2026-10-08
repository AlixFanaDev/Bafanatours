import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** `narrow` is tuned for prose/forms, `wide` for galleries. */
  size?: "default" | "narrow" | "wide";
  children: ReactNode;
}

const sizes = {
  default: "max-w-7xl",
  narrow: "max-w-3xl",
  wide: "max-w-[90rem]",
};

/** Horizontally-centred, responsive page gutter. */
export function Container({
  size = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div className={cn("page-container", sizes[size], className)} {...props}>
      {children}
    </div>
  );
}

/** Section heading used across marketing pages. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-accent-ink uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold text-balance sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
