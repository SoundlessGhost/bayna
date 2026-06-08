import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Long-form text styling without a typography plugin (Tailwind v4 child variants). */
export function Prose({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl text-muted leading-relaxed",
        "[&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-foreground",
        "[&_h3]:mt-6 [&_h3]:font-medium [&_h3]:text-foreground",
        "[&_p]:mt-4",
        "[&_a]:text-brand [&_a]:underline",
        "[&_strong]:text-foreground [&_strong]:font-semibold",
        "[&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-1.5",
        className,
      )}
    >
      {children}
    </div>
  );
}
