export function HeroFallbackOrb() {
  return (
    <div
      data-testid="hero-fallback-orb"
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center select-none"
    >
      {/* Ambient Electric Blue & Deep Violet glow */}
      <div className="absolute h-56 w-56 rounded-full bg-gradient-to-tr from-[#3B82F6]/30 via-[#7C3AED]/25 to-[#60A5FA]/20 blur-3xl sm:h-72 sm:w-72" />

      {/* Static geometric SVG orb */}
      <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-white/10 bg-[#0E0E14]/80 shadow-[0_0_60px_rgba(59,130,246,0.18)] sm:h-64 sm:w-64">
        <svg
          viewBox="0 0 200 200"
          className="h-40 w-40 text-[#60A5FA]/80 sm:h-48 sm:w-48"
          fill="none"
        >
          <defs>
            <linearGradient id="orb-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <circle
            cx="100"
            cy="100"
            r="76"
            stroke="url(#orb-stroke)"
            strokeWidth="1"
            strokeOpacity="0.45"
            strokeDasharray="4 6"
          />
          <polygon
            points="100,28 162,64 162,136 100,172 38,136 38,64"
            stroke="url(#orb-stroke)"
            strokeWidth="1.5"
            fill="#14141E"
            fillOpacity="0.55"
          />
          <polygon
            points="100,52 142,76 142,124 100,148 58,124 58,76"
            stroke="#8B5CF6"
            strokeWidth="1"
            strokeOpacity="0.7"
            fill="#3B82F6"
            fillOpacity="0.12"
          />
          <circle cx="100" cy="100" r="14" fill="url(#orb-stroke)" fillOpacity="0.75" />
        </svg>
      </div>
    </div>
  );
}
