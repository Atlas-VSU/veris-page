export const HELPDESK_URL = "https://veris-helpdesk.fc-ssc.online/";
export const HELPDESK_URL_SUBMIT_TICKET = `${HELPDESK_URL}submit-ticket`;

export const SITE_LINKS = {
  usscConnect: "https://ussc-connect.fc-ssc.online/",
  email: "veris-dev@vsu.edu.ph",
  mailto: "mailto:veris-dev@vsu.edu.ph",
  fcSscFacebook: "https://www.facebook.com/profile.php?id=61580632527281",
  cs3Facebook: "https://www.facebook.com/VSUCSCube",
  website: "https://veris-dev.fc-ssc.online/",
  helpdesk: HELPDESK_URL,
  helpdeskSubmitTicket: HELPDESK_URL_SUBMIT_TICKET,
} as const;

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
] as const;

export const FOOTER_ECOSYSTEM_LINKS = [
  { label: "USSC Connect", href: SITE_LINKS.usscConnect },
  { label: "VERIS Student Portal", href: "https://veris-student-portal.fc-ssc.online/" },
  { label: "VERIS System", href: "https://veris.fc-ssc.online/" },
  { label: "VSU E-Passport", href: "https://ussc-epassport.fc-ssc.online/" },
] as const;

export const FOOTER_ORG_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Pricing & Tiers", href: "/pricing" },
  { label: "Contact Support", href: "/contact" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
] as const;
