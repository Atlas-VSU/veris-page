import { LandingPage } from "@/features/shared";
import { FAQAccordion, getFaqItems, fallbackFaqs } from "@/features/faq";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | VERIS",
};

export const revalidate = 60;

export default async function FAQPage() {
  const fetchedFaqs = await getFaqItems();
  const faqs = fetchedFaqs?.length ? fetchedFaqs : fallbackFaqs;

  return (
    <LandingPage>
      <FAQAccordion faqs={faqs} />
    </LandingPage>
  );
}
