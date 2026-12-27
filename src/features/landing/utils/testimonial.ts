import type { Testimonial } from "../entities/landing.entities";

export function getInitials(firstName?: string, lastName?: string): string {
  return `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase();
}

export function getFullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`.trim();
}

export function orderTestimonials(items: Testimonial[] = []): Testimonial[] {
  const featured = items.find((item) => item.featured);
  return featured ? [featured, ...items.filter((item) => item !== featured)] : items;
}
