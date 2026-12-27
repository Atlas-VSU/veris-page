import { supabase } from "@/lib/supabase/config";
import type { FAQItem } from "../entities/faq.entities";

export async function getFaqItems(): Promise<FAQItem[] | null> {
  try {
    const { data, error } = await supabase
      .from("faq")
      .select("question, answer, category");

    if (error) {
      console.error("Error fetching FAQs from Supabase:", error);
      return null;
    }

    return data as FAQItem[];
  } catch (err) {
    console.error("Unexpected error fetching FAQs:", err);
    return null;
  }
}
