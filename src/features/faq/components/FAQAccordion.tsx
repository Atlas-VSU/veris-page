import type { FAQItem } from "../services/faqService";
import { FAQHeader } from "./FAQHeader";
import { FAQFooter } from "./FAQFooter";
import { FAQCategoryGroup } from "./FAQCategoryGroup";

export function FAQAccordion({ faqs = [] }: { faqs?: FAQItem[] }) {
  const CATEGORIES = [
    "General Information & About VERIS",
    "Subscriptions & Plans",
    "Security, Support & Contact",
  ];

  return (
    <>
      <FAQHeader />
      <div className="mx-auto w-[92%] max-w-4xl space-y-6 pb-16 md:pb-24">
        {CATEGORIES.map((category) => {
          const items = faqs.filter((faq) => (faq.category || CATEGORIES[0]) === category);
          return items.length > 0 && (
            <FAQCategoryGroup key={category} category={category} faqs={items} />
          );
        })}
        <FAQFooter />
      </div>
    </>
  );
}
