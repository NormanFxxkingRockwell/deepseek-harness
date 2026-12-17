import type { IconProps } from './icons/props.ts'
import { FishLogo } from './FishLogo.tsx'

/** Display options for the aoqiHarness wordmark. */
export interface BrandWordmarkProps extends IconProps {
  /** Whether to include the leading app mark; defaults to true. */
  includeMark?: boolean | undefined
}

/**
 * Render the aoqiHarness brand lockup: the app mark optionally followed by
 * the product name as live text (no rasterized legacy wordmark geometry).
 * @param props.size - height in px (default 24; the mark is square and the
 *   name scales with it).
 * @param props.className - extra class for layout placement.
 * @param props.includeMark - whether to include the leading app mark.
 * @returns the decorative brand lockup.
 */
export function BrandWordmark({ size = 24, className, includeMark = true }: BrandWordmarkProps) {
  return (
    <span
      className={className}
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: Math.round(size * 0.25),
        height: size,
        lineHeight: 1,
        whiteSpace: 'nowrap',
      }}
    >
      {includeMark && <FishLogo size={size} />}
      <span
        style={{
          fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
          fontSize: Math.round(size * 0.82),
          fontWeight: 600,
          letterSpacing: '-0.02em',
        }}
      >
        aoqiHarness
      </span>
    </span>
  )
}
