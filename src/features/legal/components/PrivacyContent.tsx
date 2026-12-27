import { PRIVACY_SECTIONS } from "../entities/legal.entities";
import { LegalContent } from "./LegalContent";

export function PrivacyContent() {
  return (
    <LegalContent
      title="Privacy"
      emphasis="Policy"
      effectiveDate="Aug 2, 2026"
      sections={PRIVACY_SECTIONS}
      notice="This Privacy Policy is not final and may be revised or updated as the platform evolves or as required by applicable laws and regulations."
    />
  );
}
