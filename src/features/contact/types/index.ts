export interface ContactLink {
  href: string;
  label: string;
}

export interface ContactEntry {
  title: string;
  links: ContactLink[];
}