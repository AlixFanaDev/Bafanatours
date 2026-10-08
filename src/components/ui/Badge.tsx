import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone = "gold" | "accent" | "neutral" | "success" | "danger" | "info";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: "sm" | "md";
  /** Small status dot (useful in dashboards). */
  dot?: boolean;
}

const tones: Record<BadgeTone, string> = {
  gold: "bg-gold-soft text-gold border-gold/30",
  accent: "bg-accent-soft text-accent-ink border-accent-ink/30",
  neutral: "bg-surface-2 text-muted border-border",
  success: "bg-success-soft text-success border-success/30",
  danger: "bg-danger-soft text-danger border-danger/30",
  info: "bg-info-soft text-info border-info/30",
};

const sizes = {
  sm: "h-5 px-2 text-[11px]",
  md: "h-6 px-2.5 text-xs",
};

export function Badge({
  tone = "neutral",
  size = "md",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-medium whitespace-nowrap",
        "tracking-[0.06em] uppercase",
        tones[tone],
        sizes[size],
        className,
      )}
      {...props}
    >
      {dot && (
        <span className="size-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
      )}
      {children}
    </span>
  );
}
