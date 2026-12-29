import type { BookingRequest } from './validateBooking'

export type BookingService = { requestDemo: (request: BookingRequest) => Promise<void> }

/** Sends nothing. It takes a moment, and fails when the browser is offline, as a real endpoint would. */
export const mockBookingService: BookingService = {
  async requestDemo() {
    await new Promise((done) => setTimeout(done, 600))
    if (!navigator.onLine) throw new Error('offline')
  },
}
