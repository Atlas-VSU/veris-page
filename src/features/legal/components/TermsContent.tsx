import { TERMS_SECTIONS } from "../entities/legal.entities";
import { LegalContent } from "./LegalContent";

export function TermsContent() {
  return (
    <LegalContent
      title="Terms of"
      emphasis="Service"
      effectiveDate="Aug 2, 2026"
      sections={TERMS_SECTIONS}
      notice="These Terms of Service are not final and may be revised or updated as the platform evolves or as required by applicable laws and regulations."
    />
  );
}
