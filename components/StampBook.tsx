"use client";

import { locations } from "@/lib/locations";
import { hasStamp, useProfileStore } from "@/lib/store";
import { useEffect, useState } from "react";

type Props = {
  showLabels?: boolean;
};

export default function StampBook({ showLabels = true }: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const stamps = useProfileStore((s) => s.stamps);

  return (
    <div className="mx-auto grid max-w-2xl grid-cols-3 gap-4">
      {locations.map((loc) => {
        const collected = mounted && hasStamp(stamps, loc.id);
        return (
          <div key={loc.id} className="flex flex-col items-center text-center">
            <div
              className={`stamp-slot w-full ${
                collected ? "stamp-slot--collected" : ""
              }`}
              aria-label={
                collected ? `${loc.name} stamp collected` : `${loc.name} stamp not collected`
              }
            >
              <span
                className={`text-3xl ${
                  collected ? "" : "opacity-30 grayscale"
                }`}
              >
                {loc.stampDesign}
              </span>
            </div>
            {showLabels && (
              <p className="mt-2 line-clamp-2 text-xs font-medium text-bodega-ink/80">
                {loc.name}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
