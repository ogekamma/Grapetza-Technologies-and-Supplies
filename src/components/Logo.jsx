import { useId } from 'react'

/**
 * GRAPETZA logo.
 * Mark: a hexagon (infrastructure / hardware) holding a "G" ring whose
 * opening is capped by a cluster of three grape-berry nodes (supply chain
 * network + the "grape" in the name).
 *
 * variant: "full" (mark + wordmark + tagline) | "mark" (icon only)
 * theme:   "dark" (for dark backgrounds) | "light" (for light backgrounds)
 */
export function LogoMark({ size = 40, className = '' }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="GRAPETZA mark"
      role="img"
    >
      <defs>
        <linearGradient id={`hex-${uid}`} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9a5de3" />
          <stop offset="1" stopColor="#3f1670" />
        </linearGradient>
        <linearGradient id={`g-${uid}`} x1="18" y1="16" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d7bff6" />
        </linearGradient>
      </defs>

      {/* Hexagon body */}
      <path
        d="M32 3 56.2 17v30L32 61 7.8 47V17L32 3Z"
        fill={`url(#hex-${uid})`}
      />
      <path
        d="M32 3 56.2 17v30L32 61 7.8 47V17L32 3Z"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1"
      />

      {/* G ring */}
      <path
        d="M44 24.5A15 15 0 1 0 46.5 34H33.5"
        stroke={`url(#g-${uid})`}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Berry nodes (grape cluster / network nodes) */}
      <circle cx="46" cy="20" r="4.2" fill="#a3e635" />
      <circle cx="52.5" cy="27.5" r="2.8" fill="#a3e635" opacity="0.85" />
      <circle cx="40.5" cy="14.5" r="2.4" fill="#a3e635" opacity="0.7" />
      <path d="M46 20 40.5 14.5M46 20l6.5 7.5" stroke="#a3e635" strokeWidth="1.2" opacity="0.6" />
    </svg>
  )
}

export default function Logo({ variant = 'full', theme = 'dark', size = 40, className = '' }) {
  const wordColor = theme === 'dark' ? 'text-white' : 'text-grape-900'
  const tagColor = theme === 'dark' ? 'text-grape-200' : 'text-grape-600'

  if (variant === 'mark') return <LogoMark size={size} className={className} />

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoMark size={size} />
      <div className="leading-none">
        <div className={`font-display font-extrabold tracking-[0.18em] ${wordColor}`} style={{ fontSize: size * 0.55 }}>
          GRAPETZA
        </div>
        <div
          className={`font-display font-medium uppercase tracking-[0.22em] mt-1 ${tagColor}`}
          style={{ fontSize: Math.max(size * 0.22, 8) }}
        >
          Technologies &amp; Supplies
        </div>
      </div>
    </div>
  )
}
