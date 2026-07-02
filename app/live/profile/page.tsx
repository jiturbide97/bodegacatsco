"use client";

import Link from "next/link";
import CatAvatar from "@/components/CatAvatar";
import StampBook from "@/components/StampBook";
import { locations } from "@/lib/locations";
import { useProfileStore } from "@/lib/store";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const profile = useProfileStore((s) => s.profile);
  const stamps = useProfileStore((s) => s.stamps);
  const setDisplayName = useProfileStore((s) => s.setDisplayName);
  const reset = useProfileStore((s) => s.reset);

  const collected = mounted ? stamps.length : 0;
  const total = locations.length;
  const allCollected = mounted && collected === total && total > 0;

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24">
      <header className="grid gap-8 py-8 md:grid-cols-[auto,1fr] md:items-center">
        <div className="rounded-3xl border-2 border-bodega-ink bg-white p-4 shadow-sticker">
          <CatAvatar size={180} config={mounted ? profile.avatar : undefined} />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-bodega-ink/60">
            Member of the Collective
          </p>
          {mounted ? (
            <input
              value={profile.displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="mt-1 w-full rounded-lg border-2 border-transparent bg-transparent font-display text-4xl font-extrabold tracking-tight outline-none hover:border-bodega-ink/20 focus:border-bodega-ink md:text-5xl"
            />
          ) : (
            <h1 className="mt-1 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
              &nbsp;
            </h1>
          )}
          <p className="mt-2 text-bodega-ink/80">
            {collected} of {total} stamps collected.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/live/customize" className="btn-sticker">
              Customize cat
            </Link>
            <Link href="/live/map" className="btn-sticker btn-sticker--ghost">
              Find more bodegas
            </Link>
          </div>
        </div>
      </header>

      <section className="mt-6 rounded-3xl border-2 border-bodega-ink bg-white p-6 shadow-sticker md:p-8">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="font-display text-2xl font-bold">Stamp book</h2>
          <span className="text-sm text-bodega-ink/60">
            {collected}/{total}
          </span>
        </div>
        <StampBook />
      </section>

      {allCollected && (
        <section className="mt-8 rounded-3xl border-2 border-bodega-ink bg-bodega-tomato/95 p-8 text-bodega-cream shadow-sticker">
          <p className="text-sm font-semibold uppercase tracking-widest opacity-80">
            Unlocked
          </p>
          <h2 className="mt-1 font-display text-3xl font-extrabold">
            🎉 You did it.
          </h2>
          <p className="mt-3 max-w-xl">
            Every stamp collected. The reward goes here — placeholder for the
            unlock you'll add later (artwork, a code, a secret page, whatever
            the collective wants to give back).
          </p>
        </section>
      )}

      <div className="mt-12 text-center">
        <button
          onClick={() => {
            if (confirm("Reset profile and clear all stamps?")) reset();
          }}
          className="text-sm text-bodega-ink/50 underline-offset-4 hover:underline"
        >
          Reset profile
        </button>
      </div>
    </div>
  );
}
