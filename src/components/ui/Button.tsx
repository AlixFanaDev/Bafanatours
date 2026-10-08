import Link from "next/link";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowIcon } from "./icons";

export type ButtonVariant =
  "gold" | "accent" | "outline" | "ghost" | "surface" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  /** Renders an arrow affordance after the label. */
  withArrow?: boolean;
  href?: string;
  children: ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  gold: "bg-cta text-cta-fg hover:bg-cta-hover shadow-[0_12px_30px_-14px_var(--cta)]",
  accent:
    "bg-accent text-white hover:bg-accent-hover shadow-[0_12px_30px_-14px_var(--accent-solid)]",
  outline:
    "border border-border-strong text-text hover:border-accent-ink hover:text-accent-ink bg-transparent",
  ghost: "text-muted hover:text-text hover:bg-surface-2",
  surface: "bg-surface-2 text-text border border-border hover:border-border-strong",
  danger: "bg-danger text-white hover:opacity-90",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-6 text-sm gap-2",
  lg: "h-13 px-8 text-base gap-2.5",
};

const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full font-display font-medium tracking-tight transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

function Spinner() {
  return (
    <svg
      className="size-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="4"
      />
      <path
        d="M22 12a10 10 0 0 0-10-10"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Primary action component.
 *
 * `href` swaps the element for a Next.js `<Link>` while keeping identical
 * styling — no wrapper elements, no `asChild` magic.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "gold",
    size = "md",
    loading = false,
    withArrow = false,
    href,
    className,
    disabled,
    children,
    type = "button",
    ...props
  },
  ref,
) {
  const classes = cn(base, variants[variant], sizes[size], className);

  const content = (
    <>
      {loading && <Spinner />}
      <span>{children}</span>
      {withArrow && !loading && <ArrowIcon className="size-4" />}
    </>
  );

  if (href !== undefined) {
    return (
      <Link href={href} className={classes} aria-busy={loading || undefined}>
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {content}
    </button>
  );
});
