"use client";

import CatAvatar, {
  ACCESSORIES,
  PALETTE_PRIMARY,
  PALETTE_SECONDARY,
} from "@/components/CatAvatar";
import { useProfileStore } from "@/lib/store";
import { useEffect, useState } from "react";

export default function CustomizePage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const profile = useProfileStore((s) => s.profile);
  const setAvatar = useProfileStore((s) => s.setAvatar);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24">
      <header className="py-8">
        <h1 className="font-display text-4xl font-extrabold tracking-tight">
          Customize your cat
        </h1>
        <p className="mt-2 text-bodega-ink/80">
          Pick a primary color, an accent, and an accessory. Saved
          automatically.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-[auto,1fr]">
        <div className="self-start rounded-3xl border-2 border-bodega-ink bg-white p-6 shadow-sticker">
          <CatAvatar size={240} config={mounted ? profile.avatar : undefined} />
        </div>

        <div className="space-y-8">
          <Group label="Primary color">
            <Swatches
              values={PALETTE_PRIMARY}
              selected={mounted ? profile.avatar.primary : PALETTE_PRIMARY[0]}
              onSelect={(v) => setAvatar({ primary: v })}
            />
            <ColorInput
              value={mounted ? profile.avatar.primary : PALETTE_PRIMARY[0]}
              onChange={(v) => setAvatar({ primary: v })}
            />
          </Group>

          <Group label="Accent / belly color">
            <Swatches
              values={PALETTE_SECONDARY}
              selected={mounted ? profile.avatar.secondary : PALETTE_SECONDARY[0]}
              onSelect={(v) => setAvatar({ secondary: v })}
            />
            <ColorInput
              value={mounted ? profile.avatar.secondary : PALETTE_SECONDARY[0]}
              onChange={(v) => setAvatar({ secondary: v })}
            />
          </Group>

          <Group label="Accessory">
            <div className="flex flex-wrap gap-2">
              {ACCESSORIES.map((a) => {
                const active =
                  mounted && profile.avatar.accessory === a.value;
                return (
                  <button
                    key={a.value}
                    onClick={() => setAvatar({ accessory: a.value })}
                    className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition ${
                      active
                        ? "border-bodega-ink bg-bodega-ink text-bodega-cream"
                        : "border-bodega-ink/40 bg-white hover:border-bodega-ink"
                    }`}
                  >
                    {a.label}
                  </button>
                );
              })}
            </div>
          </Group>
        </div>
      </div>
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 font-display text-lg font-bold">{label}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Swatches({
  values,
  selected,
  onSelect,
}: {
  values: string[];
  selected: string;
  onSelect: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {values.map((v) => {
        const active = v === selected;
        return (
          <button
            key={v}
            aria-label={`Choose color ${v}`}
            onClick={() => onSelect(v)}
            className={`h-10 w-10 rounded-full border-2 transition ${
              active
                ? "border-bodega-ink ring-2 ring-bodega-ink/40 ring-offset-2 ring-offset-bodega-cream"
                : "border-bodega-ink/40 hover:border-bodega-ink"
            }`}
            style={{ background: v }}
          />
        );
      })}
    </div>
  );
}

function ColorInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-bodega-ink/70">
      <span>Custom:</span>
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-8 w-12 cursor-pointer rounded border-2 border-bodega-ink/40 bg-transparent"
      />
      <span className="font-mono text-xs">{value}</span>
    </label>
  );
}
