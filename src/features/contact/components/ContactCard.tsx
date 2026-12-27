import { ArrowUpRight } from "lucide-react";
import { CardArtwork } from "@/features/shared";
import type { ContactEntry } from "../entities/contact.entities";

export function ContactCard({ contact }: { contact: ContactEntry }) {
  return (
    <section className="relative isolate overflow-hidden rounded-[24px_40px_24px_32px] border border-border bg-card px-6 pb-5 pt-16 sm:px-8 sm:pt-8">
      <CardArtwork variant="ecosystem" />
      <h2 className="mb-3 font-serif text-3xl font-bold tracking-tight sm:mr-28">
        {contact.title}
      </h2>
      <div className="divide-y divide-border">
        {contact.links.map((link) => {
          const isExternal = link.href.startsWith("http");
          return (
            <a
              key={link.href}
              href={link.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="flex min-h-12 items-center justify-between gap-3 py-3 font-semibold text-primary underline-offset-4 hover:underline sm:text-lg"
            >
              <span className="[overflow-wrap:anywhere]">{link.label}</span>
              <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
            </a>
          );
        })}
      </div>
    </section>
  );
}
