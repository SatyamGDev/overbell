import type { DeskId } from '../../route-demo/routing'

export type { DeskId }
export type BranchId = 'riverside' | 'airport-road' | 'west-park' | 'truck-center'
export type TeammateId = 'dana' | 'marcus' | 'priya' | 'tom' | 'elena' | 'jo'

/** What happened when the call came in. Fixed once the call ends. */
export type Outcome =
  | { kind: 'answered'; by: string; waitSeconds: number }
  | { kind: 'backup'; by: string; firstTried: string; waitSeconds: number }
  | { kind: 'texted'; reason: 'busy' | 'closed'; linkOpened: boolean }
  | { kind: 'abandoned'; waitSeconds: number }

export type FollowUp = 'not-needed' | 'open' | 'done'

export type Note = { id: string; author: TeammateId; at: number; text: string }

export type Call = {
  id: string
  /** Minutes after midnight, branch time. */
  at: number
  /** Null when the number isn't in the customer list. */
  callerName: string | null
  phone: string
  branch: BranchId
  desk: DeskId
  said: string
  outcome: Outcome
  followUp: FollowUp
  assignee: TeammateId | null
  notes: Note[]
}

/** Everything a person can do to a call. */
export type CallChange =
  | { kind: 'assign'; to: TeammateId | null }
  | { kind: 'set-follow-up'; to: FollowUp }
  | { kind: 'add-note'; note: Note }
