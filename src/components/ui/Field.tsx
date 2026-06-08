import { cn } from "@/lib/utils";

export function Field({
  label,
  name,
  error,
  as,
  type = "text",
  placeholder,
  autoComplete,
  defaultValue,
  required,
}: {
  label: string;
  name: string;
  error?: string[];
  as?: "textarea";
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  defaultValue?: string;
  required?: boolean;
}) {
  const id = `field-${name}`;
  const cls = cn(
    "mt-1 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-brand",
    error ? "border-red-400" : "border-border",
  );
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      {as === "textarea" ? (
        <textarea id={id} name={name} rows={3} placeholder={placeholder} autoComplete={autoComplete} defaultValue={defaultValue} className={cls} aria-invalid={!!error} />
      ) : (
        <input id={id} name={name} type={type} placeholder={placeholder} autoComplete={autoComplete} defaultValue={defaultValue} className={cls} aria-invalid={!!error} />
      )}
      {error?.[0] && <p className="mt-1 text-xs text-red-600">{error[0]}</p>}
    </div>
  );
}
