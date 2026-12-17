import { useId } from 'react'
import type { IconProps } from './icons/props.ts'

/**
 * Native viewBox of the aoqiHarness app mark.
 * The historic `FISH_LOGO_*` export names stay aliases so existing slot
 * consumers and the mono-glyph helper keep compiling.
 */
export const FISH_LOGO_VIEWBOX = { width: 24, height: 24 }

/** Simplified mono glyph of the aoqiHarness mark (filled silhouette). */
export const FISH_LOGO_PATH = 'M12 4.7 18.4 19h-2.55l-1.3-3.15h-5.1L8.15 19H5.6L12 4.7Zm0 4.6-1.8 4.55h3.6L12 9.3Z'

/**
 * Render the aoqiHarness app mark: a cyan-to-violet rounded tile holding the
 * white A monogram and its amber dot. Colors are self-contained (not
 * `currentColor`) so the mark reads the same in light and dark themes.
 * @param props.size - tile edge in px (default 24; square viewBox).
 * @param props.className - extra class for layout placement.
 * @returns the square logo svg (aria-hidden decorative brand art).
 */
export function FishLogo({ size = 24, className }: IconProps) {
  const gradientId = `aqh-logo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <svg
      width={size}
      height={size}
      className={className}
      viewBox={`0 0 ${FISH_LOGO_VIEWBOX.width} ${FISH_LOGO_VIEWBOX.height}`}
      fill="none"
      aria-hidden="true"
      data-aqh-logo=""
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#22D3EE" />
          <stop offset="0.62" stopColor="#2563EB" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <rect x="1.674" y="1.674" width="20.652" height="20.652" rx="5.022" fill={`url(#${gradientId})`} />
      <path
        d="M6.826 17.87 12 6.109l5.152 11.761"
        stroke="#FFFFFF"
        strokeWidth="2.348"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.239 15h5.5" stroke="#FFFFFF" strokeWidth="1.848" strokeLinecap="round" />
      <circle cx="18.109" cy="7.196" r="1.783" fill="#FBBF24" />
    </svg>
  )
}
