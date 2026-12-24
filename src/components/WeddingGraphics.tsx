import React from 'react';
import { GalleryItem } from '../types';

export type LightingMood = 'twilight' | 'dawn' | 'night';

const MOOD_PALETTES: Record<
  LightingMood,
  {
    skyTop: string;
    skyMid: string;
    skyHorizon: string;
    sunColor: string;
    sunOpacity: number;
    farRidge: string;
    midRidge: string;
    snowTint: string;
    lawnTop: string;
    lawnBottom: string;
    tentGlow: string;
    starOpacity: number;
    caption: string;
  }
> = {
  twilight: {
    skyTop: '#161729',
    skyMid: '#372034',
    skyHorizon: '#8a4a3c',
    sunColor: '#f5be70',
    sunOpacity: 0.55,
    farRidge: '#2d2438',
    midRidge: '#1e1928',
    snowTint: '#dfc4b4',
    lawnTop: '#1c261f',
    lawnBottom: '#0f1612',
    tentGlow: '#ffd082',
    starOpacity: 0.65,
    caption: 'Dhauladhar dusk · Warm amber marquee wash',
  },
  dawn: {
    skyTop: '#2c3d59',
    skyMid: '#8a7a88',
    skyHorizon: '#f0cfa8',
    sunColor: '#fff1d1',
    sunOpacity: 0.8,
    farRidge: '#6a6578',
    midRidge: '#3f424f',
    snowTint: '#fff5ea',
    lawnTop: '#334532',
    lawnBottom: '#1c261c',
    tentGlow: '#ffdfaa',
    starOpacity: 0.12,
    caption: 'Morning pheras · Soft ivory silk daylight',
  },
  night: {
    skyTop: '#0b0a14',
    skyMid: '#180d1d',
    skyHorizon: '#351422',
    sunColor: '#e9d9b7',
    sunOpacity: 0.3,
    farRidge: '#15101b',
    midRidge: '#0e0a12',
    snowTint: '#8e8294',
    lawnTop: '#121512',
    lawnBottom: '#080a09',
    tentGlow: '#ffbd5c',
    starOpacity: 0.95,
    caption: 'Gala reception · Crystal chandeliers & fairy canopy',
  },
};

export const LotusMedallion: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
    <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.7" />
    <path
      d="M32 10C37 18 37 24 32 32C27 24 27 18 32 10Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M32 54C27 46 27 40 32 32C37 40 37 46 32 54Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M10 32C18 27 24 27 32 32C24 37 18 37 10 32Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M54 32C46 37 40 37 32 32C40 27 46 27 54 32Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M16.5 16.5C24 19 28 23 32 32C23 28 19 24 16.5 16.5Z"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.85"
    />
    <path
      d="M47.5 16.5C45 24 41 28 32 32C36 23 40 19 47.5 16.5Z"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.85"
    />
    <path
      d="M16.5 47.5C19 40 23 36 32 32C28 41 24 45 16.5 47.5Z"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.85"
    />
    <path
      d="M47.5 47.5C40 45 36 41 32 32C41 36 45 40 47.5 47.5Z"
      stroke="currentColor"
      strokeWidth="1"
      strokeOpacity="0.85"
    />
    <circle cx="32" cy="32" r="3" fill="currentColor" />
  </svg>
);

export const GoldDivider: React.FC<{ className?: string; tone?: 'light' | 'dark' }> = ({
  className = '',
  tone = 'light',
}) => {
  const stroke = tone === 'dark' ? '#E9D9B7' : '#B88A3B';
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, transparent, ${stroke}80)` }} />
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M8 1L10.5 8L8 15L5.5 8L8 1Z" fill={stroke} opacity="0.85" />
        <path d="M1 8L8 6.2L15 8L8 9.8L1 8Z" fill={stroke} opacity="0.45" />
      </svg>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${stroke}80, transparent)` }} />
    </div>
  );
};

interface PavilionSceneProps {
  mood: LightingMood;
  parallaxY?: number;
}

