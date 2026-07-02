"use client";

import Link from "next/link";
import CatAvatar from "@/components/CatAvatar";
import { locations } from "@/lib/locations";
import { useProfileStore } from "@/lib/store";
import { useEffect, useState } from "react";

export default function HomePage() {
  // Guard against SSR hydration mismatch on persisted state
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const stamps = useProfileStore((s) => s.stamps);
  const profile = useProfileStore((s) => s.profile);
  const collected = mounted ? stamps.length : 0;
  const total = locations.length;
  const allCollected = mounted && collected === total && total > 0;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24">
      {/* Hero */}
      <section className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-3 inline-block rounded-full border-2 border-bodega-ink/20 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-bodega-ink/70">
            A NYC Project
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
            Bodega Cats
            <br />
            <span className="text-bodega-tomato">Collective</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-bodega-ink/80">
            A love letter to the cats behind the counter. Visit bodegas across
            the five boroughs, collect a stamp at each one, and unlock something
            special when your booklet is full.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/live/map" className="btn-sticker">
              Explore the map →
            </Link>
            <Link href="/live/customize" className="btn-sticker btn-sticker--ghost">
              Customize your cat
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-bodega-mint/40" aria-hidden />
          <div className="relative flex items-center justify-center rounded-[2rem] border-2 border-bodega-ink bg-white p-6 shadow-sticker">
            <CatAvatar
              size={260}
              config={mounted ? profile.avatar : undefined}
            />
          </div>
        </div>
      </section>

      {/* Progress */}
      <section className="mt-6 rounded-3xl border-2 border-bodega-ink bg-white p-6 shadow-sticker md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-bodega-ink/60">
              Your collection
            </p>
            <h2 className="font-display text-3xl font-bold">
              {collected} of {total} stamps
            </h2>
          </div>
          <Link href="/live/stamps" className="btn-sticker btn-sticker--mint">
            Open stamp book
          </Link>
        </div>
        <div className="mt-5 h-3 w-full overflow-hidden rounded-full border-2 border-bodega-ink bg-bodega-cream">
          <div
            className="h-full bg-bodega-sun transition-[width] duration-500"
            style={{ width: total ? `${(collected / total) * 100}%` : "0%" }}
          />
        </div>
        {allCollected && (
          <p className="mt-4 text-bodega-tomato font-semibold">
            🎉 You've collected every stamp — head to your profile to claim your
            unlock.
          </p>
        )}
      </section>

      {/* How it works */}
      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          {
            title: "1. Pick your cat",
            body: "Customize your avatar — colors, accessories, attitude. This is the cat that goes with you on every visit.",
          },
          {
            title: "2. Visit the bodegas",
            body: "Find them on the map. Each location has its own cat, its own stamp, its own little story.",
          },
          {
            title: "3. Fill the book, unlock the thing",
            body: "Collect every stamp and the collective opens up something just for you.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border-2 border-bodega-ink bg-white p-5 shadow-sticker"
          >
            <h3 className="font-display text-xl font-bold">{card.title}</h3>
            <p className="mt-2 text-bodega-ink/80">{card.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
