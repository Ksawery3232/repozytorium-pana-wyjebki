# KROK — sklep internetowy z obuwiem

Projekt demonstracyjnego sklepu internetowego przygotowany w **React.js, Tailwind CSS, React Router i Express**.

## Uruchomienie lokalne

Wymagany jest Node.js 20 lub nowszy.

```bash
npm install
npm run dev
```

Aplikacja frontendowa: http://localhost:5173  
API formularzy: http://localhost:3001/api/health

Aby przygotować wersję produkcyjną frontendu:

```bash
npm run build
npm run preview
```

Backend Express należy uruchomić osobno poleceniem `npm run server` i wdrożyć jako usługę Node.js. Frontend korzysta z endpointów `/api/contact` i `/api/order`.

## Podstrony i funkcje

- **Strona główna** — sekcja hero, bestsellery i wejścia do kategorii.
- **Sklep** — katalog, filtrowanie kategorii i ceny, wyszukiwarka oraz sortowanie.
- **Karta produktu** — opis, specyfikacja, wybór rozmiaru i ilości, dodawanie do koszyka.
- **O nas** — opis firmy i wartości marki.
- **Kontakt** — formularz z walidacją, ograniczeniem liczby zgłoszeń i obsługą błędów.
- **Koszyk** — zapis w `localStorage`, zmiana ilości, usuwanie produktów i podsumowanie.
- **Zamówienie** — formularz danych dostawy, weryfikacja produktów i zapis zamówienia po stronie serwera.

## Formularz kontaktowy

Wiadomości są przesyłane metodą `POST` do `/api/contact` i zapisywane w `server/data/messages.json`. Backend sprawdza wymagane pola, format e-mail, ogranicza liczbę zgłoszeń i używa prostego pola-pułapki przeciw botom. Zgłoszenia można odczytać z pliku na serwerze.

**Ważne:** w obecnej wersji formularz zapisuje zgłoszenia w pliku JSON, ale nie wysyła automatycznych wiadomości e-mail. Aby otrzymywać e-maile, trzeba skonfigurować usługę SMTP lub dostawcę poczty transakcyjnej (np. Nodemailer + dane SMTP) po stronie backendu.

## Zakupy i płatności

Proces zamówienia jest demonstracyjny. Backend ponownie sprawdza identyfikatory produktów, rozmiary, ilości i ceny, po czym zapisuje zamówienie do `server/data/orders.json`. **Nie ma integracji z płatnościami online, stanami magazynowymi ani firmą kurierską.** Nie należy traktować tego projektu jako gotowego systemu sprzedaży produkcyjnej bez dalszej konfiguracji.

## Ważne przed publikacją

1. Zmień dane przykładowe (adres e-mail, telefon, adres firmy, godziny pracy).
2. Uzupełnij prawdziwy regulamin, politykę prywatności i zgodę/klauzulę informacyjną zgodną z procesem firmy.
3. Podłącz płatności i dostawy, a także realny system zarządzania produktami i stanami magazynowymi.
4. Zastąp przykładowe zdjęcia i dane produktowe własnymi materiałami. Obrazy w tym projekcie są ładowane z Unsplash.
5. W produkcji przechowuj zgłoszenia i zamówienia w bazie danych, użyj HTTPS, trwałego logowania, kopii zapasowych i właściwych zabezpieczeń.

## Technologie

React 18 · Vite · Tailwind CSS 3 · React Router 6 · Express · Lucide React
