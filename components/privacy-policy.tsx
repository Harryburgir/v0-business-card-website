import { LegalDocument } from "@/components/legal-document";
import { privacySections } from "@/lib/privacy-policy";
import { termsOwner } from "@/lib/terms-of-service";

export function PrivacyPolicy() {
  return <LegalDocument title="Polityka prywatności" effectiveDate={termsOwner.effectiveDate} sections={privacySections} />;
}
