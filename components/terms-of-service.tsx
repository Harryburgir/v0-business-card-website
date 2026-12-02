import { LegalDocument } from "@/components/legal-document";
import { termsOwner, termsSections } from "@/lib/terms-of-service";

export function TermsOfService() {
  return <LegalDocument title="Regulamin serwisu" effectiveDate={termsOwner.effectiveDate} sections={termsSections} />;
}
