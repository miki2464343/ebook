# Odzyskaj swój czas — landing page e-booka

Responsywna strona sprzedażowa dla jednego produktu cyfrowego: 35-stronicowego PDF „Jak odzyskać kontrolę nad swoim czasem?”.

## Uruchomienie lokalne

Otwórz `index.html` w przeglądarce albo uruchom prosty serwer w katalogu projektu:

```bash
python -m http.server 8000
```

Następnie wejdź na `http://localhost:8000`.

## Konfiguracja płatności przed publikacją

Otwórz `config.js` i uzupełnij:
- `priceLabel` — zatwierdzona cena;
- `checkoutUrl` — adres HTTPS koszyka w Naffy, Easycart lub innej platformie;
- `sellerEmail` — działający adres kontaktowy;
- `sellerName` — prawdziwa nazwa lub imię i nazwisko sprzedawcy.

Bez aktywnego adresu koszyka przycisk pokazuje komunikat demonstracyjny i nie pobiera opłaty.

## Dostarczenie PDF

Pełny PDF nie znajduje się w katalogu strony ani repozytorium. Prześlij go do panelu platformy sprzedażowej jako produkt cyfrowy i skonfiguruj dostęp dopiero po potwierdzeniu płatności.

## Publikacja na Netlify

To statyczny projekt. Po połączeniu repozytorium z Netlify ustaw katalog publikacji na `.`. Plik `netlify.toml` zawiera odpowiednią konfigurację.

## Zawartość

- `index.html` — strona i treści sprzedażowe;
- `styles.css` — wygląd, responsywność i ograniczenie ruchu;
- `script.js` — menu, animacje, komunikaty i przekierowanie do koszyka;
- `config.js` — konfiguracja ceny, koszyka i kontaktu;
- `assets/` — lokalne grafiki i podglądy stron PDF;
- `STRATEGIA.md` — analiza produktu i założenia komunikacji.

**Uwaga:** pełny płatny e-book nie jest częścią publicznego repozytorium.
