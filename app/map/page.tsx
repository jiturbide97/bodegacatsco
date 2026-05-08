"use client";

import dynamic from "next/dynamic";
import { locations } from "@/lib/locations";
import { useProfileStore } from "@/lib/store";
import { useEffect, useState } from "react";

// Leaflet doesn't render on the server. Load the map only in the browser.
const Map = dynamic(() => import("@/components/Map"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-bodega-ink/60">
      Loading map…
    </div>
  ),
});

export default function MapPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const stamps = useProfileStore((s) => s.stamps);
  const collected = mounted ? stamps.length : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-12">
      <header className="py-6">
        <h1 className="font-display text-4xl font-extrabold tracking-tight">
          The Map
        </h1>
        <p className="mt-2 text-bodega-ink/80">
          Click a marker, then collect the stamp once you've actually been
          there. {collected} of {locations.length} collected so far.
        </p>
      </header>

      <div className="overflow-hidden rounded-3xl border-2 border-bodega-ink shadow-sticker">
        <div style={{ height: "70vh", minHeight: 480 }}>
          <Map locations={locations} />
        </div>
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {locations.map((loc) => (
          <li
            key={loc.id}
            className="flex items-start justify-between gap-4 rounded-2xl border-2 border-bodega-ink bg-white p-4 shadow-sticker"
          >
            <div>
              <h3 className="font-display text-lg font-bold">{loc.name}</h3>
              <p className="text-sm text-bodega-ink/70">{loc.address}</p>
              {loc.catName && (
                <p className="mt-1 text-sm">
                  🐾 <span className="font-semibold">{loc.catName}</span>
                </p>
              )}
            </div>
            <span
              aria-hidden
              className="text-2xl"
              title={loc.stampDesign}
            >
              {loc.stampDesign}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
