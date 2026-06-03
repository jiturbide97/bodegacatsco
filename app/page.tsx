export default function HomePage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-2xl flex-col items-center justify-center px-4 pb-16 text-center">
      <p className="mb-10 inline-block rounded-full border-2 border-bodega-ink/20 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-bodega-ink/70">
        Bodega Cats Collective
      </p>

      <div className="relative">
        <div
          className="absolute -inset-6 rounded-[2rem] bg-bodega-mint/40"
          aria-hidden
        />
        <div className="relative flex items-center justify-center rounded-[2rem] border-2 border-bodega-ink bg-white p-8 shadow-sticker">
          <SleepingCat size={240} />
        </div>
      </div>

      <h1 className="mt-10 font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
        Currently <span className="text-bodega-tomato">catnapping</span>.
      </h1>
      <p className="mt-5 max-w-md text-lg text-bodega-ink/80">
        The Bodega Cats Collective site is currently a work in progress. Check
        back soon — we&apos;ll be up and purring before you know it.
      </p>

      <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-bodega-ink/60">
        🐾 With love, from NYC 🐾
      </p>
    </div>
  );
}

function SleepingCat({ size = 240 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 240 220"
      width={size}
      height={size}
      role="img"
      aria-label="A sleeping bodega cat"
    >
      <style>{`
        @keyframes bodegaBreathe {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes bodegaZzz {
          0% { opacity: 0; transform: translate(0, 6px) rotate(-6deg); }
          40% { opacity: 1; }
          100% { opacity: 0; transform: translate(8px, -20px) rotate(8deg); }
        }
        .bodega-cat-body { transform-origin: center; animation: bodegaBreathe 3.4s ease-in-out infinite; }
        .bodega-z { animation: bodegaZzz 3.4s ease-in-out infinite; transform-origin: center; }
        .bodega-z--2 { animation-delay: 1.1s; }
        .bodega-z--3 { animation-delay: 2.2s; }
      `}</style>

      {/* Zzz's floating above */}
      <g fill="#1d1b1a" fontFamily="ui-serif, Georgia, serif" fontWeight="700">
        <text x="160" y="40" fontSize="22" className="bodega-z">z</text>
        <text x="172" y="28" fontSize="28" className="bodega-z bodega-z--2">Z</text>
        <text x="190" y="18" fontSize="34" className="bodega-z bodega-z--3">Z</text>
      </g>

      {/* Cushion / mat */}
      <ellipse
        cx="120"
        cy="190"
        rx="100"
        ry="14"
        fill="#a8dadc"
        stroke="#1d1b1a"
        strokeWidth="3"
      />
      <ellipse cx="120" cy="187" rx="80" ry="6" fill="#fdf6e3" opacity="0.6" />

      {/* Body (curled up) */}
      <g className="bodega-cat-body">
        <path
          d="M40,170 Q35,120 80,110 Q130,100 175,120 Q210,135 200,170 Q195,185 120,185 Q55,185 40,170 Z"
          fill="#f4a261"
          stroke="#1d1b1a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Belly highlight */}
        <path
          d="M70,170 Q90,150 130,150 Q170,150 185,170 Z"
          fill="#fdf6e3"
          opacity="0.7"
        />

        {/* Tail curled around */}
        <path
          d="M195,160 Q230,150 220,180 Q210,200 180,180"
          fill="#f4a261"
          stroke="#1d1b1a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M195,160 Q230,150 220,180 Q210,200 180,180"
          fill="none"
          stroke="#e76f51"
          strokeWidth="1.5"
          opacity="0.5"
        />

        {/* Ears */}
        <polygon
          points="68,118 78,92 92,114"
          fill="#f4a261"
          stroke="#1d1b1a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polygon
          points="108,110 122,88 132,112"
          fill="#f4a261"
          stroke="#1d1b1a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polygon points="74,114 80,100 88,113" fill="#ffd6e0" />
        <polygon points="114,108 122,96 128,110" fill="#ffd6e0" />

        {/* Head */}
        <ellipse
          cx="100"
          cy="135"
          rx="42"
          ry="36"
          fill="#f4a261"
          stroke="#1d1b1a"
          strokeWidth="3"
        />

        {/* Cheeks */}
        <circle cx="72" cy="148" r="6" fill="#ffd6e0" opacity="0.9" />
        <circle cx="128" cy="148" r="6" fill="#ffd6e0" opacity="0.9" />

        {/* Closed sleeping eyes (gentle arcs) */}
        <path
          d="M80,138 Q86,134 92,138"
          stroke="#1d1b1a"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M108,138 Q114,134 120,138"
          stroke="#1d1b1a"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* Nose */}
        <path
          d="M96,150 Q100,155 104,150 Q102,154 100,155 Q98,154 96,150 Z"
          fill="#e76f51"
          stroke="#1d1b1a"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Tiny smile */}
        <path
          d="M100,155 Q100,160 94,160"
          stroke="#1d1b1a"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M100,155 Q100,160 106,160"
          stroke="#1d1b1a"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />

        {/* Whiskers */}
        <g
          stroke="#1d1b1a"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.8"
        >
          <line x1="60" y1="150" x2="76" y2="151" />
          <line x1="60" y1="156" x2="76" y2="155" />
          <line x1="140" y1="150" x2="124" y2="151" />
          <line x1="140" y1="156" x2="124" y2="155" />
        </g>

        {/* Tucked paws */}
        <ellipse
          cx="120"
          cy="175"
          rx="14"
          ry="8"
          fill="#f4a261"
          stroke="#1d1b1a"
          strokeWidth="2.5"
        />
        <ellipse
          cx="150"
          cy="175"
          rx="14"
          ry="8"
          fill="#f4a261"
          stroke="#1d1b1a"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}
