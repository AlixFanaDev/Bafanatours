import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

/* Shared field chrome -------------------------------------------------- */

const fieldBase =
  "w-full rounded-xl border border-border bg-surface-2 px-4 text-sm text-text " +
  "placeholder:text-subtle transition-colors duration-200 " +
  "focus:border-accent-ink focus:outline-none focus:ring-2 focus:ring-accent-ink/25 " +
  "disabled:opacity-60 aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger/25";

const controlHeight = "h-11";

interface FieldShellProps {
  label?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  id: string;
  control: ReactNode;
}

function FieldShell({ label, hint, error, id, control, className }: FieldShellProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-text">
          {label}
        </label>
      )}
      {control}
      {error ? (
        <p role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : (
        hint && <p className="text-xs text-subtle">{hint}</p>
      )}
    </div>
  );
}

/* Input ---------------------------------------------------------------- */

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  /** Non-interactive adornment at the start of the field (icon, currency…). */
  startAdornment?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, startAdornment, className, id: providedId, required, ...props },
  ref,
) {
  const autoId = useId();
  const id = providedId ?? autoId;

  const control = startAdornment ? (
    <div className="relative">
      <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-subtle">
        {startAdornment}
      </span>
      <input
        ref={ref}
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        className={cn(fieldBase, controlHeight, "pl-10", className)}
        {...props}
      />
    </div>
  ) : (
    <input
      ref={ref}
      id={id}
      required={required}
      aria-invalid={error ? true : undefined}
      className={cn(fieldBase, controlHeight, className)}
      {...props}
    />
  );

  return <FieldShell label={label} hint={hint} error={error} id={id} control={control} />;
});

/* Textarea ------------------------------------------------------------- */

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, className, id: providedId, required, ...props },
  ref,
) {
  const autoId = useId();
  const id = providedId ?? autoId;

  const control = (
    <textarea
      ref={ref}
      id={id}
      required={required}
      aria-invalid={error ? true : undefined}
      className={cn(fieldBase, "min-h-28 resize-y py-3", className)}
      {...props}
    />
  );

  return <FieldShell label={label} hint={hint} error={error} id={id} control={control} />;
});

/* Select --------------------------------------------------------------- */

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, hint, error, className, children, id: providedId, ...props },
  ref,
) {
  const autoId = useId();
  const id = providedId ?? autoId;

  const control = (
    <select
      ref={ref}
      id={id}
      aria-invalid={error ? true : undefined}
      className={cn(
        fieldBase,
        controlHeight,
        "cursor-pointer appearance-none pr-10",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );

  return <FieldShell label={label} hint={hint} error={error} id={id} control={control} />;
});
