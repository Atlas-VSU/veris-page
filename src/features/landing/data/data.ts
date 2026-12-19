import type { DevServiceFeatureItem, KeyBenefitItem } from "../types/types";
import type { Testimonial } from "../types/types";

// DATA FOR KEY BENEFITS SECTION
export const DEFAULT_BENEFITS: KeyBenefitItem[] = [
  {
    id: "benefit-1",
    title: "Sign up on your own",
    description: "Students register themselves, so officers can skip manual entry and keep enrollment lines moving.",
    badge: "For students",
    highlight: "Zero manual encoding queues",
    iconName: "user-check",
  },
  {
    id: "benefit-2",
    title: "Check what’s still due",
    description: "Students and officers can see outstanding fees, fines, and clearance requirements as they change.",
    badge: "Students and officers",
    highlight: "Instant status transparency",
    iconName: "shield-check",
  },
  {
    id: "benefit-3",
    title: "Spend less time checking payments",
    description: "VERIS calculates fees and checks payments automatically, leaving officers more time to plan events.",
    badge: "For officers",
    highlight: "Saves 10+ hours weekly",
    iconName: "zap",
  },
  {
    id: "benefit-4",
    title: "Keep one system through graduation",
    description: "Students use the same platform across campus organizations from their first year through graduation.",
    badge: "Campus-wide",
    highlight: "4-year process continuity",
    iconName: "sparkles",
  },
];

export const DEFAULT_TRUST_FEATURES: DevServiceFeatureItem[] = [
  {
    id: "trust-1",
    title: "Built by students",
    description: "The developers are students who know what registration and clearance look like on campus.",
    iconName: "code",
  },
  {
    id: "trust-2",
    title: "Annual updates",
    description: "Each year, the team fixes issues, updates the platform, and expands capacity as usage grows.",
    iconName: "refresh",
  },
  {
    id: "trust-3",
    title: "Direct support",
    description: "When something goes wrong, you can reach the developers who built the system for a quick response.",
    iconName: "headphones",
  },
  {
    id: "trust-4",
    title: "Continuity through Project Atlas",
    description: "Project Atlas keeps VERIS running across semesters, even as student officers change.",
    iconName: "building",
  },
];

// DATA FOR TESTIMONIALS SECTION
export const defaultTestimonials: Testimonial[] = [
  {
    firstName: "Kleenie Elumene",
    lastName: "Yuzon",
    role: "USSC Treasurer",
    service: "USSC Connect",
    message:
      `USSC Connect has made our work as student leaders more organized and efficient, particularly in managing payments, records, and other administrative processes. As clearance and record management has been a longstanding concern, the existence of USSC Connect felt like a weight had finally been taken off our shoulders.
	    As the Council Treasurer, I appreciate having a centralized system that reduces manual work while making services more accessible to students. The integration of USSC Connect with SUREPay, which make online payments available and also releases customized digital receipts, has offered greater convenience for the students we aim to serve. I also appreciate how proactive and responsive the VERIS team has been to our feedback and actual needs on the ground throughout the entire development. 
	    It has been fulfilling to see the platform develop from an idea into something that can genuinely support student governance. I believe there's still so much potential for expansion of the system. I look forward to seeing USSC Connect and the entire team behind it continue to grow and become an even more integral part of student services at VSU. `,
    avatarPicture: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/testimonials/Kleenie-Elumene-Yuzon.jpg`,
    blobShape: "blob-shape-1",
    accent: "primary",
    featured: true,
  },
  {
    firstName: "Kyle",
    lastName: "Ambid",
    role: "USSC President",
    service: "USSC Connect",
    message: `Thank you for bringing to life the dreams we once had for the council. You have helped us make the system more organized and systematic—from long queues to a smoother and more efficient process.
      I am truly grateful for the God-given talent you all have and for the way you have used it in service of the Viscan community. Thank you for the time, effort, and heart you have given to the council. Your contribution has made a difference, and I hope you know how much your service is appreciated.`,
    avatarPicture: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/testimonials/Kyle-Ambid.jpeg`,
    blobShape: "blob-shape-2",
    accent: "primary",
  },
  {
    firstName: "Crystel Jane",
    lastName: "Gadil",
    role: "USSC Committee Member",
    service: "USSC Connect",
    message:
      'In my experience, signing clearances and collecting payments was easy, the lines moved quickly, allowing us to assist many students daily. And accessing pending payments and clearing them in the system was seamless, as it required just a few clicks instead of manually updating multiple spreadsheet cells. And because fines were also logged automatically from faculty attendance checks at events, students rarely questioned the accuracy of how their fines came to be. Overall, it made the entire process much smoother, more reliable, and hassle-free for the council and also the students.',
    avatarPicture: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/testimonials/Crystel-Jane-Gadil.jpg`,
    blobShape: "blob-shape-3",
    accent: "secondary",
  },
  {
    firstName: "Reniel",
    lastName: "Emberso",
    role: "USSC Auditor",
    service: "USSC Connect",
    message: `USSC Connect reflects VSU’s commitment to innovation by making student services more accessible, efficient, and transparent. As a student-centered initiative, it simplifies processes—from recording attendance to managing transactions—while making it easier for both students and student officers to access, manage, and deliver services. More than a digital system, it brings innovation closer to every Viscan.`,
    avatarPicture: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/testimonials/Reniel-Emberso.jpeg`,
    blobShape: "blob-shape-1",
    accent: "secondary",
  }

];

export const BlobRadius: Record<Testimonial["blobShape"], string> = {
  "blob-shape-1": "60% 40% 30% 70% / 60% 30% 70% 40%",
  "blob-shape-2": "50% 50% 30% 70% / 50% 60% 40% 50%",
  "blob-shape-3": "40% 60% 70% 30% / 40% 50% 50% 60%",
};
