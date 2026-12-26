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
  "w-full rounded-xl border border-field-border bg-surface-2 px-4 text-sm text-text " +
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

/** Id of the message shown under a field, so the control can point at it. */
const messageId = (id: string, error?: string, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

function FieldShell({
  label,
  hint,
  error,
  required,
  id,
  control,
  className,
}: FieldShellProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-text">
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
      )}
      {control}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-xs text-subtle">
            {hint}
          </p>
        )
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
        aria-describedby={messageId(id, error, hint)}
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
      aria-describedby={messageId(id, error, hint)}
      className={cn(fieldBase, controlHeight, className)}
      {...props}
    />
  );

  return (
    <FieldShell
      label={label}
      hint={hint}
      error={error}
      required={required}
      id={id}
      control={control}
    />
  );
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
      aria-describedby={messageId(id, error, hint)}
      className={cn(fieldBase, "min-h-28 resize-y py-3", className)}
      {...props}
    />
  );

  return (
    <FieldShell
      label={label}
      hint={hint}
      error={error}
      required={required}
      id={id}
      control={control}
    />
  );
});

/* Select --------------------------------------------------------------- */

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, hint, error, className, children, id: providedId, required, ...props },
  ref,
) {
  const autoId = useId();
  const id = providedId ?? autoId;

  const control = (
    <select
      ref={ref}
      id={id}
      required={required}
      aria-invalid={error ? true : undefined}
      aria-describedby={messageId(id, error, hint)}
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

  return (
    <FieldShell
      label={label}
      hint={hint}
      error={error}
      required={required}
      id={id}
      control={control}
    />
  );
});
