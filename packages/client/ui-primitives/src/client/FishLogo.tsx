import { useId } from 'react'
import type { IconProps } from './icons/props.ts'

/**
 * Native viewBox of the aoqiHarness app mark.
 * The historic `FISH_LOGO_*` export names stay aliases so existing slot
 * consumers and custom glyph helpers keep compiling.
 */
export const FISH_LOGO_VIEWBOX = { width: 24, height: 24 }

/**
 * Single-stroke contour of the mascot's jaw, kept for consumers that compose
 * their own monochrome treatment around the mark's face line.
 */
export const FISH_LOGO_PATH = 'M4 9.2C2.9 11.2 2.9 13.6 3.8 15.7C5.1 18.6 7.7 21.1 11 21.9C14.6 22.8 18 21.7 19.9 19.2C21.2 17.4 21.7 15.2 21.3 12.9'

/** Cutouts shared by the mascot's reflective lenses and toothy grin. */
const FISH_LOGO_CUTOUTS = (
  <>
    <path d="M5.1 12.8 7.4 10.4" fill="none" stroke="#000" strokeWidth="0.9" strokeLinecap="round" />
    <path d="M7.3 13 9.4 10.4" fill="none" stroke="#000" strokeWidth="0.9" strokeLinecap="round" />
    <path d="M15.2 12.8 17.3 10.4" fill="none" stroke="#000" strokeWidth="0.9" strokeLinecap="round" />
    <path d="M17.4 13 19.5 10.4" fill="none" stroke="#000" strokeWidth="0.9" strokeLinecap="round" />
    <path d="M7.1 16.9C9.6 17.4 13.5 17.6 17.3 16.7C16.5 18.1 14.6 18.7 12.3 18.7C10.1 18.7 8.2 18 7.1 16.9Z" fill="#000" />
  </>
)

/**
 * Render the aoqiHarness app mark: the retro mascot head with swept hair,
 * reflective sunglasses, and a wide grin. The ink is `currentColor`, so the
 * mark rides the label ink in every theme; only the mask's luminance strokes
 * are fixed white and black.
 * @param props.size - mark edge in px (default 24; square viewBox).
 * @param props.className - extra class for layout placement.
 * @returns the square logo svg (aria-hidden decorative brand art).
 */
export function FishLogo({ size = 24, className }: IconProps) {
  const maskId = `aqh-logo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" />
          {FISH_LOGO_CUTOUTS}
        </mask>
      </defs>
      {/* The top of the head is deliberately open: hair and glasses replace it. */}
      <path
        d={FISH_LOGO_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.6 7.6C2.3 6.8 1.3 5.2 2.1 3.8C2.8 2.6 4.3 2.4 5.4 2.9C5.8 1.5 7.4 0.8 8.8 1.6C10.1 0.7 12.4 1.1 13.1 2.5C15.2 1.8 17.9 2.7 18.8 4.5C20.6 4.5 22 5.9 21.8 7.9C21.7 8.3 21.6 8.5 21.4 8.8C18.8 7.9 16 7.5 13 7.8C10.2 7.4 7.6 7.5 5.4 8.3C4.7 8.5 4.1 8.2 3.6 7.6Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Solid lenses and grin; the mask turns the highlights and teeth into
          transparent cutouts, so the surface behind the mark shows through. */}
      <g fill="currentColor" mask={`url(#${maskId})`}>
        <path d="M3.8 10C5.6 10 8.3 9.8 10.8 9.7L10.9 11.8C10.7 12.9 9.6 13.5 8 13.6C6.2 13.7 4.7 13.1 4.1 12Z" />
        <path d="M13.8 9.7C16.3 9.8 19 10 20.8 10V12C20.2 13.1 18.7 13.7 16.9 13.6C15.3 13.5 14.2 12.9 14 11.8Z" />
        <rect x="10.7" y="9.75" width="3.2" height="1.7" rx="0.8" />
        <path d="M6 16C8.2 15.7 10.5 15.7 12.4 16C14.5 16.3 16.6 16.1 18.3 15.6C18.7 15.5 19 15.7 18.8 16.2C18 18.7 15.6 19.9 12.3 19.9C9.1 19.9 6.8 18.6 5.9 16.4C5.8 16.2 5.8 16 6 16Z" />
      </g>
    </svg>
  )
}
