import { HELPDESK_URL } from "@/features/shared";
import type { ContactEntry } from "../types";

export const CONTACTS: ContactEntry[] = [
  {
    title: "Email",
    links: [
      { label: "veris-dev@vsu.edu.ph", href: "mailto:veris-dev@vsu.edu.ph" },
    ],
  },
  {
    title: "Facebook",
    links: [
      {
        label: "FC-SSC Page",
        href: "https://www.facebook.com/profile.php?id=61580632527281",
      },
      { label: "CS3 Page", href: "https://www.facebook.com/VSUCSCube" },
    ],
  },
  {
    title: "Website",
    links: [
      {
        label: "veris-dev.fc-ssc.online",
        href: "https://veris-dev.fc-ssc.online/",
      },
      {
        label: "Encountered a Problem?",
        href: HELPDESK_URL,
      },
    ],
  },
  {
    title: "Phone",
    links: [
      // TODO: replace with the actual PM and President contact numbers
      { label: "PM — +63 969 223 1657", href: "tel:+639692231657" },
      { label: "President — +63 960 522 0241", href: "tel:+639605220241" },
    ],
  },
];
