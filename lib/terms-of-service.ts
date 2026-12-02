export const termsOwner = {
  name: "[NAZWA FIRMY]",
  address: "[ADRES SIEDZIBY]",
  taxId: "[NIP]",
  email: "[ADRES E-MAIL]",
  phone: "505 519 019",
  websiteUrl: "[ADRES STRONY]",
  privacyPolicyUrl: "[LINK DO POLITYKI PRYWATNOŚCI]",
  effectiveDate: "[DATA WEJŚCIA W ŻYCIE]",
  cancellationDeadline: "[LICZBA GODZIN]",
  complaintResponseDays: "14",
};

export type TermsSection = {
  id: string;
  title: string;
  paragraphs: string[];
  items?: string[];
};

const { name, address, taxId, email, phone, websiteUrl, privacyPolicyUrl, cancellationDeadline, complaintResponseDays } =
  termsOwner;

export const termsSections: TermsSection[] = [
  {
    id: "postanowienia-ogolne",
    title: "§1. Postanowienia ogólne i definicje",
    paragraphs: [
      `Niniejszy regulamin określa zasady korzystania ze strony internetowej ${websiteUrl} (dalej: „Serwis”), prowadzonej przez ${name}, ${address}, NIP: ${taxId} (dalej: „Usługodawca”).`,
      "Regulamin jest udostępniany nieodpłatnie w formie umożliwiającej jego pobranie, utrwalenie i wydrukowanie.",
      "Na potrzeby regulaminu przyjmuje się następujące definicje:",
    ],
    items: [
      "Użytkownik – każda osoba fizyczna, prawna lub jednostka organizacyjna korzystająca z Serwisu.",
      "Konsument – osoba fizyczna dokonująca czynności prawnej niezwiązanej bezpośrednio z jej działalnością gospodarczą lub zawodową.",
      "Salon – lokalizacje Lidia Salon Kosmetyczny w Fordonie, Bydgoszczy i Osielsku, w których świadczone są usługi kosmetyczne.",
      "Formularz – formularz kontaktowy dostępny w Serwisie, służący do wysyłania zapytań o wizytę.",
    ],
  },
  {
    id: "rodzaj-uslug",
    title: "§2. Rodzaj i zakres usług świadczonych drogą elektroniczną",
    paragraphs: [
      "Za pośrednictwem Serwisu Usługodawca udostępnia: prezentację oferty i usług Salonu, informacje o lokalizacjach i danych kontaktowych, galerię realizacji oraz Formularz umożliwiający wysłanie zapytania o wizytę.",
      "Usługi świadczone drogą elektroniczną są bezpłatne i nie wymagają zakładania konta.",
      "Wysłanie zapytania za pomocą Formularza nie oznacza zawarcia umowy o wykonanie usługi kosmetycznej. Termin wizyty zostaje potwierdzony przez Usługodawcę telefonicznie lub drogą e-mailową.",
    ],
  },
  {
    id: "warunki-techniczne",
    title: "§3. Warunki techniczne i zasady korzystania ze Serwisu",
    paragraphs: [
      "Do korzystania z Serwisu niezbędne jest urządzenie z dostępem do sieci Internet, aktualna przeglądarka internetowa z włączoną obsługą JavaScript oraz aktywny adres e-mail w przypadku korespondencji.",
      "Użytkownik zobowiązany jest do korzystania z Serwisu zgodnie z obowiązującym prawem, niniejszym regulaminem oraz dobrymi obyczajami. W szczególności zabronione jest:",
    ],
    items: [
      "dostarczanie treści o charakterze bezprawnym lub obraźliwym, w tym przez Formularz,",
      "podejmowanie działań zakłócających prawidłowe funkcjonowanie Serwisu,",
      "automatyczne pozyskiwanie danych z Serwisu bez zgody Usługodawcy.",
    ],
  },
  {
    id: "wizyty-i-zwroty",
    title: "§4. Wizyty, płatności, odwołanie wizyty i odstąpienie od umowy",
    paragraphs: [
      "Serwis nie udostępnia płatności online. Zasady płatności za usługi są ustalane z Użytkownikiem przy potwierdzaniu wizyty lub bezpośrednio w Salonie.",
      `Wizytę można odwołać lub przełożyć, kontaktując się z Salonem telefonicznie (${phone}) lub e-mailowo (${email}) nie później niż na ${cancellationDeadline} przed jej rozpoczęciem. Szczegółowe zasady odwoływania wizyt mogą być podane przy jej potwierdzaniu.`,
      "Konsument, który zawarł umowę na odległość, może odstąpić od niej w terminie 14 dni od jej zawarcia, bez podawania przyczyny. Prawo to nie przysługuje w przypadkach przewidzianych w ustawie o prawach konsumenta, w szczególności gdy usługa została w pełni wykonana za wyraźną zgodą Konsumenta przed upływem terminu do odstąpienia.",
      "Oświadczenie o odstąpieniu można złożyć w formie dowolnej, np. przez e-mail na adres podany w §6, wraz z informacją o zawartej umowie.",
    ],
  },
  {
    id: "wlasnosc-intelektualna",
    title: "§5. Prawa własności intelektualnej",
    paragraphs: [
      "Wszystkie treści publikowane w Serwisie, w tym teksty, zdjęcia, grafiki, logo oraz układ strony, są chronione prawem autorskim i prawami pokrewnymi, a ich właścicielem jest Usługodawca lub podmioty, które udzieliły mu licencji.",
      "Kopiowanie, rozpowszechnianie, modyfikowanie lub wykorzystywanie treści Serwisu bez pisemnej zgody Usługodawcy jest zabronione, z wyjątkiem korzystania w zakresie dozwolonego użytku, w tym cytowania z podaniem źródła.",
    ],
  },
  {
    id: "odpowiedzialnosc-reklamacje",
    title: "§6. Odpowiedzialność i postępowanie reklamacyjne",
    paragraphs: [
      "Usługodawca dokłada starań, aby informacje publikowane w Serwisie były aktualne i rzetelne. Nie ponosi odpowiedzialności za przerwy techniczne, awarie sieci, działania siły wyższej ani za skutki korzystania z Serwisu niezgodnie z regulaminem.",
      "Odpowiedzialność Usługodawcy za wykonanie usług kosmetycznych określają przepisy prawa powszechnie obowiązującego.",
      `Reklamację można zgłosić pisemnie na adres ${address}, drogą e-mailową na adres ${email} lub osobiście w Salonie. Reklamacja powinna zawierać opis problemu oraz dane pozwalające na kontakt. Usługodawca ustosunkuje się do reklamacji w terminie ${complaintResponseDays} dni od jej otrzymania.`,
      "Konsument może również skorzystać z pozasądowych sposobów rozpatrywania sporów, m.in. uzyskując bezpłatną pomoc powiatowego lub miejskiego rzecznika konsumentów.",
    ],
  },
  {
    id: "dane-osobowe",
    title: "§7. Ochrona danych osobowych",
    paragraphs: [
      `Zasady przetwarzania danych osobowych Użytkowników, w tym danych przekazywanych przez Formularz, opisuje Polityka Prywatności dostępna pod adresem: ${privacyPolicyUrl}.`,
      "Dane osobowe są przetwarzane zgodnie z rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO) oraz ustawą o ochronie danych osobowych.",
      "Serwis może wykorzystywać pliki cookies. Użytkownik może zarządzać ich obsługą w ustawieniach swojej przeglądarki.",
    ],
  },
  {
    id: "postanowienia-koncowe",
    title: "§8. Postanowienia końcowe i data wejścia w życie",
    paragraphs: [
      "W sprawach nieuregulowanych niniejszym regulaminem zastosowanie mają przepisy prawa polskiego, w szczególności ustawy o świadczeniu usług drogą elektroniczną oraz ustawy o prawach konsumenta.",
      "Usługodawca zastrzega sobie prawo do zmiany regulaminu. Zmieniony regulamin obowiązuje od chwili jego opublikowania w Serwisie. Zapytania i wizyty potwierdzone przed zmianą są realizowane na dotychczasowych zasadach.",
      "Jeżeli którekolwiek postanowienie regulaminu okaże się nieważne lub niezgodne z prawem, pozostałe postanowienia zachowują moc.",
      `Niniejszy regulamin wchodzi w życie z dniem ${termsOwner.effectiveDate}.`,
    ],
  },
];