export const DhauladharPavilionScene: React.FC<PavilionSceneProps> = ({ mood, parallaxY = 0 }) => {
  const p = MOOD_PALETTES[mood];
  const stars = [
    { cx: 74, cy: 48, r: 1.1, cls: 'animate-twinkle' },
    { cx: 148, cy: 82, r: 1.3, cls: 'animate-twinkle-delay' },
    { cx: 230, cy: 40, r: 0.9, cls: 'animate-twinkle-slow' },
    { cx: 315, cy: 64, r: 1.4, cls: 'animate-twinkle' },
    { cx: 402, cy: 36, r: 1.0, cls: 'animate-twinkle-delay' },
    { cx: 492, cy: 58, r: 1.2, cls: 'animate-twinkle-slow' },
    { cx: 576, cy: 42, r: 0.9, cls: 'animate-twinkle' },
    { cx: 650, cy: 74, r: 1.4, cls: 'animate-twinkle-delay' },
    { cx: 722, cy: 48, r: 1.1, cls: 'animate-twinkle-slow' },
    { cx: 118, cy: 118, r: 0.8, cls: 'animate-twinkle-slow' },
    { cx: 618, cy: 110, r: 0.9, cls: 'animate-twinkle' },
  ];

  // Fairy light points strung along outer catenary arcs
  const fairyDots = [
    [138, 250], [156, 259], [175, 266], [195, 270], [216, 272], [238, 270], [260, 266],
    [540, 266], [562, 270], [584, 272], [605, 270], [625, 266], [644, 259], [662, 250],
  ];

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      <svg
        viewBox="0 0 800 520"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        role="img"
        aria-label={`Architectural illustration of a royal Sanam Light Tent House wedding marquee beneath the Dhauladhar mountains in ${mood} lighting`}
      >
        <defs>
          <linearGradient id={`sky-${mood}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.skyTop} />
            <stop offset="56%" stopColor={p.skyMid} />
            <stop offset="100%" stopColor={p.skyHorizon} />
          </linearGradient>
          <radialGradient id={`sun-${mood}`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor={p.sunColor} stopOpacity={p.sunOpacity} />
            <stop offset="60%" stopColor={p.sunColor} stopOpacity={p.sunOpacity * 0.25} />
            <stop offset="100%" stopColor={p.sunColor} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`lawn-${mood}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.lawnTop} />
            <stop offset="100%" stopColor={p.lawnBottom} />
          </linearGradient>
          <radialGradient id={`tent-glow-${mood}`} cx="0.5" cy="0.62" r="0.52">
            <stop offset="0%" stopColor="#fff4d6" stopOpacity="0.95" />
            <stop offset="40%" stopColor={p.tentGlow} stopOpacity="0.65" />
            <stop offset="80%" stopColor="#b8762d" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#5c1022" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="maroon-drape" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#72172c" />
            <stop offset="55%" stopColor="#4f0d1e" />
            <stop offset="100%" stopColor="#2f0711" />
          </linearGradient>
          <linearGradient id="silk-roof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffaf0" />
            <stop offset="55%" stopColor="#f3e4c6" />
            <stop offset="100%" stopColor="#d9ba80" />
          </linearGradient>
          <linearGradient id="gold-trim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8d6522" />
            <stop offset="50%" stopColor="#f2dc9b" />
            <stop offset="100%" stopColor="#8d6522" />
          </linearGradient>
          <radialGradient id="ground-pool" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor={p.tentGlow} stopOpacity="0.48" />
            <stop offset="55%" stopColor="#b88a3b" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#b88a3b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sky Backdrop */}
        <rect x="0" y="0" width="800" height="520" fill={`url(#sky-${mood})`} />

        {/* Ambient Celestial Glow */}
        <circle
          cx="400"
          cy="220"
          r="210"
          fill={`url(#sun-${mood})`}
          style={{ transform: `translate3d(0, ${parallaxY * 0.12}px, 0)` }}
        />

        {/* Subtle Starlight */}
        <g opacity={p.starOpacity}>
          {stars.map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#fff4df" className={s.cls} />
          ))}
        </g>

        {/* Distant Dhauladhar Snow Peaks */}
        <g style={{ transform: `translate3d(0, ${parallaxY * 0.18}px, 0)` }}>
          <path
            d="M0 268 L58 182 L116 218 L188 128 L260 198 L332 118 L400 162 L468 112 L548 190 L622 126 L694 196 L748 152 L800 206 L800 385 L0 385 Z"
            fill={p.farRidge}
          />
          {/* Layered sunlit/moonlit snow ridge crests */}
          <path
            d="M188 128 L218 164 L200 174 L178 154 Z M58 182 L78 206 L64 214 L48 198 Z M332 118 L358 152 L338 158 L318 144 Z M468 112 L494 148 L476 156 L454 140 Z M622 126 L650 162 L630 170 L608 152 Z M748 152 L772 180 L756 188 L734 172 Z"
            fill={p.snowTint}
            opacity="0.42"
          />
          <path
            d="M188 128 L166 156 L178 154 Z M622 126 L596 156 L608 152 Z"
            fill="#ffffff"
            opacity="0.14"
          />
        </g>

        {/* Mid Pine Ridge */}
        <g style={{ transform: `translate3d(0, ${parallaxY * 0.08}px, 0)` }}>
          <path
            d="M0 302 Q92 254 195 292 T415 282 T635 296 T800 264 L800 390 L0 390 Z"
            fill={p.midRidge}
          />
          {/* Valley deodar pine silhouettes flanking the lawn */}
          {[32, 64, 96, 704, 738, 770].map((tx, ti) => {
            const h = ti % 2 === 0 ? 58 : 44;
            const by = 362;
            return (
              <g key={tx} fill={p.lawnBottom} opacity="0.9">
                <polygon points={`${tx},${by - h} ${tx - 16},${by - h * 0.35} ${tx + 16},${by - h * 0.35}`} />
                <polygon points={`${tx},${by - h * 0.72} ${tx - 20},${by - 4} ${tx + 20},${by - 4}`} />
              </g>
            );
          })}
        </g>

        {/* Valley Lawn */}
        <rect x="0" y="360" width="800" height="160" fill={`url(#lawn-${mood})`} />
        <ellipse cx="400" cy="402" rx="340" ry="62" fill="url(#ground-pool)" />

        {/* Subtle Stone Pathway leading to Marquee */}
        <path
          d="M362 395 L438 395 L498 520 L302 520 Z"
          fill="#2d1118"
          opacity="0.65"
        />
        <line x1="362" y1="395" x2="302" y2="520" stroke="#e9d9b7" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="438" y1="395" x2="498" y2="520" stroke="#e9d9b7" strokeOpacity="0.25" strokeWidth="1" />
        {/* Carpet center runner */}
        <path d="M380 395 L420 395 L446 520 L354 520 Z" fill="#5c1022" opacity="0.88" />
        <path
          d="M383 395 L417 395 L440 520 L360 520 Z"
          fill="none"
          stroke="#e9d9b7"
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeDasharray="4 4"
        />

        {/* Warm Interior Ambient Halo */}
        <ellipse cx="400" cy="322" rx="268" ry="118" fill={`url(#tent-glow-${mood})`} className="animate-glow" />

        {/* Outer Catenary Fairy Light Strings */}
        <g>
          <path
            d="M126 244 Q195 288 268 258"
            fill="none"
            stroke="#e9d9b7"
            strokeOpacity="0.5"
            strokeWidth="0.8"
          />
          <path
            d="M532 258 Q605 288 674 244"
            fill="none"
            stroke="#e9d9b7"
            strokeOpacity="0.5"
            strokeWidth="0.8"
          />
          {fairyDots.map(([x, y], idx) => (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={idx % 2 === 0 ? 2.1 : 1.5}
              fill="#ffe9ae"
              className={idx % 3 === 0 ? 'animate-twinkle' : idx % 3 === 1 ? 'animate-twinkle-delay' : 'animate-twinkle-slow'}
            />
          ))}
        </g>

        {/* Wooden Deck / Stage Platform */}
        <rect x="132" y="388" width="536" height="14" fill="#2a1612" />
        <line x1="132" y1="388" x2="668" y2="388" stroke="url(#gold-trim)" strokeWidth="1.5" />

        {/* Interior Backdrop Silk Archways */}
        <g opacity="0.92">
          <rect x="164" y="274" width="472" height="114" fill="#fff5df" opacity="0.2" />
          {[220, 310, 400, 490, 580].map((cx) => (
            <g key={cx}>
              <path
                d={`M${cx - 32} 388 L${cx - 32} 324 Q${cx} 290 ${cx + 32} 324 L${cx + 32} 388`}
                fill="none"
                stroke="#f5dfb0"
                strokeOpacity="0.65"
                strokeWidth="1.2"
              />
            </g>
          ))}
        </g>

        {/* Inner Draped Central Mandap / Stage Silhouette */}
        <g>
          <rect x="336" y="318" width="128" height="70" fill="#5c1022" opacity="0.55" />
          <path
            d="M342 388 L342 326 Q400 296 458 326 L458 388"
            fill="#ffdca0"
            fillOpacity="0.28"
            stroke="#e9d9b7"
            strokeWidth="1.4"
          />
          {/* Subtle seat silhouettes */}
          <rect x="382" y="362" width="14" height="18" rx="3" fill="#4f0d1e" />
          <rect x="404" y="362" width="14" height="18" rx="3" fill="#4f0d1e" />
          <rect x="372" y="378" width="56" height="6" fill="#b88a3b" opacity="0.85" />
        </g>

        {/* Hanging Crystal Chandeliers (Center Grand + Two Side) */}
        {[
          { cx: 400, cy: 252, s: 1.08 },
          { cx: 280, cy: 274, s: 0.72 },
          { cx: 520, cy: 274, s: 0.72 },
        ].map(({ cx, cy, s }, i) => (
          <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`}>
            <line x1="0" y1="-64" x2="0" y2="-10" stroke="#e9d9b7" strokeWidth="1" />
            <circle cx="0" cy="4" r="24" fill="#ffe6a3" opacity="0.28" className="animate-glow" />
            <path d="M-22 -2 Q0 14 22 -2" fill="none" stroke="#f5dfad" strokeWidth="1.5" />
            <path d="M-15 8 Q0 20 15 8" fill="none" stroke="#f5dfad" strokeWidth="1.2" />
            <circle cx="-18" cy="-4" r="2" fill="#fff8df" />
            <circle cx="-9" cy="1" r="2" fill="#fff8df" />
            <circle cx="0" cy="3" r="2.6" fill="#ffffff" />
            <circle cx="9" cy="1" r="2" fill="#fff8df" />
            <circle cx="18" cy="-4" r="2" fill="#fff8df" />
            <path d="M0 14 L-3 22 L3 22 Z" fill="#f5dfad" opacity="0.85" />
          </g>
        ))}

        {/* Vertical Fairy Light Curtains inside outer bays */}
        {[178, 192, 206, 594, 608, 622].map((lx, bi) => (
          <g key={lx} opacity="0.85">
            <line x1={lx} y1="268" x2={lx} y2="386" stroke="#f3cf85" strokeWidth="0.6" strokeOpacity="0.45" />
            {[286, 304, 322, 340, 358, 376].map((ly, di) => (
              <circle
                key={ly}
                cx={lx}
                cy={ly}
                r="1.35"
                fill="#fff0c4"
                className={(bi + di) % 2 === 0 ? 'animate-twinkle' : 'animate-twinkle-delay'}
              />
            ))}
          </g>
        ))}

        {/* Structural Tent Pillars */}
        {[152, 266, 534, 648].map((px) => (
          <g key={px}>
            <rect x={px - 4} y="256" width="8" height="132" fill="#3a0814" />
            <line x1={px - 4} y1="256" x2={px - 4} y2="388" stroke="#b88a3b" strokeWidth="0.7" />
            <line x1={px + 4} y1="256" x2={px + 4} y2="388" stroke="#b88a3b" strokeWidth="0.7" />
          </g>
        ))}

        {/* Main Pleated Ivory Silk Marquee Roof */}
        <path
          d="M118 258 L400 132 L682 258 L652 276 Q590 250 532 274 Q466 244 400 264 Q334 244 268 274 Q210 250 148 276 Z"
          fill="url(#silk-roof)"
        />
        {/* Subtle ceiling pleat lines converging at crown peak */}
        {[-220, -170, -120, -70, -25, 25, 70, 120, 170, 220].map((dx) => (
          <line
            key={dx}
            x1="400"
            y1="136"
            x2={400 + dx}
            y2="262"
            stroke="#c5a46a"
            strokeOpacity="0.34"
            strokeWidth="0.9"
          />
        ))}

        {/* Deep Maroon Velvet Scalloped Outer Swags */}
        <path
          d="M116 258 L400 128 L684 258 L674 268 Q604 298 532 256 Q466 292 400 248 Q334 292 268 256 Q196 298 126 268 Z"
          fill="url(#maroon-drape)"
        />
        {/* Gold Braided Trim Along Roofline & Scallops */}
        <path
          d="M116 258 L400 128 L684 258"
          fill="none"
          stroke="url(#gold-trim)"
          strokeWidth="2.4"
        />
        <path
          d="M126 268 Q196 298 268 256 Q334 292 400 248 Q466 292 532 256 Q604 298 674 268"
          fill="none"
          stroke="#e9d9b7"
          strokeOpacity="0.8"
          strokeWidth="1.3"
        />
        {/* Maroon Side Curtain Drapes */}
        <path d="M124 262 L152 264 Q166 322 146 388 L126 388 Q140 326 124 262 Z" fill="url(#maroon-drape)" />
        <path d="M676 262 L648 264 Q634 322 654 388 L674 388 Q660 326 676 262 Z" fill="url(#maroon-drape)" />

        {/* Gold Crown Finial at Tent Peak */}
        <g transform="translate(400 128)">
          <line x1="0" y1="0" x2="0" y2="-22" stroke="#e9d9b7" strokeWidth="2" />
          <circle cx="0" cy="-24" r="4.5" fill="#f2dc9b" />
          <path d="M-9 -6 L0 -14 L9 -6 Z" fill="#b88a3b" />
        </g>

        {/* Gold Tassels beneath scallops */}
        {[268, 400, 532].map((tx) => (
          <g key={tx}>
            <line x1={tx} y1={tx === 400 ? 248 : 256} x2={tx} y2={tx === 400 ? 268 : 276} stroke="#e9d9b7" strokeWidth="1.2" />
            <circle cx={tx} cy={tx === 400 ? 270 : 278} r="2.8" fill="#e9d9b7" />
          </g>
        ))}

        {/* Flanking Brass Entrance Urls / Lamps */}
        {[316, 484].map((ux) => (
          <g key={ux} transform={`translate(${ux} 404)`}>
            <rect x="-10" y="-12" width="20" height="12" fill="#4f0d1e" />
            <path d="M-11 -12 Q0 -26 11 -12 Z" fill="#c99c4d" />
            <circle cx="0" cy="-22" r="9" fill="#ffd885" opacity="0.45" className="animate-glow" />
            <circle cx="0" cy="-22" r="2.5" fill="#fff7dd" />
          </g>
        ))}
      </svg>

      {/* Subtle Corner Architectural Scrim Legend */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
      <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
        <p className="text-xs text-[#E9D9B7]/95 tracking-wide">{p.caption}</p>
        <span className="font-mono text-[11px] tabular-nums text-[#E9D9B7]/85 hidden sm:inline">
          Illustrative elevation
        </span>
      </div>
    </div>
  );
};

interface CeremonyMotifProps {
  category: GalleryItem['category'];
  palette: string[];
  className?: string;
}

export const CeremonyMotifCard: React.FC<CeremonyMotifProps> = ({
  category,
  palette,
  className = '',
}) => {
  const bg = category === 'Haldi & Mehndi' ? '#4a2e08' : category === 'Dining' ? '#2c1118' : '#260b14';
  const accent = palette[2] || '#E9D9B7';
  const primary = palette[0] || '#FAF7F2';
  const secondary = palette[1] || '#5C1022';

  return (
    <div
      className={`relative w-full h-full overflow-hidden flex items-center justify-center ${className}`}
      style={{
        background: `radial-gradient(ellipse 80% 70% at 50% 42%, ${secondary}cc 0%, ${bg} 100%)`,
      }}
      aria-hidden="true"
    >
      {/* Delicate outer corner framing lines */}
      <div className="absolute inset-3 border border-[#E9D9B7]/20 pointer-events-none" />

      <svg viewBox="0 0 320 220" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id={`glow-${category.replace(/\s+/g, '')}`} cx="0.5" cy="0.45" r="0.48">
            <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="320" height="220" fill={`url(#glow-${category.replace(/\s+/g, '')})`} />

        {category === 'Tent Canopy' && (
          <g stroke="#E9D9B7" strokeWidth="1.2">
            <path d="M36 124 L160 44 L284 124" strokeWidth="1.6" />
            <path d="M52 124 Q106 146 160 116 Q214 146 268 124" fill="#5c1022" fillOpacity="0.65" />
            <line x1="160" y1="44" x2="160" y2="28" />
            <circle cx="160" cy="24" r="3.5" fill="#E9D9B7" />
            {[96, 128, 160, 192, 224].map((x) => (
              <line key={x} x1="160" y1="46" x2={x} y2="120" strokeOpacity="0.35" strokeWidth="0.9" />
            ))}
            <line x1="60" y1="124" x2="60" y2="184" />
            <line x1="260" y1="124" x2="260" y2="184" />
            <line x1="42" y1="184" x2="278" y2="184" strokeOpacity="0.7" />
            <line x1="160" y1="68" x2="160" y2="112" strokeOpacity="0.7" />
            <path d="M142 114 Q160 128 178 114" />
            <circle cx="160" cy="116" r="2.6" fill={primary} />
            <circle cx="148" cy="112" r="1.8" fill={accent} />
            <circle cx="172" cy="112" r="1.8" fill={accent} />
          </g>
        )}

        {category === 'Mandap' && (
          <g stroke="#E9D9B7" strokeWidth="1.2">
            {/* Four pillar carved arch */}
            <rect x="74" y="176" width="172" height="10" fill={secondary} fillOpacity="0.8" />
            {[86, 118, 202, 234].map((x) => (
              <line key={x} x1={x} y1="66" x2={x} y2="176" strokeWidth="1.5" />
            ))}
            <path d="M74 66 Q160 28 246 66" strokeWidth="1.6" />
            <path d="M88 66 Q160 40 232 66" strokeOpacity="0.6" />
            {/* Cusped jharokha inner arch */}
            <path d="M118 116 Q138 96 160 84 Q182 96 202 116" strokeWidth="1.3" />
            {/* Hanging floral torans */}
            {[104, 132, 160, 188, 216].map((x, i) => (
              <g key={x}>
                <line x1={x} y1="66" x2={x} y2={88 + (i % 2) * 14} strokeOpacity="0.65" strokeDasharray="2 3" />
                <circle cx={x} cy={90 + (i % 2) * 14} r="2.4" fill={i % 2 === 0 ? primary : accent} stroke="none" />
              </g>
            ))}
            {/* Havan kund flame */}
            <rect x="148" y="160" width="24" height="16" strokeOpacity="0.85" />
            <path d="M160 140 Q168 152 160 158 Q152 152 160 140 Z" fill="#f7c86a" stroke="none" className="animate-glow" />
          </g>
        )}

        {category === 'Reception' && (
          <g stroke="#E9D9B7" strokeWidth="1.1">
            {/* Crisscrossing canopy of warm fairy lights */}
            {[46, 86, 126, 160, 194, 234, 274].map((x, i) => (
              <path
                key={x}
                d={`M${x} 46 Q160 ${96 + (i % 2) * 10} ${320 - x} 46`}
                strokeOpacity="0.35"
              />
            ))}
            <path d="M36 46 Q160 84 284 46" strokeWidth="1.3" />
            <path d="M46 72 Q160 112 274 72" strokeOpacity="0.65" />
            {/* Glowing bulbs */}
            {[74, 108, 136, 160, 184, 212, 246].map((x, i) => (
              <circle
                key={x}
                cx={x}
                cy={i === 3 ? 65 : 58 + Math.abs(3 - i) * 3}
                r={i % 2 === 0 ? 2.4 : 1.7}
                fill="#fff2cc"
                stroke="none"
                className={i % 2 === 0 ? 'animate-twinkle' : 'animate-twinkle-delay'}
              />
            ))}
            {/* Round banquet table silhouettes */}
            {[92, 160, 228].map((cx) => (
              <g key={cx}>
                <ellipse cx={cx} cy="166" rx="26" ry="8" fill={primary} fillOpacity="0.14" strokeOpacity="0.7" />
                <line x1={cx} y1="158" x2={cx} y2="148" strokeOpacity="0.6" />
                <circle cx={cx} cy="146" r="2.2" fill="#ffdf94" stroke="none" />
              </g>
            ))}
            <line x1="42" y1="184" x2="278" y2="184" strokeOpacity="0.45" />
          </g>
        )}

        {category === 'Haldi & Mehndi' && (
          <g stroke="#F7D046" strokeWidth="1.2">
            {/* Pergola beams */}
            <line x1="48" y1="44" x2="272" y2="44" strokeWidth="1.8" />
            <line x1="56" y1="54" x2="264" y2="54" strokeOpacity="0.55" />
            {/* Hanging marigold garland strings */}
            {[72, 98, 124, 150, 170, 196, 222, 248].map((x, i) => (
              <g key={x}>
                {[66, 80, 94, 108, 122].slice(0, i % 2 === 0 ? 5 : 4).map((y, di) => (
                  <circle
                    key={y}
                    cx={x}
                    cy={y}
                    r={di % 2 === 0 ? 4 : 3.2}
                    fill={di % 2 === 0 ? '#f7b928' : '#e07a16'}
                    stroke="none"
                  />
                ))}
              </g>
            ))}
            {/* Brass urli bowl with floating petals */}
            <path d="M116 158 Q160 192 204 158 Z" fill="#c7953e" fillOpacity="0.28" stroke="#f7d046" strokeWidth="1.4" />
            <ellipse cx="160" cy="158" rx="44" ry="8" fill="#f7d046" fillOpacity="0.18" />
            {[140, 154, 168, 180].map((px, pi) => (
              <circle key={px} cx={px} cy={158} r={pi % 2 === 0 ? 3 : 2.3} fill={pi % 2 === 0 ? '#ffda47' : '#a8292b'} stroke="none" />
            ))}
          </g>
        )}

        {category === 'Entrance' && (
          <g stroke="#E9D9B7" strokeWidth="1.2">
            {/* Symmetrical floral gate arch */}
            <path d="M74 184 L74 106 Q160 20 246 106 L246 184" strokeWidth="2" />
            <path d="M90 184 L90 112 Q160 44 230 112 L230 184" strokeOpacity="0.55" />
            {/* Hanging brass temple bells */}
            {[122, 141, 160, 179, 198].map((bx, i) => {
              const drop = i === 2 ? 98 : i === 1 || i === 3 ? 88 : 96;
              return (
                <g key={bx}>
                  <line x1={bx} y1={56 + Math.abs(2 - i) * 10} x2={bx} y2={drop} strokeOpacity="0.65" />
                  <path d={`M${bx - 5} ${drop + 8} Q${bx} ${drop - 2} ${bx + 5} ${drop + 8} Z`} fill="#e9d9b7" stroke="none" />
                </g>
              );
            })}
            {/* Perspective runner carpet */}
            <path d="M138 184 L152 134 L168 134 L182 184" fill="#8e1b33" fillOpacity="0.65" strokeOpacity="0.7" />
            <line x1="48" y1="184" x2="272" y2="184" strokeOpacity="0.55" />
          </g>
        )}

        {category === 'Dining' && (
          <g stroke="#E9D9B7" strokeWidth="1.1">
            {/* Overhead chandelier trio */}
            {[96, 160, 224].map((cx) => (
              <g key={cx}>
                <line x1={cx} y1="26" x2={cx} y2="62" strokeOpacity="0.55" />
                <path d={`M${cx - 14} 62 Q${cx} 74 ${cx + 14} 62`} strokeWidth="1.3" />
                <circle cx={cx} cy="66" r="2.2" fill="#ffe8ae" stroke="none" />
              </g>
            ))}
            {/* Long royal banquet table */}
            <rect x="46" y="138" width="228" height="36" fill={primary} fillOpacity="0.12" strokeWidth="1.3" />
            <line x1="46" y1="146" x2="274" y2="146" strokeOpacity="0.5" />
            {/* Tapered brass candlesticks */}
            {[84, 122, 160, 198, 236].map((cx, i) => (
              <g key={cx}>
                <line x1={cx} y1="138" x2={cx} y2={i % 2 === 0 ? 116 : 122} strokeWidth="1.3" />
                <path
                  d={`M${cx} ${i % 2 === 0 ? 104 : 110} Q${cx + 4} ${i % 2 === 0 ? 111 : 117} ${cx} ${i % 2 === 0 ? 115 : 121} Q${cx - 4} ${i % 2 === 0 ? 111 : 117} ${cx} ${i % 2 === 0 ? 104 : 110} Z`}
                  fill="#ffda75"
                  stroke="none"
                  className={i % 2 === 0 ? 'animate-twinkle' : 'animate-twinkle-delay'}
                />
              </g>
            ))}
          </g>
        )}
      </svg>

      <span className="sr-only">{category} architectural illustration</span>
    </div>
  );
};

export const InteractiveFloorPlanPreview: React.FC = () => (
  <svg
    viewBox="0 0 360 176"
    className="w-full h-auto block border border-[#E5DAC9] bg-[#FCF9F3]"
    aria-hidden="true"
  >
    {/* Subtle grid dots */}
    <defs>
      <pattern id="fp-grid" width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="0.9" fill="#d8cbb5" />
      </pattern>
    </defs>
    <rect x="0" y="0" width="360" height="176" fill="url(#fp-grid)" />

    {/* Head Stage */}
    <rect x="112" y="14" width="136" height="28" fill="#5C1022" />
    <text x="180" y="32" textAnchor="middle" fill="#E9D9B7" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="1.2">
      MANDAP STAGE
    </text>

    {/* Walkway aisle */}
    <rect x="166" y="42" width="28" height="122" fill="#F2ECE1" stroke="#E5DAC9" strokeDasharray="3 3" />

    {/* Round guest tables */}
    {[
      { cx: 66, cy: 78, lbl: 'T1' },
      { cx: 122, cy: 112, lbl: 'T2' },
      { cx: 66, cy: 142, lbl: 'T3' },
      { cx: 294, cy: 78, lbl: 'T4' },
      { cx: 238, cy: 112, lbl: 'T5' },
      { cx: 294, cy: 142, lbl: 'T6' },
    ].map(({ cx, cy, lbl }) => (
      <g key={lbl}>
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <circle
              key={deg}
              cx={cx + Math.cos(rad) * 20}
              cy={cy + Math.sin(rad) * 20}
              r="3"
              fill={deg % 120 === 0 ? '#B88A3B' : '#D9CBB5'}
            />
          );
        })}
        <circle cx={cx} cy={cy} r="14" fill="#FFFFFF" stroke="#5C1022" strokeWidth="1.2" />
        <text x={cx} y={cy + 3} textAnchor="middle" fill="#5C1022" fontSize="8" fontFamily="JetBrains Mono, monospace">
          {lbl}
        </text>
      </g>
    ))}
  </svg>
);
