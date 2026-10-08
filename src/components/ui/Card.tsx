import { type ElementType, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CardVariant = "surface" | "outline" | "glass" | "raised";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
  children: ReactNode;
}

const variants: Record<CardVariant, string> = {
  surface: "bg-surface border border-border",
  outline: "bg-transparent border border-border",
  glass: "glass border border-border/70",
  raised: "bg-surface border border-border shadow-[0_24px_60px_-30px_rgb(0_0_0/0.85)]",
};

const paddings: Record<CardPadding, string> = {
  none: "",
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

/** Base container for every grouped-content block in the app. */
export function Card({
  as: Tag = "div",
  variant = "surface",
  padding = "md",
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-2xl",
        variants[variant],
        paddings[padding],
        interactive &&
          "transition-all duration-300 hover:-translate-y-1 hover:border-border-strong",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("font-display text-lg font-semibold tracking-tight", className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-sm leading-relaxed text-muted", className)} {...props}>
      {children}
    </p>
  );
}
