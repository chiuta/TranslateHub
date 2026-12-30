# TranslateHub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilny · **Offline:** wymaga internetu do tłumaczenia AI z Claude (oraz dla języków interfejsu bez wbudowanego tłumaczenia); z lokalnym silnikiem Ollama nic nie wychodzi przez internet, ale na tym komputerze musi działać serwer Ollama

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Katalog bezpłatnych narzędzi do tłumaczenia, z wbudowanym tłumaczem AI (Claude), w jednym pliku HTML.

**Na żywo:** https://chiuta.github.io/TranslateHub/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

TranslateHub to pojedyncza strona (`index.html`), która łączy dwie rzeczy:

- wyselekcjonowany katalog 22 bezpłatnych narzędzi do tłumaczenia i lingwistyki (Google Translate, DeepL, Linguee, WordReference, MateCat, OmegaT, LibreTranslate itd.), pogrupowanych na trzech poziomach: *Początkujący*, *Średnio zaawansowani* i *Profesjonaliści*;
- tłumacza AI, który korzysta z API Anthropic (Claude), z kluczem API podanym przez użytkownika.

## Funkcje

- Katalog z kartami dla każdego narzędzia (opis, funkcje, przybliżona liczba języków, przycisk „Open ↗"), z wyszukiwaniem („Search translation tools") i odnośnikami nawigacyjnymi według poziomu.
- Szybkie filtry (chipy) pod obszarem tłumacza, generowane z tagów kart (np. „Open source", „API"); skróty: `/` przenosi fokus na wyszukiwanie, `Esc` je czyści.
- Trzy tryby tłumaczenia AI: **Plain Text**, **Rich Text** (pasek formatowania B / I / U / H1–H3 / listy / tabela; eksport `.html`) i **File Upload**.
- Przesyłanie plików (maks. 2 MB): `.txt`, `.md`, `.html`, `.docx`, `.srt`, `.po`, `.csv`, `.json`; podgląd i pobieranie przetłumaczonego pliku.
- Wybór języka źródłowego (z opcją „Auto-detect") i docelowego, przycisk zamiany (⇄; przy „Auto-detect" używa języka wykrytego w ostatnim tłumaczeniu, co pozwala sprawdzić tłumaczenie przez tłumaczenie zwrotne), wyszukiwanie na liście języków.
- Licznik znaków i słów, przyciski „Clear", „Copy", „↓ .txt".
- Przycisk „Cancel" dla trwającego tłumaczenia.
- Język interfejsu: selektor „EN" na górnym pasku. Wbudowane tłumaczenia dla 20 języków (en, ro, fr, es, de, it, pt, ru, zh-Hans, ja, ar, ko, tr, pl, nl, sv, cs, hu, el, hi); dla pozostałych języków interfejs jest tłumaczony przez API Claude i zapisywany lokalnie w pamięci podręcznej. Teksty kontroli danych osobowych, wskaźnika „what leaves" i historii istnieją w 8 językach (ro, en, fr, it, es, pt, de, hu); w pozostałych 12 wbudowanych językach pojawiają się po angielsku.
- Sekcje prawne/prywatności w aplikacji (RODO, pamięć przeglądarki, przekazywanie podmiotom trzecim).
- **Silnik lokalny: Ollama (opcjonalnie, 2.1.0):** w panelu „Translation engine" nad trybami można przełączyć się z Claude na model działający na własnym komputerze z [Ollama](https://ollama.com/). Wybierz adres (`http://localhost:11434` lub `http://127.0.0.1:11434` - jedyne dwa dozwolone przez CSP) i nazwę modelu, naciśnij „Test connection", aby wyświetlić zainstalowane modele. W tym trybie nie jest potrzebny klucz API ani zgoda przy pierwszym wysłaniu, skanowanie danych osobowych jest pomijane (tekst nie opuszcza komputera), informacja o Anthropic jest zastąpiona informacją, że tekst trafia tylko do Ollama, a tłumaczenia tekstu zwykłego, tekstu sformatowanego, plików i pamięci tłumaczeń używają modelu lokalnego (prompt systemowy + tekst przez `/api/chat`, strumieniowanie dla krótkich tekstów). Tłumaczenie interfejsu i tłumaczenie sekcji Legal/GDPR (przyciski odpytujące API) nadal korzystają z Claude i jego klucza. **Ograniczenia:** jakość zależy od modelu - małe modele tłumaczą gorzej (zwłaszcza rzadkie języki) i mogą dodawać lub pomijać tekst, więc ważne tłumaczenia należy sprawdzać; jeśli przeglądarka zgłasza błąd CORS, Ollama musi zostać uruchomiona z `OLLAMA_ORIGINS` ustawionym na origin tej strony (zob. [Ollama FAQ](https://docs.ollama.com/faq)); niektóre przeglądarki mogą blokować żądania ze strony HTTPS do `http://localhost` (nie testowano); inne porty ani zdalne serwery Ollama nie są dozwolone (wymagałyby zmiany CSP). **Testowano tylko na symulowanym serwerze Ollama** (`tests/ollama.test.mjs`), nie z prawdziwą Ollamą i prawdziwymi modelami - do sprawdzenia.
- **Porównywanie tłumaczeń (2.1.0):** „⚖ Compare" pod wynikiem w trybie tekstu zwykłego otwiera dwie kolumny: A = wyświetlony wynik, B = inne tłumaczenie, które wklejasz (na przykład z DeepL lub Google Translate, których odnośniki są w katalogu) albo które uzyskujesz, tłumacząc ponownie *drugim* silnikiem (Claude ⇄ Ollama; obowiązują zgoda przy pierwszym wysłaniu do Claude i kontrola danych osobowych). Różnice są zaznaczane słowo po słowie (lokalny najdłuższy wspólny podciąg; wielkość liter pomijana; czerwony = tylko w A, zielony = tylko w B) z procentem podobieństwa; do ok. 2500 słów na stronę; teksty są wyświetlane jako tekst, nigdy jako HTML.
- **Już obecne (2.0.0, bez zmian):** pamięć tłumaczeń ze słownikiem i eksportem/importem TMX/XLIFF; ta wersja nie dodaje nowych funkcji pamięci.

## Nowe funkcje (1.1.0)

- **Lokalna kontrola danych osobowych przed „Translate"** (`FFF.pii`), we wszystkich trzech trybach (tekst zwykły, tekst sformatowany, plik): jeśli tekst zawiera adresy e-mail, numery telefonu, IBAN-y, osobiste numery identyfikacyjne (CNP), karty, adresy IP lub klucze, nic nie trafia do `api.anthropic.com`, dopóki nie wybierzesz „Mask the ticked items and continue", „Continue without masking" lub „Cancel". Działa także z Ctrl+Enter. Można ją wyłączyć (preferencja jest zapamiętywana).
- **Wskaźnik „what leaves":** „↗ On "Translate", the text goes to api.anthropic.com", z wyjaśnieniem (twój klucz, przechowywany tylko w karcie). Katalog narzędzi i wyszukiwanie działają lokalnie.
- **Opcjonalna lokalna historia tłumaczeń (domyślnie wyłączona):** tylko rzeczywiste wyniki otrzymane z API; panel „🗂 Translation history" z lokalnym wyszukiwaniem semantycznym (`FFF.search`), ponownym użyciem tekstu źródłowego, kopiowaniem, eksportem Markdown, usuwaniem, skanowaniem/maskowaniem danych osobowych w historii.
- **Zaszyfrowana kopia zapasowa** przez etykietę przejrzystości (`FFF.bundle`). Klucz API pozostaje w `sessionStorage` i **nie** trafia do kopii zapasowej.

### Ograniczenia
- Wykrywanie danych osobowych jest heurystyczne i może coś pominąć; maskowanie zastępuje wartości etykietami, co może zmienić tłumaczenie.
- W trybie „rich text" maskowanie jest stosowane do węzłów tekstowych; formatowanie pozostaje.
- Historia ma limit (200 wpisów / ok. 1,5 M znaków).

**Zestaw FFF.** Z `fff-kit` (wklejonego do `index.html`, bez sieci) używane są moduły `core, label, bundle, pii, search`: etykieta przejrzystości (naciśnij wersję w stopce), eksport/import/usuwanie `.fff.json` z opcjonalnym szyfrowaniem AES-GCM + PBKDF2, lokalne wykrywanie danych osobowych i lokalne wyszukiwanie BM25. Polityka CSP **nie została zmieniona** w porównaniu z poprzednią wersją, poza hashami `sha256` skryptów inline (nowe style są w `<style>`, objętym już obecnym `style-src 'unsafe-inline'`; nie dodano żadnego nowego hosta). Tłumaczenia nowych tekstów na fr/it/es/pt/hu/de są automatyczne i **nie zostały zweryfikowane przez rodzimych użytkowników języka**. Wykrywanie danych osobowych jest heurystyczne: może coś pominąć lub błędnie oznaczyć; nie zastępuje własnej kontroli.

## Instrukcja obsługi

1. Otwórz stronę. Aby korzystać z tłumaczenia AI, w banerze „API key required" wpisz klucz Anthropic w polu „Anthropic API key" i naciśnij „Save key". „Clear" go usuwa; „Get key ↗" otwiera stronę, na której można uzyskać klucz.
2. Wybierz tryb: „✎ Plain Text", „❡ Rich Text" lub „⇪ File Upload".
3. Wybierz język źródłowy (lub „Auto-detect") i język docelowy; ⇄ zamienia je miejscami.
4. Wpisz/wklej tekst (lub przeciągnij plik na obszar „Drop your file here" / kliknij, aby go wybrać).
5. Naciśnij przycisk **Translate** lub `Ctrl+Enter` (`Cmd+Enter` w macOS) w polu tekstowym.
6. Skopiuj wynik („⧉ Copy"), pobierz go („↓ .txt", „↓ .html" lub „↓ Download translated file").
7. Aby zmienić język interfejsu, naciśnij przycisk języka na górnym pasku i wybierz język; wybór jest zapamiętywany.
8. Aby przejrzeć katalog narzędzi, przewiń do „Beginners", „Average users" lub „Professionals" albo użyj wyszukiwania; „Open ↗" otwiera stronę narzędzia w nowej karcie.

## Prywatność i sieć

- **Pamięć lokalna:** `localStorage` — kod języka interfejsu (`translatehub.ui_lang_pref`, `translatehub.ui_lang_name`) oraz tłumaczenia interfejsu w pamięci podręcznej (`translatehub.ui_<code>`). `sessionStorage` — klucz API Anthropic (`th_apikey`), usuwany po zamknięciu karty; tłumaczenie sekcji prawnych/RODO jest również tymczasowo przechowywane w `sessionStorage`, jeśli zażądasz go przez API. Aplikacja nie ustawia plików cookie.
- **Sieć:** aplikacja łączy się z `https://api.anthropic.com/v1/messages` **wyłącznie** wtedy, gdy używasz tłumaczenia AI lub wybierasz język interfejsu bez wbudowanego tłumaczenia. Wprowadzony tekst (lub zawartość pliku) oraz twój klucz są wysyłane do Anthropic; polityka aplikacji wspomina o przechowywaniu danych przez Anthropic do 30 dni. Polityka bezpieczeństwa strony (CSP) zezwala na połączenia tylko z tym hostem (`connect-src https://api.anthropic.com`, `img-src 'self' data:`); `script-src` zezwala tylko na własny skrypt strony, zidentyfikowany hashem SHA-256, bez procedur obsługi inline. Przy opcjonalnym silniku lokalnym (Ollama) CSP zezwala dodatkowo na `http://localhost:11434` i `http://127.0.0.1:11434` (nic więcej).
- **Widoczne ostrzeżenie przed trybem AI:** nad selektorem trybów panel tłumaczenia wyświetla uwagę (EN, RO, FR, ES, DE, IT, PT, HU; pozostałe języki otrzymują ją po angielsku), że tekst lub plik jest wysyłany do Anthropic (USA), z kluczem użytkownika, że nie należy wprowadzać danych osobowych/wrażliwych i że nic nie jest wysyłane przed „Translate". Tekst RODO w aplikacji został dostosowany (nie głosi już, że aplikacja „nie przetwarza danych osobowych").
- Czcionki są osadzone w pliku; parser `.docx` (mammoth.js) jest dołączony lokalnie w `vendor/`.
- Odnośniki w katalogu do stron narzędzi są zwykłymi odnośnikami; żadne żądanie do nich nie jest wysyłane, dopóki ich nie otworzysz.
- Brak analityki i reklam (według noty w aplikacji).

## Uruchamianie lokalne / offline

Pobierz `index.html` (a dla plików `.docx` także folder `vendor/`) i otwórz go w przeglądarce. Katalog narzędzi i interfejs w 20 wbudowanych językach działają bez internetu; tłumaczenie AI wymaga połączenia z internetem i klucza API Anthropic.

## Historia / Dziennik zmian

### 2.1.0 — 2026-10-27
- Opcjonalny lokalny silnik tłumaczenia (Ollama) z panelem ustawień, testem połączenia i czytelnymi komunikatami; CSP zezwala teraz także na `http://localhost:11434` i `http://127.0.0.1:11434` (tylko te).
- Nowy panel „Compare": różnice na poziomie słów między wyświetlonym tłumaczeniem a innym (wklejonym lub z drugiego silnika).
- Odnotowano, że pamięć tłumaczeń i słownik już istnieją. Testy: `tests/ollama.test.mjs` (53 kontrole, symulowana Ollama i API; nie testowano z prawdziwą Ollamą).
- Teksty w 8 językach (fr/it/es/pt/de/hu są automatyczne, bez weryfikacji przez rodzimych użytkowników).

### 2.0.0 — 2026-10-26

- **Lokalna pamięć tłumaczeń** (opcjonalna, domyślnie wyłączona; pole wyboru „Translation memory" obok opcji historii): tekst zwykły i pliki `txt`/`md`/`docx` są dzielone na zdania; segmenty już przetłumaczone (dokładne dopasowanie, dla pary języków) są ponownie używane w przeglądarce, a do tłumacza AI wysyłane są tylko nowe segmenty, w ponumerowanych partiach (segment brakujący w odpowiedzi jest ponawiany osobno).
- Przycisk „Memory & glossary": wyszukiwanie, edycja i usuwanie wpisów; **słownik** dla bieżącej pary (obecne terminy są dodawane do instrukcji wysyłanych do AI, a odstępstwa są potem zaznaczane); **eksport/import TMX 1.4 i XLIFF 1.2/2.0**. Pamięć znajduje się w `localStorage` (`translatehub.tm`, `translatehub.tm.gl`), do 4000 segmentów (najrzadziej używane wpisy są usuwane jako pierwsze).
- Ograniczenia: wymaga jawnego języka źródłowego (nie Auto-detect); nie dotyczy trybu Rich Text ani plików html/srt/po/csv/json; brak dopasowania rozmytego.

### 1.3.10 — 2026-10-23

- Dostępność: na ekranach dotykowych (`pointer:coarse`) odnośniki nawigacyjne, chipy tagów, odnośniki do narzędzi oraz przyciski języka, kopiowania, czyszczenia i historii mają co najmniej 44 px. Bez zmian na komputerach stacjonarnych.
- Bezpieczeństwo (obrona w głąb): sanitizer przetłumaczonego tekstu Legal & GDPR usuwa teraz także `<noscript>` i `<template>`.

### 1.3.9 — 2026-10-23

- Klucze pamięci lokalnej używają teraz prefiksu `translatehub.` (`FFF.store.migrate` przy starcie, przed jakimkolwiek odczytem): istniejące dane są zachowywane automatycznie, a stare kopie zapasowe `.fff.json` można nadal importować.

### 1.3.7 — 2026-10-22
- fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu; poprawiono obszary dotykowe/tekst

### 1.3.6 — 2026-10-22
- Dostępność: wyraźny wskaźnik fokusu na panelu tekstu źródłowego, selektorach języków i pozostałych polach wprowadzania (kontrast co najmniej 3:1).

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem.

### 1.3.4 — 2026-10-22
- Brak klucza API, brak żądania: naciśnięcie Translate bez klucza nie wywołuje już api.anthropic.com (bez preflight, bez ponowień) i od razu pokazuje pasek klucza oraz komunikat.
- Zgoda przy pierwszym wysłaniu: okno wyjaśnia, że tekst trafia do api.anthropic.com z twoim własnym kluczem; nic nie jest wysyłane, dopóki nie potwierdzisz.
- Opcjonalne, walidowane pole modelu obok klucza; alert()/confirm() przy dużych danych wejściowych zastąpiono oknami dialogowymi i toastami na stronie.
- Mobilne: brak tekstu poniżej 12 px i obszary dotykowe co najmniej 24 px (WCAG 2.5.8).

### 1.3.3 — 2026-10-22
- Nazwy języków w selektorze języka interfejsu są teraz zlokalizowane (egzonimy w bieżącym języku interfejsu, wyszukiwalne także po nazwie angielskiej i endonimie); dwa pozostałe nagłówki (IATE, Glossary & TM resources), aria-label „Legal sections" i podpowiedź Ctrl+Enter są przetłumaczone. Teksty prawne generowane na żądanie pozostają w postaci zwróconej przez API.

### 1.3.2 — 2026-10-22
- Poprawki tłumaczeń: tytuł strony i meta tagi podążają za językiem interfejsu; komunikaty, toasty, tekst postępu, nazwy języków, chipy tagów i baner klucza API są przetłumaczone; licznik #char-count nie znika już po zmianie języka. Teksty prawne i nazwy produktów celowo pozostają po angielsku.

### 19 października 2026 — wersja 1.3.1
- Kontrola danych osobowych przed „Translate", wskaźnik „what leaves" i opcjonalna historia lokalna (zob. 1.1.0) są obecne w bieżącej wersji: zostały usunięte przez pomyłkę we wcześniejszym porządkowaniu i zaimplementowane ponownie (1.3.0) z tym samym zachowaniem i nowymi testami. Opisy kart narzędzi oraz komunikaty alertów/potwierdzeń są przetłumaczone na 8 języków (ro, en, fr, it, es, pt, de, hu).

### 14 października 2026 — wersja 1.1.0
- Lokalna kontrola danych osobowych przed wysłaniem, wskaźnik „what leaves", opcjonalna przeszukiwalna historia lokalna, zaszyfrowana kopia zapasowa `.fff.json`, etykieta przejrzystości; testy w `tests/fff-r8.test.mjs`.

### 12 października 2026 — wersja 1.0.0
- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji

### 11 października 2026 (trzecie przejście)
- Przycisk ⇄ działa także ze źródłem „Auto-detect": używa języka wykrytego w ostatnim tłumaczeniu (odznaka „Detected: …"), więc tłumaczenie zwrotne w celu sprawdzenia to jedno kliknięcie; w przeciwnym razie komunikat wyjaśnia, co zrobić. Zweryfikowano na symulowanej odpowiedzi API (bez sieci). CSP: hash przeliczony ponownie.

### 11 października 2026 (drugie przejście)
- Katalog: szybkie filtry według tagów (generowane automatycznie z kart, bez nowych danych) i skróty klawiszowe wyszukiwania (`/`, `Esc`); przycisk Translate pokazuje `Ctrl+Enter` jako swój tytuł. CSP: hash skryptu przeliczony ponownie.

### 11 października 2026
- Dostępność: zawartość strony (w tym obszar tłumacza) jest teraz objęta `<main>`, a widżet wsparcia ma rolę landmarku; axe-core zgłasza 0 naruszeń przy 1280 i 360 px.
- Bezpieczeństwo: wbudowane procedury `onclick` zastąpiono procedurą delegowaną, a CSP zezwala wyłącznie na własny skrypt strony według hasha SHA-256 (bez `'unsafe-inline'` w `script-src`).
- Bez klucza API błąd „Failed to fetch" jest zastąpiony wyraźnym komunikatem, a baner „API key required" jest wyświetlany i otrzymuje fokus.
- Etykieta „100% Free to use" zmieniła się na „Free directory" (we wszystkich 20 językach): katalog jest bezpłatny, ale tłumaczenie AI korzysta z własnego klucza API użytkownika, opłacanego przez użytkownika.
- Dane zaktualizowane: Google Translate 249 języków, DeepL 120 języków; usunięto limit DeepL „3 dokumenty/miesiąc" (nie dało się go potwierdzić). Teksty „Last updated" w sekcjach prawnych: październik 2026.

**Źródła sprawdzone 11.10.2026:** Wikipedia — Google Translate (249 języków, wrzesień 2026); Wikipedia — DeepL Translator (120 języków, lipiec 2026).

## Licencja

MIT — zob. plik LICENSE

## Audyt

Audyt: 2026-10-10 (zrewidowany 2026-10-11) — opisy w README odpowiadają kodowi (jedyny kontaktowany host: `api.anthropic.com`, wyłącznie dla tłumaczenia AI / dla tłumaczenia interfejsu na języki bez wbudowanego tłumaczenia). Drobne poprawki dostępności (kontrast, fokus). Tłumaczenie maszynowe może zawierać błędy; nie używaj go bez sprawdzenia w przypadku dokumentów urzędowych ani dokumentów z wrażliwymi danymi osobowymi.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Podsumowanie

TranslateHub to jednoplikowa strona HTML z wyselekcjonowanym katalogiem 22 bezpłatnych narzędzi do tłumaczenia oraz tłumaczem AI (tekst zwykły, tekst sformatowany, przesyłanie plików w 8 formatach), który wywołuje API Anthropic z własnym kluczem użytkownika, przechowywanym w sessionStorage. Interfejs ma 20 wbudowanych języków. Jedyny kontaktowany host to api.anthropic.com, i to tylko przy korzystaniu z funkcji AI. Licencja MIT.
