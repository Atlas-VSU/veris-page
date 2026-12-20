// KEY BENEFIT SECTION TYPES

export interface KeyBenefitItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
  iconName?: 'user-check' | 'shield-check' | 'zap' | 'sparkles';
}

export interface DevServiceFeatureItem {
  id: string;
  title: string;
  description: string;
}

export interface KeyBenefitsProps {
  sectionTitle?: string;
  sectionSubtitle?: string;
  benefits?: KeyBenefitItem[];
  trustTitle?: string;
  trustSubtitle?: string;
  trustFeatures?: DevServiceFeatureItem[];
  className?: string;
}

// TESTIMONIAL SECTION TYPES

export type Testimonial = {
  id?: string;
  firstName: string;
  lastName: string;
  role: string;
  service: string;
  message: string;
  avatarPicture?: string;
  featured?: boolean;
};

export interface TestimonialsProps {
  pillText?: string;
  title?: string;
  subtitle?: string;
  items?: Testimonial[];
  ctaTitle?: string;
  ctaSubtitle?: string;
  ctaButtonText?: string;
  ctaHref?: string;
  showCta?: boolean;
  className?: string;
}

// CTA SECTION TYPES

export interface CtaSectionProps {
  showCta?: boolean;
  ctaTitle?: string;
  ctaSubtitle?: string;
  ctaButtonText?: string;
  ctaHref?: string;
  ctaMicrocopy?: string;
}
