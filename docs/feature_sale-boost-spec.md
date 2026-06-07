# Sale Boost — Promoted Listings dla marketplace „Fashion Hero"

## Cel
Marketplace mody (kobiety + mężczyźni). Sklep dziś zarabia na prowizji — **dodajemy płatne plany reklamowe** (promowane listingi w modelu CPC), żeby zwiększyć przychód.
**Wynik docelowy:** 30 sprzedawców wykonuje ≥1 płatną transakcję za usługę dodatkową (nie prowizję) w ciągu 30 dni.

## Role i widoki
- **Klient** — widok sklepu: przeglądanie produktów. Produkt promowany ma etykietę **„Sponsorowany"** na zdjęciu.
- **Sprzedawca** — panel z menu po lewej: **Produkty · Plany · Kampanie · Analityka**. Na górze kafelki z kluczowymi metrykami, niżej dashboardy/listy. **Sprzedawca widzi tylko swoje produkty.**

## Placementy promowanych listingów
Strona główna, strony podkategorii, listy produktów, wyniki wyszukiwania.
Kolejność boostów = **malejąco po kwocie** (bez algorytmu rankingu).

## Plany reklamowe (kafelki w sekcji „Plany")

| Plan | Cena | CPC | Limit produktów | Placementy | Dodatki |
|---|---|---|---|---|---|
| **Entry Ads** | 1 PLN | 0,4 PLN | do 10 | wyniki wyszukiwania + kategorie | 3 darmowe listingi dla nowych userów; raport podstawowy; ręczny wybór produktów |
| **Grow Ads** | 499 PLN | od 0,6 PLN | do 50 | wszystkie | raport podstawowy |
| **Pro Ads** | 999 PLN | od 0,8 PLN | do 200 | wszystkie | **Verified Seller Badge** (dla kwalifikujących się — patrz niżej) + raport analizy efektywności sprzedaży |

Każdy boost domyślny: **budżet 30 PLN CPC, ważność 7 dni** (kończy się po wyczerpaniu budżetu lub 7 dniach).

### Verified Seller Badge — kryteria kwalifikacji
Badge przyznawany sprzedawcy gdy **wszystkie** warunki spełnione jednocześnie:
- **Aktywny plan Pro Ads** (badge dostępny tylko w tym planie)
- **Staż sprzedawcy > 10 miesięcy**
- **Liczba zamówień > 30**
- **Status: aktywny**
- **Return rate poniżej progu w każdej kategorii**, w której sprzedawca ma produkty:
  - **< 12%** — biżuteria, buty, torebki, sportswear
  - **< 20%** — pozostałe kategorie (m.in. sukienki, akcesoria)

Próg liczony **per kategoria**: sprzedawca musi mieścić się poniżej progu we wszystkich kategoriach swoich produktów. Badge wyświetlany przy sprzedawcy (i jego produktach) w widoku klienta.

**Zamówienie planu:** kafelek → „Zamawiam" → komunikat o wyborze planu i akceptacji płatności → przekierowanie do definiowania kampanii. Zakres panelu (liczba produktów, placementy, dashboardy) dostosowuje się do planu.

## Flow: szybka promocja produktu z listy
1. Sprzedawca widzi katalog w trybie **Analiza Kampanii** lub **Analiza efektywności sprzedaży**.
2. Przy produkcie nie-promowanym → przycisk **„Promuj"**.
3. Klik tworzy kampanię w bazie:
   - `id` (auto), `nazwa = {sellerId}_{productId}_{startDate}_{endDate}_budget30PLN`
   - `seller_id`, `product_id`, `timestamp`, `budżet = 30 PLN`, `czas = 7 dni`
4. Modal: *„Zamówiłeś kampanię {nazwa} z budżetem 30 PLN CPC dla produktu {productId} na 7 dni. Kampania jest aktywna — [edytuj kampanię]. Dziękujemy."*

## Flow: pełne definiowanie kampanii (menu „Kampanie")
- Ekran z listą kampanii + przycisk **[Stwórz Kampanię]** (czerwony, prawy górny róg).
- Filtry zakładkowe: **wszystkie · aktywne · wstrzymane · zaplanowane · zakończone**.
- Kolumny listy: nazwa, cel, status, placement, budżet, wydano, kliknięcia, sprzedaż, ROAS, zwroty.
- Tworzenie kampanii (ekran procesowy): **nazwa · cel · placementy · budżet** → wybór produktów z listy → aktywacja. Limit produktów i budżetu zależny od planu (Entry: max budżet CPC 30 PLN, 7 dni).

## Dwa dashboardy analityczne
Oba: tabela z **toolbarem do sortowania i filtrowania po wszystkich kolumnach**.

**1. Podstawowy raport**
Kolumny: produkt, kategoria, wyświetlenia, kliknięcia, CTR, liczba zamówień, CPC, CPA, ROI/ROAS.
(Grow/Pro rozszerzone: + zysk, marża, koszt, zwroty, tickety.)

**2. Analiza efektywności sprzedaży**
Kolumny: kategoria, rodzaj produktu, przychody, zyski, czy promowany.
- Jeśli **nie promowany** → przycisk **„Promote"** (uruchamia listing 30 PLN / 7 dni — jak flow szybkiej promocji).
- Jeśli promowany → kwota promocji, data startu, data końca, średnia oglądalność 7 dni przed promocją, średnia oglądalność w trakcie promocji.

## Dane seed (ujednolicone)
- **15 sprzedawców**
- **90 produktów** (6 na sprzedawcę)
- **4 kategorie:** biżuteria, sukienki, buty, akcesoria
- **45 kampanii** (3 na sprzedawcę), o zróżnicowanych statusach
- realistyczne metryki (wyświetlenia, kliknięcia, CTR, zamówienia, przychód) do zasilenia dashboardów
- pola sprzedawcy potrzebne do badge: **staż (mies.)**, **łączna liczba zamówień**, **return rate per kategoria**, **status (aktywny/nieaktywny)**, **plan**. Tak dobrane, by część sprzedawców kwalifikowała się do Verified Seller Badge, a część nie.

## Obliczenia
- **Wydano** = liczba kliknięć × CPC planu.
- ROAS / ROI / CPA / CTR liczone z metryk produktu.

## Kryteria akceptacji
- Cały UI **po polsku**.
- Styl wizualny na bazie repo `https://github.com/strzalex/fashion-hero-shop`.
- Interfejs: bardzo nowoczesny, minimalistyczny, intuicyjny.
- Dwa rozdzielne tryby: widok klienta (sklep) i widok sprzedawcy (panel).

## Czego NIE budujemy
- **Edytora produktów** — wystarczą dane seed.
- **Prawdziwych płatności** — po wyborze kwoty: zapis + ekran „Dziękujemy".
- **Algorytmu rankingu** — kolejność boostów = malejąco po kwocie.

