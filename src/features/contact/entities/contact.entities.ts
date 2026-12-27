import { SITE_LINKS } from "@/features/shared";

interface ContactLink {
  href: string;
  label: string;
}

export interface ContactEntry {
  title: string;
  links: ContactLink[];
}

export const CONTACTS: ContactEntry[] = [
  {
    title: "Email",
    links: [{ label: SITE_LINKS.email, href: SITE_LINKS.mailto }],
  },
  {
    title: "Facebook",
    links: [
      { label: "FC-SSC Page", href: SITE_LINKS.fcSscFacebook },
      { label: "CS3 Page", href: SITE_LINKS.cs3Facebook },
    ],
  },
  {
    title: "Website",
    links: [
      { label: "veris-dev.fc-ssc.online", href: SITE_LINKS.website },
      { label: "Encountered a Problem?", href: SITE_LINKS.helpdesk },
    ],
  },
  {
    title: "Phone",
    links: [
      { label: "PM — +63 969 223 1657", href: "tel:+639692231657" },
      { label: "President — +63 960 522 0241", href: "tel:+639605220241" },
    ],
  },
];
