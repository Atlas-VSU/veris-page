import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { CardArtwork, HELPDESK_URL } from "@/features/shared";
import type { FAQItem } from "../services/faqService";

// Only replace the old form instructions until the published answer changes.
const oldReportAnswer =
  "Use the Report a Bug feature directly on the website for quick developer patches. A dedicated Help Desk portal is also rolling out soon.";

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
            <AccordionContent className="pb-5 text-base leading-relaxed text-foreground">
              <p className="[overflow-wrap:anywhere]">
                {faq.answer?.trim() === oldReportAnswer ? (
                  <>Report bugs and technical issues through the{" "}
                    <a className="font-bold text-primary underline underline-offset-4" href={HELPDESK_URL}>VERIS Helpdesk</a>.
                  </>
                ) : faq.answer}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
