export type BookingField = 'name' | 'business' | 'phone'
export type BookingRequest = Record<BookingField, string>
export type BookingErrors = Partial<Record<BookingField, string>>
export type Validation = { ok: true; request: BookingRequest } | { ok: false; errors: BookingErrors }

export function validateBooking(input: BookingRequest): Validation {
  const request: BookingRequest = { name: input.name.trim(), business: input.business.trim(), phone: input.phone.trim() }
  const errors: BookingErrors = {}

  if (!request.name) errors.name = 'Enter your name.'
  if (!request.business) errors.business = 'Enter the name of your business.'
  // Formats differ by country, so only count digits. E.164 allows up to 15.
  const digits = request.phone.replace(/\D/g, '').length
  if (!request.phone) errors.phone = 'Enter a phone number.'
  else if (digits < 7 || digits > 15) errors.phone = 'Enter a full phone number, including the area code.'

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, request }
}
