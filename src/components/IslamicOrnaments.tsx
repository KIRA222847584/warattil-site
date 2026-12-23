import React from 'react';

/**
 * Eight-pointed Rub el Hizb geometric emblem.
 */
export const RubElHizbMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="7.5" y="7.5" width="21" height="21" stroke="currentColor" strokeWidth="1.25" />
    <rect
      x="7.5"
      y="7.5"
      width="21"
      height="21"
      transform="rotate(45 18 18)"
      stroke="currentColor"
      strokeWidth="1.25"
    />
    <circle cx="18" cy="18" r="3.2" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

/**
 * Calligraphic divider rule with centered 8-pointed star.
 */
export const IslamicDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent via-[#B8892D]/45 to-[#B8892D]/80 dark:via-[#D4AF63]/45 dark:to-[#D4AF63]/80" />
    <RubElHizbMark className="h-4 w-4 shrink-0 text-[#B8892D] dark:text-[#D4AF63]" />
    <span className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent via-[#B8892D]/45 to-[#B8892D]/80 dark:via-[#D4AF63]/45 dark:to-[#D4AF63]/80" />
  </div>
);

/**
 * Corner illuminated arch flourish.
 */
export const CornerOrnament: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M2 46V12C2 6.477 6.477 2 12 2H46"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeOpacity="0.55"
    />
    <path
      d="M8 34V14C8 10.686 10.686 8 14 8H34"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeOpacity="0.35"
    />
    <circle cx="12" cy="12" r="1.6" fill="currentColor" fillOpacity="0.65" />
  </svg>
);

/**
 * Intricate slowly rotating & stroke-drawing 12-point Islamic geometric rosette (Shamseh).
 */
export const SacredGeometricRosette: React.FC<{ className?: string }> = ({
  className = 'w-[520px] h-[520px]',
}) => (
  <svg
    viewBox="0 0 400 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer slow-rotating ring */}
    <g className="origin-center animate-spin-very-slow">
      <circle
        cx="200"
        cy="200"
        r="186"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeDasharray="4 6"
        strokeOpacity="0.35"
      />
      <circle
        cx="200"
        cy="200"
        r="172"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.3"
        className="animate-draw-svg"
      />
      {[0, 30, 60, 90, 120, 150].map((angle) => (
        <rect
          key={angle}
          x="84"
          y="84"
          width="232"
          height="232"
          rx="4"
          transform={`rotate(${angle} 200 200)`}
          stroke="currentColor"
          strokeWidth="0.75"
          strokeOpacity="0.24"
          className="animate-draw-svg"
        />
      ))}
    </g>

    {/* Counter-rotating inner star filigree */}
    <g className="origin-center animate-spin-reverse-slow">
      {[0, 45].map((angle) => (
        <rect
          key={angle}
          x="122"
          y="122"
          width="156"
          height="156"
          transform={`rotate(${angle} 200 200)`}
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.38"
          className="animate-draw-svg"
        />
      ))}
      <circle cx="200" cy="200" r="74" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.3" />
      <circle cx="200" cy="200" r="40" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.4" />
      <circle cx="200" cy="200" r="8" fill="currentColor" fillOpacity="0.35" />
    </g>
  </svg>
);

/**
 * Ambient floating golden light particles & tiny four-point stars.
 */
const PARTICLES = [
  { left: '8%', top: '76%', size: 5, dur: '9.5s', delay: '0s', star: true },
  { left: '16%', top: '34%', size: 4, dur: '11s', delay: '1.8s', star: false },
  { left: '26%', top: '82%', size: 6, dur: '10.2s', delay: '0.7s', star: true },
  { left: '38%', top: '68%', size: 3.5, dur: '8.8s', delay: '3.1s', star: false },
  { left: '52%', top: '86%', size: 5.5, dur: '12s', delay: '1.2s', star: true },
  { left: '64%', top: '42%', size: 4, dur: '9.8s', delay: '2.4s', star: false },
  { left: '74%', top: '78%', size: 6.5, dur: '11.4s', delay: '0.5s', star: true },
  { left: '84%', top: '58%', size: 3.5, dur: '8.6s', delay: '2.9s', star: false },
  { left: '92%', top: '80%', size: 5, dur: '10.5s', delay: '1.5s', star: true },
  { left: '44%', top: '26%', size: 4.5, dur: '12.5s', delay: '4.0s', star: true },
];

export const FloatingParticles: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    aria-hidden="true"
  >
    {PARTICLES.map((p, idx) => (
      <span
        key={idx}
        style={
          {
            left: p.left,
            top: p.top,
            '--dur': p.dur,
            '--delay': p.delay,
          } as React.CSSProperties
        }
        className="animate-particle absolute text-[#B8892D]/55 dark:text-[#EBD08E]/65"
      >
        {p.star ? (
          <svg
            width={p.size * 2.2}
            height={p.size * 2.2}
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <path d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4L8 0Z" />
          </svg>
        ) : (
          <span
            style={{ width: p.size, height: p.size }}
            className="block rounded-full bg-current shadow-[0_0_10px_currentColor]"
          />
        )}
      </span>
    ))}
  </div>
);

/**
 * Ornamental Surah Header Cartouche for the pure-HTML/CSS Mushaf phone screen.
 */
export const SurahHeaderCartouche: React.FC<{
  surahName: string;
  surahMeta: string;
}> = ({ surahName, surahMeta }) => (
  <div className="relative overflow-hidden rounded-xl border border-[#B8892D]/45 bg-gradient-to-r from-[#0A4D3E]/12 via-[#D4AF63]/18 to-[#0A4D3E]/12 px-3 py-2 text-center dark:border-[#D4AF63]/45 dark:from-[#0C352C]/90 dark:via-[#17463B]/95 dark:to-[#0C352C]/90">
    {/* Left & right miniature medallions */}
    <RubElHizbMark className="pointer-events-none absolute start-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B8892D] dark:text-[#D4AF63]" />
    <RubElHizbMark className="pointer-events-none absolute end-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B8892D] dark:text-[#D4AF63]" />
    <p
      dir="rtl"
      lang="ar"
      className="font-display-ar text-lg font-bold leading-tight text-[#0B3D32] dark:text-[#F5E1B0]"
    >
      {surahName}
    </p>
    <p className="text-[10px] font-medium text-[#4A655D] dark:text-[#B9CCC4]">{surahMeta}</p>
  </div>
);
