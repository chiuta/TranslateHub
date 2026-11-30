# TranslateHub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní · **Offline:** pro AI překlad pomocí Claude (a pro jazyky rozhraní bez vestavěného překladu) potřebuje internet; s lokálním enginem Ollama nic nejde přes internet, ale na tomto počítači musí běžet server Ollama

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Adresář bezplatných překladatelských nástrojů s vestavěným AI překladačem (Claude) v jediném souboru HTML.

**Živě:** https://chiuta.github.io/TranslateHub/

![Snímek obrazovky](screenshot.en.png)

## Co to je

TranslateHub je jediná stránka (`index.html`), která spojuje dvě věci:

- pečlivě vybraný adresář 22 bezplatných nástrojů pro překlad a lingvistiku (Google Translate, DeepL, Linguee, WordReference, MateCat, OmegaT, LibreTranslate atd.), seskupených do tří úrovní: *Začátečníci*, *Středně pokročilí* a *Profesionálové*;
- AI překladač, který používá API Anthropic (Claude), s klíčem API dodaným uživatelem.

## Funkce

- Adresář s kartami pro každý nástroj (popis, funkce, přibližný počet jazyků, tlačítko „Otevřít ↗"), s vyhledáváním („Hledat překladatelské nástroje") a navigačními odkazy podle úrovní.
- Rychlé filtry (čipy) pod oblastí překladače, generované ze štítků karet (např. „Open source", „API"); zkratky: `/` přesune fokus na vyhledávání, `Esc` ho vymaže.
- Tři režimy AI překladu: **Prostý text**, **Formátovaný text** (lišta formátování B / I / U / H1–H3 / seznamy / tabulka; export do `.html`) a **Nahrání souboru**.
- Nahrání souboru (max. 2 MB): `.txt`, `.md`, `.html`, `.docx`, `.srt`, `.po`, `.csv`, `.json`; náhled a stažení přeloženého souboru.
- Výběr zdrojového jazyka (s „Automatickou detekcí") a cílového jazyka, tlačítko pro prohození (⇄; s „Automatickou detekcí" použije jazyk zjištěný při posledním překladu, což umožňuje kontrolu zpětným překladem), vyhledávání v seznamu jazyků.
- Počítadlo znaků a slov, tlačítka „Vymazat", „Kopírovat", „↓ .txt".
- Tlačítko „Zrušit" pro probíhající překlad.
- Jazyk rozhraní: volič „EN" v horní liště. Vestavěné překlady pro 20 jazyků (en, ro, fr, es, de, it, pt, ru, zh-Hans, ja, ar, ko, tr, pl, nl, sv, cs, hu, el, hi); pro ostatní jazyky se rozhraní překládá přes API Claude a ukládá se lokálně. Texty kontroly osobních údajů, ukazatele „co odchází" a historie existují v 8 jazycích (ro, en, fr, it, es, pt, de, hu); v ostatních 12 vestavěných jazycích se zobrazují anglicky.
- Právní sekce/sekce o soukromí v aplikaci (GDPR, úložiště prohlížeče, předávání třetím stranám).
- **Lokální engine: Ollama (volitelný, 2.1.0):** v panelu „Překladatelský engine" nad režimy můžete přepnout z Claude na model běžící na vašem vlastním počítači pomocí [Ollama](https://ollama.com/). Zvolte adresu (`http://localhost:11434` nebo `http://127.0.0.1:11434` - jediné dvě, které CSP povoluje) a název modelu, stiskem „Otestovat připojení" zobrazíte nainstalované modely. V tomto režimu není potřeba klíč API ani souhlas při prvním odeslání, kontrola osobních údajů se přeskakuje (text neopouští váš počítač), upozornění na Anthropic je nahrazeno upozorněním, že text jde pouze do Ollamy, a překlady prostého textu, formátovaného textu, souborů i překladové paměti používají lokální model (systémový prompt + text přes `/api/chat`, streamování u krátkých textů). Překlad jazyka rozhraní a překlad právních textů/GDPR (tlačítka, která volají API) stále používají Claude a jeho klíč. **Omezení:** kvalita závisí na modelu - malé modely překládají hůře (zejména vzácné jazyky) a mohou text přidat nebo vynechat, proto důležité překlady zkontrolujte; pokud prohlížeč hlásí chybu CORS, musí být Ollama spuštěna s proměnnou `OLLAMA_ORIGINS` nastavenou na původ (origin) této stránky (viz [Ollama FAQ](https://docs.ollama.com/faq)); některé prohlížeče mohou blokovat požadavky ze stránky HTTPS na `http://localhost` (netestováno); jiné porty nebo vzdálené servery Ollama nejsou povoleny (vyžadovaly by změnu CSP). **Testováno pouze proti simulovanému serveru Ollama** (`tests/ollama.test.mjs`), nikoli se skutečnou Ollamou a skutečnými modely - je třeba ověřit.
- **Porovnání překladů (2.1.0):** „⚖ Porovnat" pod výsledkem prostého textu otevře dva sloupce: A = zobrazený výsledek, B = jiný překlad, který vložíte (například z DeepL nebo Google Translate, jejichž odkazy jsou v adresáři) nebo který získáte opětovným překladem *druhým* enginem (Claude ⇄ Ollama; platí souhlas Claude při prvním odeslání a kontrola osobních údajů). Rozdíly jsou označeny slovo po slovu (lokální nejdelší společná podposloupnost; velikost písmen se ignoruje; červeně = jen v A, zeleně = jen v B) s procentem podobnosti; až přibližně 2500 slov na stranu; texty se zobrazují jako text, nikdy jako HTML.
- **Již přítomno (2.0.0, beze změny):** překladová paměť s glosářem a export/import TMX/XLIFF; tato verze nepřidává žádné nové funkce paměti.

## Nové funkce (1.1.0)

- **Lokální kontrola osobních údajů před „Přeložit"** (`FFF.pii`) ve všech třech režimech (prostý text, formátovaný text, soubor): pokud text obsahuje e-maily, telefonní čísla, IBAN, osobní identifikační čísla (CNP), karty, IP adresy nebo klíče, nic neodejde na `api.anthropic.com`, dokud nezvolíte „Zakrýt zaškrtnuté a pokračovat", „Pokračovat bez zakrytí" nebo „Zrušit". Funguje i s Ctrl+Enter. Lze ji vypnout (předvolba se uchová).
- **Ukazatel „co odchází":** „↗ Po „Přeložit" jde text na api.anthropic.com" s vysvětlením (váš klíč, uchovávaný pouze v kartě). Adresář nástrojů a vyhledávání běží lokálně.
- **Volitelná lokální historie překladů (ve výchozím stavu vypnutá):** pouze skutečné výsledky přijaté z API; panel „🗂 Historie překladů" s lokálním sémantickým vyhledáváním (`FFF.search`), opětovným použitím zdrojového textu, kopírováním, exportem do Markdownu, mazáním, skenováním/zakrýváním osobních údajů v historii.
- **Šifrovaná záloha** přes štítek transparentnosti (`FFF.bundle`). Klíč API zůstává v `sessionStorage` a do zálohy **nejde**.

### Omezení
- Detekce osobních údajů je heuristická a může něco minout; zakrytí nahrazuje hodnoty štítky, což může změnit překlad.
- V režimu „formátovaný text" se zakrytí aplikuje na textové uzly; formátování zůstává.
- Historie má strop (200 záznamů / ~1,5 M znaků).

**Sada FFF.** Ze `fff-kit` (vložené do `index.html`, bez sítě) se používají moduly `core, label, bundle, pii, search`: štítek transparentnosti (stiskněte verzi v patičce), export/import/mazání `.fff.json` s volitelným šifrováním AES-GCM + PBKDF2, lokální detekce osobních údajů a lokální vyhledávání BM25. Politika CSP **nebyla změněna** oproti předchozí verzi kromě hashů `sha256` vložených skriptů (nové styly jsou v `<style>`, kryté již přítomným `style-src 'unsafe-inline'`; nebyl přidán žádný nový hostitel). Překlady nových textů do fr/it/es/pt/hu/de jsou automatické a **nebyly ověřeny rodilými mluvčími**. Detekce osobních údajů je heuristická: může něco minout nebo chybně označit; nenahrazuje vaši vlastní kontrolu.

## Uživatelská příručka

1. Otevřete stránku. Pro AI překlad zadejte v pruhu „Vyžadován klíč API" klíč Anthropic do pole „Klíč API Anthropic" a stiskněte „Uložit klíč". „Vymazat" ho smaže; „Získat klíč ↗" otevře stránku pro získání klíče.
2. Zvolte režim: „✎ Prostý text", „❡ Formátovaný text" nebo „⇪ Nahrání souboru".
3. Zvolte zdrojový jazyk (nebo „Automatická detekce") a cílový jazyk; ⇄ je prohodí.
4. Napište/vložte text (nebo přetáhněte soubor do oblasti „Přetáhněte sem svůj soubor" / klikněte pro výběr).
5. Stiskněte tlačítko **Přeložit** nebo `Ctrl+Enter` (`Cmd+Enter` v macOS) v textovém poli.
6. Zkopírujte výsledek („⧉ Kopírovat"), stáhněte ho („↓ .txt", „↓ .html" nebo „↓ Stáhnout přeložený soubor").
7. Pro změnu jazyka rozhraní stiskněte tlačítko jazyka v horní liště a zvolte jazyk; volba se zapamatuje.
8. K adresáři nástrojů se dostanete posunem na „Začátečníci", „Běžní uživatelé" nebo „Profesionálové" nebo pomocí vyhledávání; „Otevřít ↗" otevře web nástroje v nové kartě.

## Soukromí a síť

- **Lokální úložiště:** `localStorage` — kód jazyka rozhraní (`translatehub.ui_lang_pref`, `translatehub.ui_lang_name`) a překlady rozhraní uložené v mezipaměti (`translatehub.ui_<code>`). `sessionStorage` — klíč API Anthropic (`th_apikey`), smazaný po zavření karty; překlad právních sekcí/GDPR se rovněž dočasně uchovává v `sessionStorage`, pokud o něj požádáte přes API. Aplikace nenastavuje žádné cookies.
- **Síť:** aplikace kontaktuje `https://api.anthropic.com/v1/messages` **pouze** když použijete AI překlad nebo zvolíte jazyk rozhraní bez vestavěného překladu. Text, který zadáte (nebo obsah souboru), a váš klíč se odesílají společnosti Anthropic; zásady aplikace uvádějí, že Anthropic uchovává data až 30 dní. Bezpečnostní politika stránky (CSP) povoluje připojení pouze k tomuto hostiteli (`connect-src https://api.anthropic.com`, `img-src 'self' data:`); `script-src` povoluje pouze vlastní skript stránky, identifikovaný hashem SHA-256, bez inline obslužných rutin. S volitelným lokálním enginem (Ollama) CSP povoluje také `http://localhost:11434` a `http://127.0.0.1:11434` (nic dalšího).
- **Viditelné upozornění před režimem AI:** nad voličem režimu zobrazuje překladatelský panel poznámku (EN, RO, FR, ES, DE, IT, PT, HU; ostatní jazyky ji mají anglicky), že text nebo soubor se odesílá společnosti Anthropic (USA) s klíčem uživatele, že se nemají zadávat osobní/citlivé údaje a že se před „Přeložit" nic neodesílá. Text GDPR v aplikaci byl sladěn (již neuvádí, že aplikace „nezpracovává osobní údaje").
- Písma jsou vložena v souboru; parser `.docx` (mammoth.js) je lokálně součástí `vendor/`.
- Odkazy v adresáři na weby nástrojů jsou obyčejné odkazy; dokud je neotevřete, nejde na ně žádný požadavek.
- Žádná analytika a žádné reklamy (podle poznámky v aplikaci).

## Spuštění lokálně / offline

Stáhněte `index.html` (a pro soubory `.docx` složku `vendor/`) a otevřete jej v prohlížeči. Adresář nástrojů a rozhraní ve 20 vestavěných jazycích fungují bez internetu; AI překlad vyžaduje připojení k internetu a klíč API Anthropic.

## Historie / Seznam změn

### 2.1.0 — 2026-10-27
- Volitelný lokální překladatelský engine (Ollama) s panelem nastavení, testem připojení a jasnými upozorněními; CSP nyní povoluje také `http://localhost:11434` a `http://127.0.0.1:11434` (jen tyto).
- Nový panel „Porovnat": rozdíly na úrovni slov mezi zobrazeným překladem a jiným (vloženým nebo z druhého enginu).
- Poznamenáno, že překladová paměť a glosář již existují. Testy: `tests/ollama.test.mjs` (53 kontrol, simulovaná Ollama a API; netestováno se skutečnou Ollamou).
- Texty v 8 jazycích (fr/it/es/pt/de/hu jsou automatické, bez ověření rodilými mluvčími).

### 2.0.0 — 2026-10-26

- **Lokální překladová paměť** (volitelná, ve výchozím stavu vypnutá; zaškrtávací pole „Překladová paměť" vedle voleb historie): prostý text a soubory `txt`/`md`/`docx` se dělí na věty; již přeložené segmenty (přesná shoda, podle jazykového páru) se znovu používají v prohlížeči a AI překladači se posílají jen nové segmenty, v číslovaných dávkách (segment chybějící v odpovědi se vyžádá znovu samostatně).
- Tlačítko „Paměť a glosář": vyhledávání, úpravy a mazání záznamů; **glosář** pro aktuální pár (přítomné termíny se přidají do instrukcí posílaných AI a odchylky se následně označí); **export/import TMX 1.4 a XLIFF 1.2/2.0**. Paměť je v `localStorage` (`translatehub.tm`, `translatehub.tm.gl`), až 4000 segmentů (nejméně používané záznamy se zahazují jako první).
- Omezení: vyžaduje explicitní zdrojový jazyk (ne Automatická detekce); neplatí pro režim Formátovaný text ani pro soubory html/srt/po/csv/json; žádná přibližná shoda.

### 1.3.10 — 2026-10-23

- Přístupnost: na dotykových obrazovkách (`pointer:coarse`) mají navigační odkazy, čipy štítků, odkazy nástrojů a tlačítka jazyka, kopírování, vymazání a historie alespoň 44 px. Na desktopu beze změny.
- Zabezpečení (obrana do hloubky): sanitizér přeloženého právního textu/GDPR nyní odstraňuje i `<noscript>` a `<template>`.

### 1.3.9 — 2026-10-23

- Klíče lokálního úložiště nyní používají předponu `translatehub.` (`FFF.store.migrate` při spuštění, před jakýmkoli čtením): stávající data se zachovají automaticky a staré zálohy `.fff.json` lze stále importovat.

### 1.3.7 — 2026-10-22
- fff-kit 1.1.4: dotykové cíle a minimální velikost textu; opraveny dotykové cíle/text

### 1.3.6 — 2026-10-22
- Přístupnost: zřetelný fokusový rámeček na panelu zdrojového textu, volicích jazyků a dalších vstupních polích (kontrast alespoň 3:1).

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu.

### 1.3.4 — 2026-10-22
- Žádný klíč API, žádný požadavek: stisk Přeložit bez klíče již nevolá api.anthropic.com (žádný preflight, žádné opakování) a okamžitě zobrazí lištu klíče spolu se zprávou.
- Souhlas při prvním odeslání: dialog vysvětlí, že text jde na api.anthropic.com s vaším vlastním klíčem; nic se neodešle, dokud nepotvrdíte.
- Volitelné, validované pole modelu vedle klíče; alert()/confirm() u velkých vstupů byly nahrazeny dialogy a upozorněními na stránce.
- Mobil: žádný text pod 12 px a dotykové cíle alespoň 24 px (WCAG 2.5.8).

### 1.3.3 — 2026-10-22
- Názvy jazyků ve výběru jazyka rozhraní jsou nyní lokalizované (exonyma v aktuálním jazyce rozhraní, vyhledatelná i podle anglického názvu a endonyma); zbývající dva nadpisy (IATE, Glossary & TM resources), aria-label „Legal sections" a nápověda Ctrl+Enter jsou přeloženy. Právní texty generované na požádání zůstávají tak, jak je vrátí API.

### 1.3.2 — 2026-10-22
- Opravy překladů: titulek stránky a meta značky sledují jazyk rozhraní; zprávy, oznámení, text průběhu, názvy jazyků, čipy štítků a pruh klíče API jsou přeloženy; počítadlo #char-count již po přepnutí jazyka nezmizí. Právní texty a názvy produktů záměrně zůstávají anglicky.

### 19. října 2026 — verze 1.3.1
- Kontrola osobních údajů před „Přeložit", ukazatel „co odchází" a volitelná lokální historie (viz 1.1.0) jsou v aktuální verzi přítomny: byly omylem odstraněny při dřívějším úklidu a znovu implementovány (1.3.0) se stejným chováním a novými testy. Popisy karet nástrojů a hlášení upozornění/potvrzení jsou přeloženy do 8 jazyků (ro, en, fr, it, es, pt, de, hu).

### 14. října 2026 — verze 1.1.0
- Lokální kontrola osobních údajů před odesláním, ukazatel „co odchází", volitelná prohledávatelná lokální historie, šifrovaná záloha `.fff.json`, štítek transparentnosti; testy v `tests/fff-r8.test.mjs`.

### 12. října 2026 — verze 1.0.0
- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci

### 11. října 2026 (třetí průchod)
- Tlačítko ⇄ funguje i se zdrojem „Automatická detekce": použije jazyk zjištěný při posledním překladu (odznak „Zjištěno: …"), takže zpětný překlad pro kontrolu je jediné kliknutí; jinak zpráva vysvětlí, co dělat. Ověřeno simulovanou odpovědí API (bez sítě). CSP: hash přepočítán.

### 11. října 2026 (druhý průchod)
- Adresář: rychlé filtry podle štítků (generované automaticky z karet, bez nových dat) a klávesové zkratky pro vyhledávání (`/`, `Esc`); tlačítko Přeložit zobrazuje `Ctrl+Enter` jako titulek. CSP: hash skriptu přepočítán.

### 11. října 2026
- Přístupnost: obsah stránky (včetně oblasti překladače) je nyní obalen v `<main>` a widget podpory má roli orientačního bodu; axe-core hlásí 0 porušení při 1280 a 360 px.
- Zabezpečení: inline obslužné rutiny `onclick` byly nahrazeny delegovanou rutinou a CSP povoluje pouze vlastní skript stránky podle hashe SHA-256 (žádné `'unsafe-inline'` v `script-src`).
- Bez klíče API je chyba „Failed to fetch" nahrazena explicitní zprávou a pruh „Vyžadován klíč API" se zobrazí a získá fokus.
- Štítek „100% zdarma" se změnil na „Bezplatný adresář" (ve všech 20 jazycích): adresář je zdarma, ale AI překlad používá vlastní klíč API uživatele, který uživatel platí.
- Aktualizovaná data: Google Translate 249 jazyků, DeepL 120 jazyků; limit DeepL „3 dokumenty/měsíc" odstraněn (nešlo jej potvrdit). Texty „Naposledy aktualizováno" v právních sekcích: říjen 2026.

**Zdroje ověřené 11. 10. 2026:** Wikipedia — Google Translate (249 jazyků, září 2026); Wikipedia — DeepL Translator (120 jazyků, červenec 2026).

## Licence

MIT — viz soubor LICENSE

## Audit

Audit: 2026-10-10 (revidováno 2026-10-11) — popisy v README odpovídají kódu (jediný kontaktovaný hostitel: `api.anthropic.com`, pouze pro AI překlad / pro překlad rozhraní do jazyků bez vestavěného překladu). Drobné opravy přístupnosti (kontrast, fokus). Strojový překlad může obsahovat chyby; nepoužívejte jej bez kontroly pro úřední dokumenty ani dokumenty s citlivými osobními údaji.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Shrnutí

TranslateHub je jednosouborová stránka HTML s pečlivě vybraným adresářem 22 bezplatných překladatelských nástrojů a AI překladačem (prostý text, formátovaný text, nahrání souboru pro 8 formátů), který volá API Anthropic s vlastním klíčem uživatele, uloženým v sessionStorage. Rozhraní se dodává s 20 vestavěnými jazyky. Jediný kontaktovaný hostitel je api.anthropic.com, a to jen při použití funkcí AI. Licence MIT.
