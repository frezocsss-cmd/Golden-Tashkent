/**
 * Reservation API service.
 *
 * Currently stores bookings in localStorage only.
 * To connect a real backend later, replace the body of `submitReservation`
 * with a fetch() call — the interface stays the same:
 *
 *   submitReservation(payload) => Promise<{ ok: true, id }> | throw
 */

const STORAGE_KEY = 'golden-tashkent-reservations'

function readAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

export function submitReservation(payload) {
  return new Promise((resolve) => {
    const reservation = {
      id: `GT-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...payload,
    }

    const stored = readAll()
    stored.push(reservation)

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stored))
    } catch {
      /* storage may be unavailable — still resolve for demo purposes */
    }

    // Simulate network latency so the UI flow mirrors a real API call.
    setTimeout(() => resolve({ ok: true, id: reservation.id }), 700)
  })
}

export function listReservations() {
  return readAll()
}