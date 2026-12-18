/**
 * Authoritative data shapes for the Game Arena venue, preserved from the original
 * TypeScript module as JSDoc typedefs so JavaScript modules can reference them
 * for editor hints via `import('./types.js').GamingStation`.
 */

/** @typedef {{ id: string, code: string, name: string, description?: string, type: 'PC' | 'CONSOLE' | 'VR' | 'SIM_RACING', status: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE' | 'OUT_OF_SERVICE', onlineBookable: boolean, minBookingMinutes: number, maxBookingMinutes: number, hourlyRateMinor: number | null, createdAt?: string, updatedAt?: string }} GamingStation */

/** @typedef {{ id: string, reference: string, stationId: string, startAt: string, endAt: string, status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'NO_SHOW', paymentStatus: 'UNPAID' | 'PAID' | 'PARTIALLY_REFUNDED' | 'REFUNDED', amountMinor: number | null, currency: string, customerId?: string, cancelledAt?: string | null, cancellationReason?: string | null, createdAt?: string, updatedAt?: string }} Booking */

/** @typedef {{ id: string, name: string, price: string, duration: string, features: string[], isPopular?: boolean, badge?: string }} PricingPlan */

/** @typedef {{ id: string, title: string, category: 'gaming' | 'cafe' | 'events' | 'tournaments', image: string, caption: string }} GalleryItem */

/** @typedef {{ id: string, name: string, handle: string, avatar: string, rating: number, comment: string, favoriteGame: string, rank: string }} Testimonial */

/** @typedef {{ id: string, question: string, answer: string, category?: string }} FAQItem */

/** @typedef {{ id: string, title: string, description: string, iconName: string, highlight: string }} ServiceItem */

export {};
