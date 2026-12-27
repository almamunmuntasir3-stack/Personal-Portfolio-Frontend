export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company?: string;
}

/**
 * Authentic testimonials only — add real client quotes here and the
 * Testimonials section will render them automatically.
 * Intentionally empty until real testimonials are provided.
 */
export const testimonials: Testimonial[] = [];
