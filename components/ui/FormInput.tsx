import clsx from "clsx";
import { forwardRef } from "react";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  id: string;
}

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  id: string;
}

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  id: string;
  options: { value: string; label: string }[];
}

const fieldBase =
  "w-full rounded-lg border bg-white px-4 py-3 text-depth placeholder:text-slate/50 " +
  "transition-colors duration-150 " +
  "focus:outline-none focus:ring-2 focus:ring-electric-teal focus:border-electric-teal " +
  "border-sky/30 hover:border-sky/60";

const errorField = "border-red-400 focus:ring-red-400 focus:border-red-400";

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, id, className, ...props }, ref) => (
    <div className={clsx("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-depth">
        {label}
      </label>
      <input
        ref={ref}
        id={id}
        className={clsx(fieldBase, error && errorField)}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={!!error}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  )
);
FormInput.displayName = "FormInput";

export const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ label, error, id, className, ...props }, ref) => (
    <div className={clsx("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-depth">
        {label}
      </label>
      <textarea
        ref={ref}
        id={id}
        rows={5}
        className={clsx(fieldBase, "resize-none", error && errorField)}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={!!error}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  )
);
FormTextarea.displayName = "FormTextarea";

export const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ label, error, id, options, className, ...props }, ref) => (
    <div className={clsx("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-depth">
        {label}
      </label>
      <select
        ref={ref}
        id={id}
        className={clsx(fieldBase, "cursor-pointer appearance-none", error && errorField)}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={!!error}
        {...props}
      >
        <option value="">Select a service…</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  )
);
FormSelect.displayName = "FormSelect";
