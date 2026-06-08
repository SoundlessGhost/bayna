"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const imgs = images.length ? images : ["/products/placeholder.svg"];
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface">
        {/* `unoptimized` for SVG placeholders; drop for raster photos later. */}
        <Image
          src={imgs[active]}
          alt={name}
          fill
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-cover"
          priority
          unoptimized
        />
      </div>

      {imgs.length > 1 && (
        <div className="mt-4 flex gap-3">
          {imgs.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              aria-current={i === active ? "true" : undefined}
              className={cn(
                "relative h-20 w-20 overflow-hidden rounded-xl border",
                i === active ? "border-brand" : "border-border",
              )}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover" unoptimized />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
