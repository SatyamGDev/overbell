import type { Outcome } from '../model/types'
import { Icon, type IconName } from './Icon'

const LOOK: Record<Outcome['kind'], { label: string; icon: IconName; color: string }> = {
  answered: { label: 'Answered', icon: 'phone', color: 'text-good' },
  backup: { label: 'Backup answered', icon: 'person', color: 'text-good' },
  texted: { label: 'Texted a link', icon: 'text', color: 'text-warn' },
  abandoned: { label: 'Hung up', icon: 'hangup', color: 'text-bad' },
}

export function OutcomeLabel({ outcome }: { outcome: Outcome }) {
  const { label, icon, color } = LOOK[outcome.kind]
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <Icon name={icon} className={color} />
      {label}
    </span>
  )
}

export function describeOutcome(outcome: Outcome): string {
  switch (outcome.kind) {
    case 'answered':
      return `${outcome.by} picked up after ${outcome.waitSeconds} seconds.`
    case 'backup':
      return `${outcome.firstTried} was busy, so ${outcome.by} picked up after ${outcome.waitSeconds} seconds.`
    case 'texted': {
      const why = outcome.reason === 'busy' ? 'Everyone was on a call' : 'The branch was closed'
      return `${why}, so the caller got a text with a link. ${outcome.linkOpened ? 'They opened it.' : 'They haven’t opened it.'}`
    }
    case 'abandoned':
      return `The caller hung up after ${outcome.waitSeconds} seconds on hold.`
  }
}
