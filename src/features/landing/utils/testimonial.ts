import type { Testimonial } from "../types/types";

/**
 * Returns user initials from first and last name.
 */
export function getInitials(firstName?: string, lastName?: string): string {
  const first = firstName?.[0] || "";
  const last = lastName?.[0] || "";
  return `${first}${last}`.toUpperCase();
}

/**
 * Combines first and last name into a single string.
 */
export function getFullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`.trim();
}

/**
 * Extracts and partitions testimonials into featured, top-right, and list items.
 */
export function partitionTestimonials(items: Testimonial[] = []) {
  if (!items.length) {
    return { featured: undefined, firstRest: undefined, remainingRest: [] };
  }

  const featured = items.find((t) => t.featured) || items[0];
  const rest = items.filter((t) => t !== featured);
  const firstRest = rest[0];
  const remainingRest = rest.slice(1);

  return { featured, firstRest, remainingRest };
}
