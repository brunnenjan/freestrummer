import type { Difficulty } from '../types'
import { DIFFICULTIES, DIFFICULTY_LABEL } from '../types'

export function DifficultyBadge({ level, compact }: { level: Difficulty; compact?: boolean }) {
  const n = DIFFICULTIES.indexOf(level) + 1
  return (
    <span className={`diff diff-${level}`} title={DIFFICULTY_LABEL[level]}>
      <span className="diff-bars" aria-hidden>
        {[1, 2, 3].map((i) => (
          <i key={i} className={i <= n ? 'on' : ''} />
        ))}
      </span>
      {!compact && <span className="diff-label">{DIFFICULTY_LABEL[level]}</span>}
    </span>
  )
}
