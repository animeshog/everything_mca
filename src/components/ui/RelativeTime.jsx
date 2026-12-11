import { relativeTime } from '../../lib/utils'

export function RelativeTime({ iso }) {
  return <span title={iso}>{relativeTime(iso)}</span>
}
