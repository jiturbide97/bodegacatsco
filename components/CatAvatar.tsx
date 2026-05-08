"use client";

import React from "react";

export type Accessory =
  | "none"
  | "bowtie"
  | "glasses"
  | "beanie"
  | "crown"
  | "bandana";

export type AvatarConfig = {
  primary: string;
  secondary: string;
  accessory: Accessory;
};

export const ACCESSORIES: { value: Accessory; label: string }[] = [
  { value: "none", label: "None" },
  { value: "bowtie", label: "Bowtie" },
  { value: "glasses", label: "Glasses" },
  { value: "beanie", label: "Beanie" },
  { value: "crown", label: "Crown" },
  { value: "bandana", label: "Bandana" },
];

export const PALETTE_PRIMARY: string[] = [
  "#f4a261", // sun (orange tabby)
  "#1d1b1a", // ink (black cat)
  "#fdf6e3", // cream (white cat)
  "#a08a6e", // tan (siamese)
  "#8d8d8d", // grey
  "#e76f51", // tomato (ginger)
  "#5b3a29", // brown
];

export const PALETTE_SECONDARY: string[] = [
  "#fdf6e3", // cream
  "#fff",
  "#fbd5b5", // light peach
  "#a8dadc", // mint
  "#ffd6e0", // pink
  "#caa472", // tan
];

const DEFAULT_CONFIG: AvatarConfig = {
  primary: PALETTE_PRIMARY[0],
  secondary: PALETTE_SECONDARY[0],
  accessory: "bowtie",
};

type Props = {
  config?: Partial<AvatarConfig>;
  size?: number;
  className?: string;
};

export default function CatAvatar({ config, size = 180, className }: Props) {
  const cfg: AvatarConfig = { ...DEFAULT_CONFIG, ...config };
  const { primary, secondary, accessory } = cfg;

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Bodega cat avatar"
    >
      {/* Body suggestion (chest peeking under head) */}
      <ellipse cx="100" cy="180" rx="55" ry="22" fill={primary} stroke="#1d1b1a" strokeWidth="3" />
      <ellipse cx="100" cy="182" rx="34" ry="12" fill={secondary} opacity="0.9" />

      {/* Ears (outer) */}
      <polygon points="42,55 60,18 80,55" fill={primary} stroke="#1d1b1a" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="120,55 140,18 158,55" fill={primary} stroke="#1d1b1a" strokeWidth="3" strokeLinejoin="round" />

      {/* Ears (inner) */}
      <polygon points="52,52 62,32 74,52" fill={secondary} />
      <polygon points="126,52 140,32 152,52" fill={secondary} />

      {/* Head */}
      <ellipse cx="100" cy="100" rx="62" ry="56" fill={primary} stroke="#1d1b1a" strokeWidth="3" />

      {/* Cheeks blush */}
      <circle cx="62" cy="118" r="9" fill={secondary} opacity="0.85" />
      <circle cx="138" cy="118" r="9" fill={secondary} opacity="0.85" />

      {/* Eyes */}
      <ellipse cx="78" cy="98" rx="6" ry="9" fill="#1d1b1a" />
      <ellipse cx="122" cy="98" rx="6" ry="9" fill="#1d1b1a" />
      {/* Eye shine */}
      <circle cx="80" cy="94" r="2" fill="#fff" />
      <circle cx="124" cy="94" r="2" fill="#fff" />

      {/* Nose */}
      <path d="M96,116 Q100,122 104,116 Q102,120 100,121 Q98,120 96,116 Z" fill="#e76f51" stroke="#1d1b1a" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Mouth */}
      <path d="M100,121 Q100,128 92,128" stroke="#1d1b1a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M100,121 Q100,128 108,128" stroke="#1d1b1a" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Whiskers */}
      <g stroke="#1d1b1a" strokeWidth="1.5" strokeLinecap="round" opacity="0.85">
        <line x1="50" y1="118" x2="70" y2="120" />
        <line x1="50" y1="125" x2="70" y2="125" />
        <line x1="150" y1="118" x2="130" y2="120" />
        <line x1="150" y1="125" x2="130" y2="125" />
      </g>

      {/* Accessory layer */}
      {accessory === "bowtie" && (
        <g>
          <polygon points="80,162 100,154 100,170" fill="#e76f51" stroke="#1d1b1a" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="120,162 100,154 100,170" fill="#e76f51" stroke="#1d1b1a" strokeWidth="2" strokeLinejoin="round" />
          <rect x="96" y="156" width="8" height="14" rx="2" fill="#1d1b1a" />
        </g>
      )}

      {accessory === "glasses" && (
        <g stroke="#1d1b1a" strokeWidth="3" fill="none">
          <circle cx="78" cy="98" r="14" fill="rgba(168,218,220,0.25)" />
          <circle cx="122" cy="98" r="14" fill="rgba(168,218,220,0.25)" />
          <line x1="92" y1="98" x2="108" y2="98" />
          <line x1="64" y1="95" x2="56" y2="92" />
          <line x1="136" y1="95" x2="144" y2="92" />
        </g>
      )}

      {accessory === "beanie" && (
        <g>
          <path d="M40,55 Q100,5 160,55 L160,68 Q100,38 40,68 Z" fill="#264653" stroke="#1d1b1a" strokeWidth="3" strokeLinejoin="round" />
          <rect x="40" y="60" width="120" height="14" rx="3" fill="#a8dadc" stroke="#1d1b1a" strokeWidth="3" />
          <circle cx="100" cy="20" r="8" fill="#e76f51" stroke="#1d1b1a" strokeWidth="2.5" />
        </g>
      )}

      {accessory === "crown" && (
        <g>
          <polygon
            points="55,40 70,20 85,40 100,15 115,40 130,20 145,40 145,52 55,52"
            fill="#f4d35e"
            stroke="#1d1b1a"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="70" cy="22" r="3" fill="#e76f51" stroke="#1d1b1a" strokeWidth="1.5" />
          <circle cx="100" cy="17" r="3.5" fill="#e76f51" stroke="#1d1b1a" strokeWidth="1.5" />
          <circle cx="130" cy="22" r="3" fill="#e76f51" stroke="#1d1b1a" strokeWidth="1.5" />
        </g>
      )}

      {accessory === "bandana" && (
        <g>
          <path
            d="M55,158 Q100,172 145,158 L150,178 Q100,192 50,178 Z"
            fill="#e76f51"
            stroke="#1d1b1a"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="80" cy="170" r="2.5" fill="#fdf6e3" />
          <circle cx="100" cy="174" r="2.5" fill="#fdf6e3" />
          <circle cx="120" cy="170" r="2.5" fill="#fdf6e3" />
        </g>
      )}
    </svg>
  );
}
