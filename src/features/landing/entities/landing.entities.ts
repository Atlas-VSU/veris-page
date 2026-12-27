import { buildStorageUrl } from "@/features/shared";

export interface Partner {
  name: string;
  src: string;
}

export type KeyBenefitIconName =
  | "user-check"
  | "shield-check"
  | "zap"
  | "sparkles";

export interface KeyBenefitItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
  iconName?: KeyBenefitIconName;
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

export interface CtaSectionProps {
  showCta?: boolean;
  ctaTitle?: string;
  ctaSubtitle?: string;
  ctaButtonText?: string;
  ctaHref?: string;
}

export const PARTNERS: Partner[] = [
  { name: "USSC", src: "/USSC-LOGO.png" },
  { name: "FC-SSC", src: "/FC-SSC-Logo.png" },
  { name: "CS3", src: "/CS3_LOGO.png" },
];

export const DEFAULT_BENEFITS: KeyBenefitItem[] = [
  {
    id: "benefit-1",
    title: "Sign up on your own",
    description:
      "Students register themselves, so officers can skip manual entry and keep enrollment lines moving.",
    badge: "For students",
    iconName: "user-check",
  },
  {
    id: "benefit-2",
    title: "Check what’s still due",
    description:
      "Students and officers can see outstanding fees, fines, and clearance requirements as they change.",
    badge: "Students and officers",
    iconName: "shield-check",
  },
  {
    id: "benefit-3",
    title: "Spend less time checking payments",
    description:
      "VERIS calculates fees and checks payments automatically, leaving officers more time to plan events.",
    badge: "For officers",
    iconName: "zap",
  },
  {
    id: "benefit-4",
    title: "Keep one system through graduation",
    description:
      "Students use the same platform across campus organizations from their first year through graduation.",
    badge: "Campus-wide",
    iconName: "sparkles",
  },
];

export const DEFAULT_TRUST_FEATURES: DevServiceFeatureItem[] = [
  {
    id: "trust-1",
    title: "Built by students",
    description:
      "The developers are students who know what registration and clearance look like on campus.",
  },
  {
    id: "trust-2",
    title: "Annual updates",
    description:
      "Each year, the team fixes issues, updates the platform, and expands capacity as usage grows.",
  },
  {
    id: "trust-3",
    title: "Direct support",
    description:
      "When something goes wrong, you can reach the developers who built the system for a quick response.",
  },
  {
    id: "trust-4",
    title: "Officer transitions",
    description:
      "New officers can keep using VERIS from one semester to the next.",
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    firstName: "Kleenie Elumene",
    lastName: "Yuzon",
    role: "USSC Treasurer",
    service: "USSC Connect",
    message: `USSC Connect has made our work as student leaders more organized and efficient. As clearance and record management has been a longstanding concern, the existence of USSC Connect felt like a weight had finally been taken off our shoulders.

      I appreciate having a system that reduces manual work. The integration of USSC Connect with SUREPay, which make online payments available and also releases customized digital receipts, has offered greater convenience for the students we aim to serve. I also appreciate how proactive and responsive the VERIS team has been to our feedback and actual needs on the ground throughout the entire development.

      It has been fulfilling to see the platform develop from an idea into something that can genuinely support student governance. I believe there's still so much potential for expansion of the system with the drive and passion the team has for their work. I look forward to seeing USSC Connect and the entire team behind it continue to grow and become an even more integral part of student services at VSU.`,
    avatarPicture: buildStorageUrl("testimonials/Kleenie-Elumene-Yuzon.jpg"),
    featured: true,
  },
  {
    firstName: "Kyle",
    lastName: "Ambid",
    role: "USSC President",
    service: "USSC Connect",
    message: `Thank you for bringing to life the dreams we once had for the council. You have helped us make the system more organized and systematic—from long queues to a smoother and more efficient process.
      I am truly grateful for the God-given talent you all have and for the way you have used it in service of the Viscan community. Thank you for the time, effort, and heart you have given to the council. Your contribution has made a difference, and I hope you know how much your service is appreciated.`,
    avatarPicture: buildStorageUrl("testimonials/Kyle-Ambid.jpeg"),
  },
  {
    firstName: "Crystel Jane",
    lastName: "Gadil",
    role: "USSC Committee Member",
    service: "USSC Connect",
    message: `In my experience, signing clearances and collecting payments was easy, the lines moved quickly, allowing us to assist many students daily. And accessing pending payments and clearing them in the system was seamless, as it required just a few clicks instead of manually updating multiple spreadsheet cells.
      And because fines were also logged automatically from faculty attendance checks at events, students rarely questioned the accuracy of how their fines came to be. Overall, it made the entire process much smoother, more reliable, and hassle-free for the council and also the students.`,
    avatarPicture: buildStorageUrl("testimonials/Crystel-Jane-Gadil.jpg"),
  },
  {
    firstName: "Reniel",
    lastName: "Emberso",
    role: "USSC Auditor",
    service: "USSC Connect",
    message: `USSC Connect reflects VSU’s commitment to innovation by making student services more accessible, efficient, and transparent. As a student-centered initiative, it simplifies processes—from recording attendance to managing transactions—while making it easier for both students and student officers to access, manage, and deliver services. More than a digital system, it brings innovation closer to every Viscan.`,
    avatarPicture: buildStorageUrl("testimonials/Reniel-Emberso.jpeg"),
  },
];
