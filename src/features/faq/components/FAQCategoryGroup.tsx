import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  CardArtwork,
  HELPDESK_URL_SUBMIT_TICKET,
} from "@/features/shared";
import type { FAQItem } from "../entities/faq.entities";

// Keep published answers intact except for outdated navigation instructions.
const oldReportAnswer =
  "Use the Report a Bug feature directly on the website for quick developer patches. A dedicated Help Desk portal is also rolling out soon.";

function FAQAnswer({ answer }: { answer: string }) {
  if (answer === oldReportAnswer) {
    return (
      <p>
        Report bugs and technical issues through the{" "}
        <a className="font-bold text-primary underline underline-offset-4" href={HELPDESK_URL_SUBMIT_TICKET}>VERIS Helpdesk</a>.
      </p>
    );
  }

  const [intro, ...items] = answer.replace(
    "Submit your organization's details through the Subscription section of our website.",
    "On the homepage, select “Avail a service” and submit your organization’s details.",
  ).split(/^\* +/m);

  return (
    <>
      {intro.trim() && <p>{intro.trim()}</p>}
      {items.length > 0 && (
        <ul className="list-disc pl-5">
          {items.map((item, index) => <li key={index}>{item.trim()}</li>)}
        </ul>
      )}
    </>
  );
}

export function FAQCategoryGroup({
  category,
  faqs,
}: {
  category: string;
  faqs: FAQItem[];
}) {
  return (
    <section className="relative isolate overflow-hidden rounded-[24px_40px_24px_32px] border border-border bg-card px-5 pb-4 pt-16 sm:px-9 sm:pt-9">
      <CardArtwork variant="ecosystem" />
      <h2 className="mb-3 text-balance font-serif text-2xl font-bold tracking-tight sm:mr-28 sm:text-3xl">
        {category}
      </h2>
      <Accordion multiple className="overflow-visible rounded-none border-0 motion-reduce:**:animate-none">
        {faqs.map((faq, i) => (
          <AccordionItem className="border-border data-open:bg-transparent" key={i} value={`${category}-item-${i}`}>
            <AccordionTrigger className="items-center gap-4 rounded-lg px-0 py-5 text-base font-bold text-foreground hover:text-primary hover:no-underline sm:text-lg">
              <span className="min-w-0 [overflow-wrap:anywhere]">{faq.question}</span>
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-foreground [overflow-wrap:anywhere]">
              <FAQAnswer answer={faq.answer?.trim() ?? ""} />
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
