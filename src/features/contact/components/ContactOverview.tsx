import Link from "next/link";
import { CompactIntro } from "@/features/shared";
import { CONTACTS } from "../entities/contact.entities";
import { ContactCard } from "./ContactCard";

export function ContactOverview() {
  return (
    <div id="contact">
      <CompactIntro title={<>Contact <span>VERIS</span></>}>
        Have a question, a partnership idea, or feedback for the team? Reach
        us through any of the official channels below.
      </CompactIntro>
      <div className="mx-auto w-[92%] max-w-5xl pb-16 md:pb-24">
        <div className="grid gap-5 md:grid-cols-2">
          {CONTACTS.map((contact) => (
            <ContactCard key={contact.title} contact={contact} />
          ))}
        </div>
        <section className="mt-10 flex flex-col items-start justify-between gap-6 px-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="mb-2 font-serif text-2xl font-bold">On-Campus Headquarters</h2>
            <p>Department of Computer Science and Technology</p>
            <p>Visayas State University, Baybay City, Leyte</p>
          </div>
          <Link href="/faq" className="shrink-0 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-foreground">
            View FAQs
          </Link>
        </section>
      </div>
    </div>
  );
}
