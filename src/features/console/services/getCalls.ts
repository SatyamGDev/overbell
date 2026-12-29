import 'server-only'
import type { Call } from '../model/types'
import { SEED_CALLS } from './seed'

/** Loads the first list on the server. This is where the database query goes. */
export async function getCalls(): Promise<Call[]> {
  return SEED_CALLS
}
