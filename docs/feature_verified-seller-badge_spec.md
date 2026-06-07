# Verified Seller Badge + Analiza efektywności (Fashion Hero)

## Cel
Wyróżnić zaufanych sprzedawców premium odznaką w widoku klienta. **Wynik:** badge widoczny wyłącznie u sprzedawców spełniających wszystkie kryteria.

## Kryteria kwalifikacji
Badge przyznawany, gdy **wszystkie** warunki spełnione naraz:
- Aktywny plan Pro Ads (badge tylko w tym planie)
- Staż > 10 miesięcy
- Liczba zamówień > 30
- Status: aktywny
- Return rate poniżej progu w **każdej** kategorii produktów sprzedawcy:
  - < 12% — biżuteria, buty, torebki, sportswear
  - < 20% — pozostałe (sukienki, akcesoria)

Próg liczony per kategoria. Badge wyświetlany przy sprzedawcy i jego produktach (widok klienta).

## Analiza efektywności sprzedaży
Tabela z toolbarem (sort/filtr): kategoria, rodzaj produktu, przychody, zyski, czy promowany.
- Nie promowany → przycisk „Promote" (listing 30 PLN / 7 dni).
- Promowany → kwota, daty start/koniec, średnia oglądalność 7d przed i w trakcie.

## Kryteria akceptacji
- Pro Ads, staż 11 mies., 35 zamówień, return rate 8% w biżuterii → **dostaje** badge.
- Return rate 15% w biżuterii (próg <12%) → **NIE dostaje** badge.
- Brak Pro Ads → nigdy nie dostaje badge.
- Seed: część sprzedawców kwalifikuje się, część nie.

## Czego NIE budujemy
- Ręcznego przyznawania badge — tylko automatyczna kwalifikacja.
- Prawdziwych płatności w „Promote" — zapis + „Dziękujemy".
