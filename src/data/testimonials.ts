export interface Testimonial {
  quote: string
  name: string
  /** For example "Homeowner, kitchen cabinets" or "Architect, office reception". */
  context: string
}

/**
 * GENUINE REVIEWS ONLY, used with the customer's permission.
 * The homepage section appears by itself once there is at least one entry.
 */
export const testimonials: Testimonial[] = []
