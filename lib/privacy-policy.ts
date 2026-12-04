import { termsOwner, type TermsSection } from "@/lib/terms-of-service";

const { name, address, taxId, email, phone } = termsOwner;

const dataRetentionPeriod = "[OKRES PRZECHOWYWANIA]";

export const privacySections: TermsSection[] = [
  {
    id: "administrator",
    title: "§1. Administrator danych",
    paragraphs: [
      `Administratorem Twoich danych osobowych jest ${name}, ${address}, NIP: ${taxId} (dalej: „Administrator”).`,
      `Kontakt z Administratorem w sprawach danych osobowych jest możliwy pod adresem e-mail ${email}, telefonicznie pod numerem ${phone} oraz pisemnie na adres siedziby.`,
    ],
  },
  {
    id: "zakres-danych",
    title: "§2. Jakie dane przetwarzamy",
    paragraphs: ["W Serwisie przetwarzamy dane w następującym zakresie:"],
    items: [
      "dane przekazane w Formularzu kontaktowym: imię, numer telefonu, adres e-mail oraz treść wiadomości, w tym preferowany termin wizyty,",
      "dane techniczne, takie jak adres IP, typ przeglądarki i system operacyjny, zapisywane automatycznie w plikach logów serwera,",
      "informacje zapisane w plikach cookies niezbędnych do działania Serwisu oraz – po wyrażeniu zgody – anonimowe dane statystyczne dotyczące odwiedzin.",
    ],
  },
  {
    id: "cele-podstawy",
    title: "§3. Cele i podstawy prawne przetwarzania",
    paragraphs: ["Dane przetwarzamy w następujących celach:"],
    items: [
      "obsługa zapytań przesłanych przez Formularz i umówienie wizyty – na podstawie art. 6 ust. 1 lit. b RODO (działania podjęte na Twoje żądanie przed zawarciem umowy),",
      "kontakt w sprawie wizyty, w tym odpowiedź na wiadomość i potwierdzenie terminu – na podstawie art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes Administratora),",
      "zapewnienie bezpieczeństwa Serwisu i zapobieganie nadużyciom – na podstawie art. 6 ust. 1 lit. f RODO,",
      "pomiar anonimowych statystyk odwiedzin – wyłącznie po wyrażeniu zgody w banerze cookies, na podstawie art. 6 ust. 1 lit. a RODO,",
      "wypełnienie obowiązków prawnych, w szczególności podatkowych i rachunkowych, jeżeli dojdzie do zawarcia umowy o usługę – na podstawie art. 6 ust. 1 lit. c RODO.",
    ],
  },
  {
    id: "odbiorcy",
    title: "§4. Odbiorcy danych",
    paragraphs: [
      "Dane mogą być powierzone podmiotom świadczącym na rzecz Administratora usługi niezbędne do działania Serwisu, w szczególności dostawcy hostingu oraz dostawcy usług poczty elektronicznej obsługującego wysyłkę wiadomości z Formularza. Podmioty te przetwarzają dane wyłącznie na podstawie umowy powierzenia i zgodnie z poleceniami Administratora.",
      "Dane nie są sprzedawane. Jeżeli wykorzystywane narzędzie przekazuje dane poza Europejski Obszar Gospodarczy, stosowane są zabezpieczenia przewidziane w RODO.",
    ],
  },
  {
    id: "okres-przechowywania",
    title: "§5. Okres przechowywania danych",
    paragraphs: [
      `Dane z Formularza przechowujemy przez ${dataRetentionPeriod} od ostatniego kontaktu, a następnie usuwamy lub anonimizujemy, chyba że przepisy prawa wymagają dłuższego przechowywania.`,
      "Dane zawarte w dokumentach księgowych przechowujemy przez okres wymagany przepisami podatkowymi i rachunkowymi.",
      "Dane z plików logów są przechowywane przez okres niezbędny do zapewnienia bezpieczeństwa Serwisu.",
    ],
  },
  {
    id: "prawa-uzytkownika",
    title: "§6. Twoje prawa",
    paragraphs: ["Przysługują Ci następujące prawa związane z przetwarzaniem danych osobowych:"],
    items: [
      "prawo dostępu do swoich danych oraz otrzymania ich kopii,",
      "prawo do sprostowania (poprawiania) danych,",
      "prawo do usunięcia danych,",
      "prawo do ograniczenia przetwarzania,",
      "prawo do przenoszenia danych,",
      "prawo do sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie Administratora,",
      "prawo do cofnięcia zgody w dowolnym momencie, bez wpływu na zgodność z prawem przetwarzania dokonanego przed jej cofnięciem.",
    ],
  },
  {
    id: "skarga",
    title: "§7. Prawo do skargi",
    paragraphs: [
      "Jeżeli uważasz, że przetwarzanie Twoich danych narusza przepisy RODO, masz prawo złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa.",
    ],
  },
  {
    id: "pliki-cookies",
    title: "§8. Pliki cookies",
    paragraphs: [
      "Serwis wykorzystuje pliki cookies niezbędne do jego prawidłowego działania, w tym plik zapisujący Twój wybór w banerze cookies. Nie są one wykorzystywane do profilowania ani do celów marketingowych.",
      "Anonimowe statystyki odwiedzin (narzędzie Vercel Analytics) są uruchamiane wyłącznie po wyrażeniu przez Ciebie zgody w banerze cookies. Wybór „Tylko niezbędne” oznacza, że statystyki nie są włączane. Zgodę możesz zmienić, usuwając plik cookies o nazwie lidia_cookie_consent w swojej przeglądarce – baner pojawi się ponownie.",
      "Ustawienia plików cookies możesz zmienić również w swojej przeglądarce. Wyłączenie plików niezbędnych może ograniczyć działanie Serwisu.",
    ],
  },
  {
    id: "dobrowolnosc",
    title: "§9. Dobrowolność podania danych",
    paragraphs: [
      "Podanie danych w Formularzu jest dobrowolne, ale niezbędne do przesłania zapytania o wizytę. Bez danych kontaktowych nie będziemy mogli odpowiedzieć na zapytanie.",
      "Dane nie są wykorzystywane do zautomatyzowanego podejmowania decyzji, w tym do profilowania.",
    ],
  },
  {
    id: "zmiany-polityki",
    title: "§10. Zmiany Polityki Prywatności",
    paragraphs: [
      "Polityka Prywatności może być aktualizowana, np. w związku ze zmianą przepisów lub funkcjonalności Serwisu. Aktualna wersja jest zawsze dostępna w Serwisie.",
      `Niniejsza Polityka Prywatności obowiązuje od dnia ${termsOwner.effectiveDate}.`,
    ],
  },
];
