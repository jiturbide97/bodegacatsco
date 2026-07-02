"use client";

import Link from "next/link";
import StampBook from "@/components/StampBook";
import { locations } from "@/lib/locations";
import { useProfileStore } from "@/lib/store";
import { useEffect, useState } from "react";

export default function StampsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const stamps = useProfileStore((s) => s.stamps);
  const collected = mounted ? stamps.length : 0;
  const total = locations.length;
  const allCollected = mounted && collected === total && total > 0;

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24">
      <header className="py-8">
        <h1 className="font-display text-4xl font-extrabold tracking-tight">
          The Stamp Book
        </h1>
        <p className="mt-2 text-bodega-ink/80">
          {collected} of {total} stamps collected.{" "}
          {allCollected
            ? "You've finished it. See your reward on your profile."
            : "Tap the map to mark a bodega visited."}
        </p>
      </header>

      <section className="rounded-3xl border-2 border-bodega-ink bg-white p-6 shadow-sticker md:p-8">
        <StampBook />
      </section>

      <div className="mt-8 flex justify-center">
        <Link href="/live/map" className="btn-sticker">
          Open the map →
        </Link>
      </div>
    </div>
  );
}
