import type { Call, CallChange } from './types'

export function applyChange(call: Call, change: CallChange): Call {
  switch (change.kind) {
    case 'assign':
      return { ...call, assignee: change.to }
    case 'set-follow-up':
      return { ...call, followUp: change.to }
    case 'add-note':
      return { ...call, notes: [...call.notes, change.note] }
  }
}

/** The change that undoes this one, or null if there isn't one. */
export function invertChange(before: Call, change: CallChange): CallChange | null {
  switch (change.kind) {
    case 'assign':
      return { kind: 'assign', to: before.assignee }
    case 'set-follow-up':
      return { kind: 'set-follow-up', to: before.followUp }
    case 'add-note':
      return null
  }
}
