"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { countries, type Country } from "@/data/countries";
import { cn } from "@/lib/utils";

function flagEmoji(iso2: string): string {
  return iso2
    .toUpperCase()
    .replace(/./g, (ch) => String.fromCodePoint(127397 + ch.charCodeAt(0)));
}

/**
 * International phone input: country-code selector (searchable) + national
 * number. Emits a hidden `name` field as E.164 (e.g. +8801712345678).
 */
export function PhoneInput({
  name = "phone",
  defaultCountry = "BD",
  error,
  placeholder = "Phone number",
}: {
  name?: string;
  defaultCountry?: string;
  error?: string[];
  placeholder?: string;
}) {
  const [country, setCountry] = useState<Country>(
    () => countries.find((c) => c.iso2 === defaultCountry) ?? countries[0],
  );
  const [national, setNational] = useState("");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  const e164 = `+${country.dial}${national.replace(/\D/g, "")}`;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    const qDigits = q.replace(/\D/g, "");
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.iso2.toLowerCase().includes(q) ||
        (qDigits && c.dial.includes(qDigits)),
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const borderCls = error ? "border-red-400" : "border-border";

  return (
    <div className="relative" ref={ref}>
      <input type="hidden" name={name} value={e164} readOnly />
      <div className="mt-1 flex gap-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded-lg border bg-background px-3 py-2 text-sm",
            borderCls,
          )}
        >
          <span className="text-base leading-none">{flagEmoji(country.iso2)}</span>
          <span>(+{country.dial})</span>
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-muted" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          value={national}
          onChange={(e) => setNational(e.target.value)}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-label="Phone number"
          className={cn(
            "w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-brand",
            borderCls,
          )}
        />
      </div>

      {open && (
        <div className="absolute z-30 mt-1 w-full max-w-sm rounded-xl border border-border bg-background shadow-lg">
          <div className="border-b border-border p-2">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country…"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <ul role="listbox" className="max-h-60 overflow-y-auto py-1">
            {filtered.map((c) => (
              <li key={`${c.iso2}-${c.dial}`}>
                <button
                  type="button"
                  onClick={() => {
                    setCountry(c);
                    setOpen(false);
                    setQuery("");
                  }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-surface"
                >
                  <span className="text-base leading-none">{flagEmoji(c.iso2)}</span>
                  <span className="shrink-0 text-muted">(+{c.dial})</span>
                  <span className="truncate">{c.name}</span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-3 py-2 text-sm text-muted">No match</li>
            )}
          </ul>
        </div>
      )}

      {error?.[0] && <p className="mt-1 text-xs text-red-600">{error[0]}</p>}
    </div>
  );
}
