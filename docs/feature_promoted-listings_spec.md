# Promoted Listings — płatne plany reklamowe (Fashion Hero)

## Cel
Płatna promocja produktów w modelu CPC. **Wynik docelowy:** 30 sprzedawców wykonuje ≥1 płatną transakcję w 30 dni.

## Plany (kafelki w sekcji „Plany")
- **Entry** — 1 PLN, CPC 0,4 PLN, limit 10; placement: wyszukiwanie+kategorie.
- **Grow** — 499 PLN, CPC od 0,6 PLN, limit 50; wszystkie placementy.
- **Pro** — 999 PLN, CPC od 0,8 PLN, limit 200; wszystkie placementy.

Boost domyślny: 30 PLN, 7 dni. Ranking = malejąco po kwocie. Produkt promowany ma etykietę „Sponsorowany".

## Quick Promote
Nie-promowany produkt → przycisk „Promuj" → tworzy kampanię: `nazwa = {sellerId}_{productId}_{start}_{end}_budget30PLN`, 30 PLN, 7 dni. Modal potwierdza nazwę + link [edytuj].

## Podstawowy raport
Tabela z toolbarem (sort/filtr): produkt, kategoria, wyświetlenia, kliknięcia, CTR, zamówienia, CPC, CPA, ROI/ROAS. (Grow/Pro: + zysk, marża, zwroty.) **Wydano** = kliknięcia × CPC.

## Kryteria akceptacji
- UI po polsku, styl z repo `github.com/strzalex/fashion-hero-shop`.
- Produkt promowany pokazuje etykietę „Sponsorowany".
- Klik „Promuj" tworzy kampanię z nazwą `seller1_prod7_2025-06-01_2025-06-08_budget30PLN`.
- Boosty sortowane malejąco po kwocie.

## Czego NIE budujemy
- Prawdziwych płatności — po wyborze kwoty: zapis + „Dziękujemy".
- Algorytmu rankingu — kolejność = malejąco po kwocie.
- Edytora produktów — dane z seed.
