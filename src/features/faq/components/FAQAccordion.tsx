import { FAQ_CATEGORIES, type FAQItem } from "../entities/faq.entities";
import { FAQCategoryGroup } from "./FAQCategoryGroup";
import { FAQFooter } from "./FAQFooter";
import { FAQHeader } from "./FAQHeader";

export function FAQAccordion({ faqs = [] }: { faqs?: FAQItem[] }) {
  const normalizedFaqs = faqs.map((faq) => ({
    ...faq,
    category: faq.category?.trim() || FAQ_CATEGORIES[0],
  }));

  const standardCategories = new Set<string>(FAQ_CATEGORIES);
  const extraCategories = Array.from(
    new Set(
      normalizedFaqs
        .map((faq) => faq.category)
        .filter((category) => !standardCategories.has(category)),
    ),
  );
  const categories = [...FAQ_CATEGORIES, ...extraCategories];

  return (
    <>
      <FAQHeader />
      <div className="mx-auto w-[92%] max-w-4xl space-y-6 pb-16 md:pb-24">
        {categories.map((category) => {
          const items = normalizedFaqs.filter((faq) => faq.category === category);
          return items.length > 0 && (
            <FAQCategoryGroup key={category} category={category} faqs={items} />
          );
        })}
        <FAQFooter />
      </div>
    </>
  );
}
