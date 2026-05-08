"use client";

// Client state for the user's profile, persisted to localStorage.
//
// This is intentionally the SAME shape we'll move to Supabase later:
//   profiles: { display_name, avatar_config }
//   visits:   { user_id, location_id, visited_at }
// Swap these actions to call Supabase and the components don't change.

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AvatarConfig } from "@/components/CatAvatar";

export type Stamp = {
  locationId: string;
  collectedAt: string; // ISO timestamp
};

export type Profile = {
  displayName: string;
  avatar: AvatarConfig;
};

type State = {
  profile: Profile;
  stamps: Stamp[];
  setDisplayName: (name: string) => void;
  setAvatar: (avatar: Partial<AvatarConfig>) => void;
  collectStamp: (locationId: string) => void;
  removeStamp: (locationId: string) => void;
  reset: () => void;
};

const DEFAULT_PROFILE: Profile = {
  displayName: "Bodega Wanderer",
  avatar: {
    primary: "#f4a261",
    secondary: "#fdf6e3",
    accessory: "bowtie",
  },
};

export const useProfileStore = create<State>()(
  persist(
    (set, get) => ({
      profile: DEFAULT_PROFILE,
      stamps: [],
      setDisplayName: (name) =>
        set((s) => ({ profile: { ...s.profile, displayName: name } })),
      setAvatar: (avatar) =>
        set((s) => ({
          profile: { ...s.profile, avatar: { ...s.profile.avatar, ...avatar } },
        })),
      collectStamp: (locationId) => {
        if (get().stamps.some((s) => s.locationId === locationId)) return;
        set((s) => ({
          stamps: [
            ...s.stamps,
            { locationId, collectedAt: new Date().toISOString() },
          ],
        }));
      },
      removeStamp: (locationId) =>
        set((s) => ({
          stamps: s.stamps.filter((st) => st.locationId !== locationId),
        })),
      reset: () => set({ profile: DEFAULT_PROFILE, stamps: [] }),
    }),
    {
      name: "bodega-cats-collective.profile",
      version: 1,
    }
  )
);

export function hasStamp(stamps: Stamp[], locationId: string): boolean {
  return stamps.some((s) => s.locationId === locationId);
}
