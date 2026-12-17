/** Running-turn indicator: the aoqiHarness tile with a small CSS pulse. */
import { FishLogo } from '@deepseek-ai/dsh-client-ui-primitives/client'
import css from './ChatView.module.css'

/**
 * Render the decorative running mark.
 * @returns the leader tile, pulsing only when motion is allowed.
 */
export function RunningWhaleTail() {
  return (
    <span className={css.runningIcon} aria-hidden="true">
      <FishLogo size={14} className={css.runningLogo} />
    </span>
  )
}
