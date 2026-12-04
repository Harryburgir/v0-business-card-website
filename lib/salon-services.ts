export type SalonService = {
  name: string;
  price: string;
  duration?: string;
  note?: string;
};

export type SalonServiceCategory = {
  id: string;
  title: string;
  intro: string;
  services: SalonService[];
};

export const booksyUrl =
  "https://booksy.com/pl-pl/4782_salon-kosmetyczny-lidia_paznokcie_22068_bydgoszcz#ba_s=seo";

export const salonServiceCategories: SalonServiceCategory[] = [
  {
    id: "rzęsy",
    title: "Stylizacja rzęs",
    intro: "Przedłużanie i uzupełnianie rzęs, od naturalnego efektu po wyraziste objętości.",
    services: [
      { name: "Przedłużenie rzęs — promocja (różne metody)", price: "80 zł", duration: "2 godz. 30 min", note: "Metody 1:1, 2D, 2–3D, mokry, Kim i anime efekt." },
      { name: "Rzęsy 1:1 — założenie", price: "160 zł", duration: "1 godz. 30 min" },
      { name: "Rzęsy 1:1 — uzupełnienie do 3 tygodni", price: "140 zł", duration: "1 godz." },
      { name: "Rzęsy 2:1 — założenie", price: "170 zł", duration: "1 godz. 30 min" },
      { name: "Rzęsy 2:1 — uzupełnienie do 3 tygodni", price: "150 zł", duration: "1 godz." },
      { name: "Rzęsy 3/4D — założenie", price: "180 zł", duration: "2 godz." },
      { name: "Rzęsy 3/4D — uzupełnienie do 3 tygodni", price: "160 zł", duration: "1 godz. 30 min" },
      { name: "Rzęsy 5/6D — założenie", price: "200 zł", duration: "2 godz." },
      { name: "Rzęsy 5/6D — uzupełnienie do 3 tygodni", price: "180 zł", duration: "1 godz. 30 min" },
      { name: "Russian Volume / Mega Volume", price: "220 zł", duration: "2 godz. 15 min" },
      { name: "Russian Volume / Mega Volume — uzupełnienie do 3 tygodni", price: "200 zł", duration: "2 godz." },
      { name: "Half set rzęsy", price: "140 zł", duration: "1 godz. 30 min" },
      { name: "Rzęsy dolne", price: "50 zł", duration: "1 godz." },
      { name: "Zdejmowanie rzęs", price: "30 zł", duration: "15 min" },
      { name: "Arabian Lashes", price: "350 zł", duration: "2 godz. 30 min", note: "Wyrazisty efekt kociego oka, dobierany do kształtu oka." },
    ],
  },
  {
    id: "paznokcie",
    title: "Manicure i pedicure",
    intro: "Stylizacja dłoni i stóp: manicure hybrydowy, przedłużanie, uzupełnianie oraz pedicure.",
    services: [
      { name: "Manicure hybrydowy — promocja, 1 kolor", price: "80 zł", duration: "2 godz.", note: "Zdobienia dodatkowo płatne." },
      { name: "Uzupełnienie żelu — długość do 2", price: "110 zł", duration: "2 godz. 30 min", note: "Długość 3: 120 zł; długość 4: 130 zł. Zdobienia dodatkowo płatne." },
      { name: "Przedłużanie paznokci — promocja", price: "od 130 zł", duration: "3 godz. 40 min", note: "Długość 2: 140 zł; długość 3: 150 zł; powyżej 4: 160 zł. Zdobienia dodatkowo płatne." },
      { name: "Przedłużanie żel / akrylożel do 1 mm", price: "180 zł", duration: "2 godz. 10 min" },
      { name: "Przedłużanie ombre / french do 1 mm", price: "200 zł", duration: "2 godz. 15 min" },
      { name: "Przedłużanie żel / akrylożel do 2 mm", price: "190 zł", duration: "2 godz. 10 min" },
      { name: "Przedłużanie ombre / french do 2 mm", price: "210 zł", duration: "2 godz. 20 min" },
      { name: "Przedłużanie żel / akrylożel do 3 mm", price: "200 zł", duration: "2 godz. 30 min" },
      { name: "Przedłużanie ombre / french do 3 mm", price: "220 zł", duration: "2 godz. 30 min" },
      { name: "Przedłużanie żel / akrylożel — długość 4", price: "210 zł", duration: "2 godz. 30 min" },
      { name: "Przedłużanie ombre / french — długość 4", price: "230 zł", duration: "2 godz. 45 min" },
      { name: "Przedłużanie żel — długość 5–6", price: "220 zł", duration: "2 godz. 30 min" },
      { name: "Uzupełnienie żelu", price: "150 zł", duration: "1 godz. 40 min" },
      { name: "Uzupełnienie żelu ombre / french", price: "od 170 zł", duration: "1 godz. 50 min" },
      { name: "Uzupełnienie żelu ze zdobieniem", price: "od 160 zł", duration: "1 godz. 50 min" },
      { name: "Uzupełnienie żelu powyżej 3 mm", price: "160 zł", duration: "1 godz. 50 min" },
      { name: "Uzupełnienie żelu ombre / french powyżej 3 mm", price: "180 zł", duration: "1 godz. 55 min" },
      { name: "Uzupełnienie żelu powyżej 3 mm ze zdobieniem", price: "170 zł", duration: "2 godz. 10 min" },
      { name: "Manicure hybrydowy", price: "130 zł", duration: "1 godz. 30 min" },
      { name: "Manicure hybrydowy ombre / french do 2 mm", price: "150 zł", duration: "1 godz. 30 min" },
      { name: "Manicure hybrydowy ze wzorem", price: "od 140 zł", duration: "1 godz. 30 min" },
      { name: "Naprawa jednego paznokcia — hybryda", price: "od 30 zł", duration: "30 min" },
      { name: "Naprawa jednego paznokcia — żel / akrylożel", price: "30 zł", duration: "30 min" },
      { name: "Ściąganie hybrydy / żelu + manicure + lakier", price: "100 zł", duration: "1 godz." },
      { name: "Ściąganie hybrydy / żelu + manicure", price: "90 zł", duration: "1 godz." },
      { name: "Manicure + odżywka + zwykły lakier", price: "90 zł", duration: "50 min" },
      { name: "Manicure męski", price: "70 zł", duration: "45 min" },
      { name: "Paznokcie hybrydowe u stóp", price: "130 zł", duration: "1 godz." },
      { name: "Paznokcie hybrydowe u stóp — ombre / french", price: "150 zł", duration: "1 godz. 10 min" },
      { name: "Pedicure z hybrydą, 1 kolor", price: "170 zł", duration: "1 godz. 20 min" },
      { name: "Pedicure z hybrydą — french / ombre", price: "190 zł", duration: "1 godz. 30 min" },
      { name: "Pedicure french / ombre + masaż", price: "220 zł", duration: "1 godz. 50 min" },
      { name: "Pedicure bez malowania paznokci", price: "120 zł", duration: "50 min" },
      { name: "Pedicure z opracowaniem paznokci + zwykły lakier", price: "130 zł", duration: "1 godz. 30 min" },
      { name: "Pedicure męski", price: "120 zł", duration: "50 min" },
      { name: "Opracowanie płytki paznokcia u stóp", price: "80 zł", duration: "30 min" },
      { name: "Opracowanie płytki paznokcia u stóp + zwykły lakier", price: "80 zł", duration: "40 min" },
      { name: "Naprawa paznokcia u stopy żelem Gehwol", price: "50 zł", duration: "30 min" },
      { name: "Zabieg parafinowy dłoni", price: "70 zł", duration: "30 min" },
      { name: "Pedicure + hybryda — oferta", price: "90 zł", duration: "1 godz. 30 min" },
    ],
  },
  {
    id: "brwi",
    title: "Brwi i lifting rzęs",
    intro: "Regulacja, henna i laminacja, dopasowane do naturalnej oprawy oczu.",
    services: [
      { name: "Botox — dodatek", price: "10 zł", duration: "5 min" },
      { name: "Regulacja brwi + laminacja", price: "100 zł", duration: "30 min" },
      { name: "Regulacja brwi + laminacja + farbowanie", price: "120 zł", duration: "40 min" },
      { name: "Laminacja rzęs + farbowanie + botox", price: "130 zł", duration: "1 godz. 10 min" },
      { name: "Regulacja brwi", price: "30 zł", duration: "10 min", note: "Regulacja woskiem lub pęsetą." },
      { name: "Regulacja brwi + farbowanie", price: "od 60 zł", duration: "20 min" },
      { name: "Henna i regulacja brwi", price: "60 zł", duration: "20 min" },
      { name: "Henna brwi", price: "30 zł", duration: "10 min" },
      { name: "Henna rzęs", price: "30 zł", duration: "15 min" },
      { name: "Laminacja rzęs + koloryzacja", price: "120 zł", duration: "45 min" },
      { name: "Henna brwi + regulacja + henna rzęs", price: "80 zł", duration: "30 min" },
      { name: "Farbowanie rzęs", price: "30 zł", duration: "45 min" },
      { name: "Depilacja brody i baczków", price: "60 zł", duration: "15 min" },
      { name: "Laminacja koreańska rzęs", price: "160 zł", duration: "1 godz.", note: "Efekt podkręcenia może utrzymywać się do 6–8 tygodni." },
    ],
  },
  {
    id: "zabiegi",
    title: "Zabiegi na twarz",
    intro: "Oczyszczanie, złuszczanie i pielęgnacja dobierana do potrzeb skóry.",
    services: [
      { name: "Mikrodermabrazja — twarz", price: "250 zł", duration: "45 min" },
      { name: "Mikrodermabrazja — twarz, szyja, dekolt lub plecy", price: "300 zł", duration: "1 godz." },
      { name: "Peeling kawitacyjny — twarz", price: "200 zł", duration: "45 min" },
      { name: "Peeling kawitacyjny — twarz, szyja, dekolt lub plecy", price: "270 zł", duration: "1 godz." },
      { name: "Sonoforeza — twarz", price: "200 zł", duration: "45 min" },
      { name: "Sonoforeza — twarz, szyja, dekolt lub plecy", price: "250 zł", duration: "1 godz." },
      { name: "Pumpkin Glico Peel", price: "300 zł", duration: "1 godz.", note: "Zabieg złuszczająco-oczyszczający dla skóry problematycznej." },
      { name: "Cherry Lightening Peel", price: "300 zł", duration: "1 godz. 30 min", note: "Peeling owocowo-peptydowy o działaniu rozświetlającym." },
      { name: "Kuracja azelainowo-peptydowa", price: "300 zł", duration: "1 godz.", note: "Wyciszająca pielęgnacja skóry wrażliwej i naczyniowej." },
    ],
  },
  {
    id: "masaż",
    title: "Masaże",
    intro: "Relaksacyjne i rozluźniające masaże ciała oraz twarzy.",
    services: [
      { name: "Masaż grecki — Signature Flow, 60 min", price: "280 zł", duration: "1 godz." },
      { name: "Masaż grecki — Signature Flow, 90 min", price: "350 zł", duration: "1 godz. 30 min" },
      { name: "Masaż z elementami balijskiego — Deep Harmony, 60 min", price: "280 zł", duration: "1 godz." },
      { name: "Masaż z elementami balijskiego — Deep Harmony, 90 min", price: "350 zł", duration: "1 godz. 30 min" },
      { name: "Masaż z elementami tajskiego — Stretch & Release, 60 min", price: "280 zł", duration: "1 godz." },
      { name: "Masaż z elementami tajskiego — Stretch & Release, 90 min", price: "350 zł", duration: "1 godz. 30 min" },
      { name: "Masaż stóp i nóg", price: "120 zł", duration: "30 min", note: "Wariant 45 min: 140 zł." },
      { name: "Masaż rozluźniający pleców", price: "120 zł", duration: "30 min" },
      { name: "Masaż głowy i barków", price: "120 zł", duration: "30 min", note: "Wariant 45 min: 140 zł." },
      { name: "Masaż twarzy", price: "120 zł", duration: "30 min" },
    ],
  },
  {
    id: "endermologia",
    title: "Endermologia",
    intro: "Zabieg modelujący sylwetkę; przy pierwszej wizycie uwzględnij czas na konsultację i przygotowanie.",
    services: [
      { name: "Endermologia", price: "160 zł", duration: "30 min", note: "Strój zabiegowy dodatkowo 60 zł." },
      { name: "Pakiet 10 wizyt — oferta promocyjna", price: "800 zł+", duration: "30 min / zabieg", note: "W opisie Booksy widnieje 800 zł; osobna pozycja pakietowa podaje 1 600 zł. Potwierdź aktualną cenę bezpośrednio przed rezerwacją. Strój: dodatkowo 60 zł." },
      { name: "Pakiet 10 wizyt — pozycja pakietowa", price: "1 600 zł", duration: "ok. 1 godz. pierwsza wizyta", note: "Kolejne wizyty w ramach pakietu: 30 min zabiegu + czas na przebranie. Cena 0,01 zł na Booksy dotyczy rezerwacji w ramach pakietu, nie ceny osobnego zabiegu." },
    ],
  },
  {
    id: "pakiety",
    title: "Pakiety i promocje",
    intro: "Oferty specjalne dostępne w salonie — warunki i ceny promocyjne warto potwierdzić przed wizytą.",
    services: [
      { name: "Pakiet ślubny dla mężczyzn", price: "od 300 zł", duration: "2 godz. 30 min", note: "Masaż wybranej partii ciała, zabieg regeneracyjny na twarz, regulacja brwi i usuwanie zbędnego owłosienia." },
    ],
  },
  {
    id: "depilacja",
    title: "Depilacja",
    intro: "Wybrane usługi depilacji w salonie.",
    services: [{ name: "Depilacja wąsika", price: "30 zł", duration: "10 min" }],
  },
];
