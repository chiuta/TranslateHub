# TranslateHub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** na AI preklad pomocou Claude (a pre jazyky rozhrania bez vstavaného prekladu) potrebuje internet; s lokálnym nástrojom Ollama nič neodchádza cez internet, ale na tomto počítači musí bežať server Ollama

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Adresár bezplatných prekladateľských nástrojov so zabudovaným AI prekladačom (Claude) v jedinom súbore HTML.

**Naživo:** https://chiuta.github.io/TranslateHub/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

TranslateHub je jedna stránka (`index.html`), ktorá spája dve veci:

- starostlivo vybraný adresár 22 bezplatných nástrojov na preklad a lingvistiku (Google Translate, DeepL, Linguee, WordReference, MateCat, OmegaT, LibreTranslate atď.), zoskupených do troch úrovní: *Začiatočníci*, *Stredne pokročilí* a *Profesionáli*;
- AI prekladač, ktorý používa API Anthropic (Claude) s kľúčom API poskytnutým používateľom.

## Funkcie

- Adresár s kartami pre každý nástroj (popis, funkcie, približný počet jazykov, tlačidlo „Otvoriť ↗“) s vyhľadávaním („Hľadať prekladateľské nástroje“) a navigačnými odkazmi podľa úrovne.
- Rýchle filtre (čipy) pod oblasťou prekladača, generované zo značiek kariet (napr. „Open source“, „API“); skratky: `/` presunie fokus na vyhľadávanie, `Esc` ho vymaže.
- Tri režimy AI prekladu: **Obyčajný text**, **Formátovaný text** (lišta formátovania B / I / U / H1–H3 / zoznamy / tabuľka; export `.html`) a **Nahratie súboru**.
- Nahratie súboru (max. 2 MB): `.txt`, `.md`, `.html`, `.docx`, `.srt`, `.po`, `.csv`, `.json`; náhľad a stiahnutie preloženého súboru.
- Výber zdrojového jazyka (s možnosťou „Automatická detekcia“) a cieľového jazyka, tlačidlo na výmenu (⇄; pri „Automatickej detekcii“ použije jazyk zistený pri poslednom preklade, čo umožňuje kontrolu spätným prekladom), vyhľadávanie v zozname jazykov.
- Počítadlo znakov a slov, tlačidlá „Vymazať“, „Kopírovať“, „↓ .txt“.
- Tlačidlo „Zrušiť“ pre prebiehajúci preklad.
- Jazyk rozhrania: výber „EN“ v hornej lište. Vstavané preklady pre 20 jazykov (en, ro, fr, es, de, it, pt, ru, zh-Hans, ja, ar, ko, tr, pl, nl, sv, cs, hu, el, hi); pre ostatné jazyky sa rozhranie prekladá cez Claude API a ukladá sa lokálne do vyrovnávacej pamäte. Texty kontroly osobných údajov, indikátora „čo odchádza“ a histórie existujú v 8 jazykoch (ro, en, fr, it, es, pt, de, hu); v ostatných 12 vstavaných jazykoch sa zobrazujú po anglicky.
- Právne sekcie/sekcie o súkromí v aplikácii (GDPR, úložisko prehliadača, prenosy tretím stranám).
- **Lokálny nástroj: Ollama (voliteľné, 2.1.0):** v paneli „Prekladací nástroj“ nad režimami môžete prepnúť z Claude na model bežiaci na vašom vlastnom počítači s [Ollama](https://ollama.com/). Vyberte adresu (`http://localhost:11434` alebo `http://127.0.0.1:11434` – jediné dve, ktoré CSP povoľuje) a názov modelu, stlačením „Otestovať pripojenie“ zobrazíte nainštalované modely. V tomto režime nie je potrebný kľúč API ani súhlas pri prvom odoslaní, kontrola osobných údajov sa preskakuje (text neopúšťa váš počítač), upozornenie o Anthropic sa nahrádza upozornením, že text ide len do Ollamy, a preklady obyčajného textu, formátovaného textu, súborov a prekladovej pamäte využívajú lokálny model (systémový prompt + text cez `/api/chat`, streamovanie pre krátke texty). Preklad jazyka rozhrania a preklad Legal/GDPR (tlačidlá, ktoré volajú API) stále používajú Claude a jeho kľúč. **Obmedzenia:** kvalita závisí od modelu – malé modely prekladajú horšie (najmä zriedkavé jazyky) a môžu text pridať alebo vynechať, preto dôležité preklady skontrolujte; ak prehliadač ohlási chybu CORS, Ollama sa musí spustiť s `OLLAMA_ORIGINS` nastaveným na pôvod (origin) tejto stránky (pozri [Ollama FAQ](https://docs.ollama.com/faq)); niektoré prehliadače môžu blokovať požiadavky zo stránky HTTPS na `http://localhost` (netestované); iné porty alebo vzdialené servery Ollama nie sú povolené (vyžadovali by zmenu CSP). **Testované len voči simulovanému serveru Ollama** (`tests/ollama.test.mjs`), nie so skutočnou Ollamou a reálnymi modelmi – treba overiť.
- **Porovnanie prekladov (2.1.0):** „⚖ Porovnať“ pod výsledkom obyčajného textu otvorí dva stĺpce: A = zobrazený výsledok, B = iný preklad, ktorý vložíte (napríklad z DeepL alebo Google Translate, ktorých odkazy sú v adresári) alebo ktorý získate opätovným prekladom *druhým* nástrojom (Claude ⇄ Ollama; platí súhlas Claude pri prvom odoslaní a kontrola osobných údajov). Rozdiely sú označené slovo po slove (lokálna najdlhšia spoločná podpostupnosť; veľkosť písmen sa ignoruje; červená = len v A, zelená = len v B) s percentom podobnosti; do približne 2500 slov na stranu; texty sa zobrazujú ako text, nikdy ako HTML.
- **Už existuje (2.0.0, nezmenené):** prekladová pamäť so slovníkom a export/import TMX/XLIFF; táto verzia nepridáva žiadne nové funkcie pamäte.

## Nové funkcie (1.1.0)

- **Lokálna kontrola osobných údajov pred „Preložiť“** (`FFF.pii`) vo všetkých troch režimoch (obyčajný text, formátovaný text, súbor): ak text obsahuje e-maily, telefónne čísla, IBAN, osobné identifikačné čísla (CNP), karty, IP adresy alebo kľúče, nič neodíde na `api.anthropic.com`, kým nezvolíte „Zamaskovať označené a pokračovať“, „Pokračovať bez maskovania“ alebo „Zrušiť“. Funguje aj s Ctrl+Enter. Dá sa vypnúť (nastavenie sa zachová).
- **Indikátor „čo odchádza“:** „↗ Pri „Preložiť“ text odíde na api.anthropic.com“ s vysvetlením (váš kľúč, uložený len v karte). Adresár nástrojov a vyhľadávanie bežia lokálne.
- **Voliteľná lokálna história prekladov (predvolene vypnutá):** iba skutočné výsledky prijaté z API; panel „🗂 História prekladov“ s lokálnym sémantickým vyhľadávaním (`FFF.search`), opätovným použitím zdrojového textu, kopírovaním, exportom do Markdownu, mazaním, skenovaním/maskovaním osobných údajov v histórii.
- **Šifrovaná záloha** cez štítok transparentnosti (`FFF.bundle`). Kľúč API zostáva v `sessionStorage` a **nejde** do zálohy.

### Obmedzenia
- Detekcia osobných údajov je heuristická a môže niečo prehliadnuť; maskovanie nahrádza hodnoty štítkami, čo môže zmeniť preklad.
- V režime „formátovaný text“ sa maskovanie uplatňuje na textové uzly; formátovanie zostáva.
- História má limit (200 záznamov / ~1,5 M znakov).

**Súprava FFF.** Z `fff-kit` (vložený do `index.html`, bez siete) sa používajú moduly `core, label, bundle, pii, search`: štítok transparentnosti (stlačte verziu v päte), export/import/mazanie `.fff.json` s voliteľným šifrovaním AES-GCM + PBKDF2, lokálna detekcia osobných údajov a lokálne vyhľadávanie BM25. Politika CSP **nebola zmenená** oproti predchádzajúcej verzii okrem hashov `sha256` inline skriptov (nové štýly sú v `<style>`, pokryté už existujúcim `style-src 'unsafe-inline'`; nepridal sa žiadny nový hostiteľ). Preklady nových textov do fr/it/es/pt/hu/de sú automatické a **neoverili ich rodení hovoriaci**. Detekcia osobných údajov je heuristická: môže niečo prehliadnuť alebo chybne označiť; nenahrádza vašu vlastnú kontrolu.

## Používateľská príručka

1. Otvorte stránku. Na AI preklad zadajte v bannery „Vyžaduje sa kľúč API“ kľúč Anthropic do poľa „Kľúč API Anthropic“ a stlačte „Uložiť kľúč“. „Vymazať“ ho odstráni; „Získať kľúč ↗“ otvorí stránku na získanie kľúča.
2. Vyberte režim: „✎ Obyčajný text“, „❡ Formátovaný text“ alebo „⇪ Nahratie súboru“.
3. Vyberte zdrojový jazyk (alebo „Automatická detekcia“) a cieľový jazyk; ⇄ ich vymení.
4. Napíšte/vložte text (alebo presuňte súbor do oblasti „Presuňte sem súbor“ / kliknutím ho vyberte).
5. Stlačte tlačidlo **Preložiť** alebo `Ctrl+Enter` (`Cmd+Enter` v macOS) v textovom poli.
6. Skopírujte výsledok („⧉ Kopírovať“), stiahnite ho („↓ .txt“, „↓ .html“ alebo „↓ Stiahnuť preložený súbor“).
7. Ak chcete zmeniť jazyk rozhrania, stlačte tlačidlo jazyka v hornej lište a vyberte jazyk; voľba sa zapamätá.
8. Pre adresár nástrojov sa posuňte na „Začiatočníci“, „Priemerní používatelia“ alebo „Profesionáli“, alebo použite vyhľadávanie; „Otvoriť ↗“ otvorí stránku nástroja na novej karte.

## Súkromie a sieť

- **Lokálne úložisko:** `localStorage` — kód jazyka rozhrania (`translatehub.ui_lang_pref`, `translatehub.ui_lang_name`) a preklady rozhrania vo vyrovnávacej pamäti (`translatehub.ui_<code>`). `sessionStorage` — kľúč API Anthropic (`th_apikey`), odstráni sa po zatvorení karty; preklad právnych sekcií/GDPR sa tiež dočasne uchováva v `sessionStorage`, ak oň požiadate cez API. Aplikácia nenastavuje žiadne cookies.
- **Sieť:** aplikácia kontaktuje `https://api.anthropic.com/v1/messages` **iba** vtedy, keď používate AI preklad alebo keď zvolíte jazyk rozhrania bez vstavaného prekladu. Text, ktorý zadáte (alebo obsah súboru), a váš kľúč sa odošlú Anthropic; politika aplikácie spomína uchovávanie údajov spoločnosťou Anthropic až 30 dní. Bezpečnostná politika stránky (CSP) povoľuje pripojenia len k tomuto hostiteľovi (`connect-src https://api.anthropic.com`, `img-src 'self' data:`); `script-src` povoľuje iba vlastný skript stránky identifikovaný hashom SHA-256, bez inline obslužných rutín. S voliteľným lokálnym nástrojom (Ollama) CSP povoľuje aj `http://localhost:11434` a `http://127.0.0.1:11434` (nič iné).
- **Viditeľné upozornenie pred režimom AI:** nad výberom režimu zobrazuje prekladový panel poznámku (EN, RO, FR, ES, DE, IT, PT, HU; ostatné jazyky ju dostanú po anglicky), že text alebo súbor sa odosiela spoločnosti Anthropic (USA) s kľúčom používateľa, že by sa nemali zadávať osobné/citlivé údaje a že sa nič neodošle pred „Preložiť“. Text GDPR v aplikácii bol zosúladený (už neuvádza, že aplikácia „nespracúva osobné údaje“).
- Písma sú vložené v súbore; parser `.docx` (mammoth.js) je lokálne zahrnutý vo `vendor/`.
- Odkazy v adresári na stránky nástrojov sú obyčajné odkazy; kým ich neotvoríte, nevykoná sa na ne žiadna požiadavka.
- Žiadna analytika a žiadne reklamy (podľa poznámky v aplikácii).

## Lokálne spustenie / offline

Stiahnite `index.html` (a pre súbory `.docx` priečinok `vendor/`) a otvorte v prehliadači. Adresár nástrojov a rozhranie v 20 vstavaných jazykoch fungujú bez internetu; AI preklad vyžaduje pripojenie na internet a kľúč API Anthropic.

## História / zoznam zmien

### 2.1.0 — 2026-10-27
- Voliteľný lokálny prekladací nástroj (Ollama) s panelom nastavení, testom pripojenia a jasnými upozorneniami; CSP teraz povoľuje aj `http://localhost:11434` a `http://127.0.0.1:11434` (len tie).
- Nový panel „Porovnať“: rozdiely na úrovni slov medzi zobrazeným prekladom a iným (vloženým alebo z druhého nástroja).
- Poznamenané, že prekladová pamäť a slovník už existujú. Testy: `tests/ollama.test.mjs` (53 kontrol, simulovaná Ollama a API; netestované so skutočnou Ollamou).
- Texty v 8 jazykoch (fr/it/es/pt/de/hu sú automatické, nie overené rodenými hovoriacimi).

### 2.0.0 — 2026-10-26

- **Lokálna prekladová pamäť** (voliteľná, predvolene vypnutá; začiarkavacie políčko „Prekladová pamäť“ vedľa možností histórie): obyčajný text a súbory `txt`/`md`/`docx` sa rozdelia na vety; už preložené segmenty (presná zhoda, podľa jazykovej dvojice) sa v prehliadači použijú opakovane a AI prekladaču sa odošlú len nové segmenty, v číslovaných dávkach (segment chýbajúci v odpovedi sa zopakuje samostatne).
- Tlačidlo „Pamäť a slovník“: vyhľadávanie, úprava a mazanie záznamov; **slovník** pre aktuálnu dvojicu (prítomné termíny sa pridajú do pokynov odosielaných AI a odchýlky sa následne označia); **export/import TMX 1.4 a XLIFF 1.2/2.0**. Pamäť sa nachádza v `localStorage` (`translatehub.tm`, `translatehub.tm.gl`), do 4000 segmentov (najprv sa zahodia najmenej používané záznamy).
- Obmedzenia: vyžaduje explicitný zdrojový jazyk (nie „Automatická detekcia“); neuplatňuje sa v režime Formátovaný text ani pri súboroch html/srt/po/csv/json; žiadne približné zhody.

### 1.3.10 — 2026-10-23

- Prístupnosť: na dotykových obrazovkách (`pointer:coarse`) majú navigačné odkazy, čipy značiek, odkazy na nástroje a tlačidlá jazyka, kopírovania, vymazania a histórie aspoň 44 px. Na stolných počítačoch bez zmeny.
- Bezpečnosť (viacvrstvová ochrana): sanitizér preloženého textu Legal & GDPR teraz odstraňuje aj `<noscript>` a `<template>`.

### 1.3.9 — 2026-10-23

- Kľúče lokálneho úložiska teraz používajú predponu `translatehub.` (`FFF.store.migrate` pri spustení, pred akýmkoľvek čítaním): existujúce údaje sa zachovajú automaticky a staré zálohy `.fff.json` sa stále dajú importovať.

### 1.3.7 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; opravené dotykové plochy/text

### 1.3.6 — 2026-10-22
- Prístupnosť: jasný rámik fokusu na paneli zdrojového textu, výberoch jazyka a ďalších vstupných poliach (kontrast aspoň 3:1).

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu.

### 1.3.4 — 2026-10-22
- Žiadny kľúč API, žiadna požiadavka: stlačenie Preložiť bez kľúča už nevolá api.anthropic.com (žiadny preflight, žiadne opakovania) a okamžite zobrazí lištu kľúča a správu.
- Súhlas pri prvom odoslaní: dialóg vysvetľuje, že text ide na api.anthropic.com s vaším vlastným kľúčom; kým nepotvrdíte, nič sa neodošle.
- Voliteľné, overované pole modelu vedľa kľúča; alert()/confirm() pri veľkých vstupoch boli nahradené dialógmi a upozorneniami na stránke.
- Mobil: žiadny text menší ako 12 px a dotykové plochy aspoň 24 px (WCAG 2.5.8).

### 1.3.3 — 2026-10-22
- Názvy jazykov vo výbere jazyka rozhrania sú teraz lokalizované (exonymá v aktuálnom jazyku rozhrania, vyhľadateľné aj podľa anglického názvu a endonyma); dva zostávajúce nadpisy (IATE, Glossary & TM resources), aria-label „Legal sections“ a nápoveda Ctrl+Enter sú preložené. Právne texty generované na požiadanie zostávajú tak, ako ich vrátilo API.

### 1.3.2 — 2026-10-22
- Opravy prekladu: názov stránky a meta značky sledujú jazyk rozhrania; správy, upozornenia, text priebehu, názvy jazykov, čipy značiek a banner kľúča API sú preložené; počítadlo #char-count po zmene jazyka už nezmizne. Právne texty a názvy produktov zámerne zostávajú po anglicky.

### 19. október 2026 — verzia 1.3.1
- Kontrola osobných údajov pred „Preložiť“, indikátor „čo odchádza“ a voliteľná lokálna história (pozri 1.1.0) sú prítomné v aktuálnej verzii: boli omylom odstránené pri skoršom čistení a boli znovu implementované (1.3.0) s rovnakým správaním a novými testami. Popisy kariet nástrojov a upozornenia/potvrdzovacie správy sú preložené do 8 jazykov (ro, en, fr, it, es, pt, de, hu).

### 14. október 2026 — verzia 1.1.0
- Lokálna kontrola osobných údajov pred odoslaním, indikátor „čo odchádza“, voliteľná lokálna história s vyhľadávaním, šifrovaná záloha `.fff.json`, štítok transparentnosti; testy v `tests/fff-r8.test.mjs`.

### 12. október 2026 — verzia 1.0.0
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. október 2026 (tretí prechod)
- Tlačidlo ⇄ funguje aj so zdrojom „Automatická detekcia“: použije jazyk zistený pri poslednom preklade (odznak „Zistené: …“), takže spätný preklad na kontrolu je jedno kliknutie; inak správa vysvetlí, čo robiť. Overené so simulovanou odpoveďou API (bez siete). CSP: hash prepočítaný.

### 11. október 2026 (druhý prechod)
- Adresár: rýchle filtre podľa značiek (generované automaticky z kariet, bez nových údajov) a klávesové skratky pre vyhľadávanie (`/`, `Esc`); tlačidlo Preložiť zobrazuje `Ctrl+Enter` ako svoj titulok. CSP: hash skriptu prepočítaný.

### 11. október 2026
- Prístupnosť: obsah stránky (vrátane oblasti prekladača) je teraz zabalený v `<main>` a widget podpory má rolu orientačného bodu (landmark); axe-core hlási 0 porušení pri 1280 a 360 px.
- Bezpečnosť: inline obslužné rutiny `onclick` boli nahradené delegovanou obslužnou rutinou a CSP povoľuje iba vlastný skript stránky podľa hashu SHA-256 (žiadne `'unsafe-inline'` v `script-src`).
- Bez kľúča API sa chyba „Failed to fetch“ nahradila jasnou správou a banner „Vyžaduje sa kľúč API“ sa zobrazí a získa fokus.
- Štítok „100 % zadarmo“ sa zmenil na „Bezplatný adresár“ (vo všetkých 20 jazykoch): adresár je zadarmo, ale AI preklad používa vlastný kľúč API používateľa, ktorý platí používateľ.
- Aktualizované údaje: Google Translate 249 jazykov, DeepL 120 jazykov; limit DeepL „3 dokumenty mesačne“ odstránený (nepodarilo sa ho potvrdiť). Texty „Posledná aktualizácia“ v právnych sekciách: október 2026.

**Zdroje overené 11. 10. 2026:** Wikipédia — Google Translate (249 jazykov, september 2026); Wikipédia — DeepL Translator (120 jazykov, júl 2026).

## Licencia

MIT — pozri súbor LICENSE

## Audit

Audit: 2026-10-10 (revidovaný 2026-10-11) — popisy v README zodpovedajú kódu (jediný kontaktovaný hostiteľ: `api.anthropic.com`, iba pre AI preklad / pre preklad rozhrania do jazykov bez vstavaného prekladu). Drobné opravy prístupnosti (kontrast, fokus). Strojový preklad môže obsahovať chyby; nepoužívajte ho bez kontroly pre úradné dokumenty ani dokumenty s citlivými osobnými údajmi.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Zhrnutie

TranslateHub je jednosúborová stránka HTML so starostlivo vybraným adresárom 22 bezplatných prekladateľských nástrojov a AI prekladačom (obyčajný text, formátovaný text, nahratie súborov v 8 formátoch), ktorý volá API Anthropic s vlastným kľúčom používateľa uloženým v sessionStorage. Rozhranie obsahuje 20 vstavaných jazykov. Jediný kontaktovaný hostiteľ je api.anthropic.com, a to len pri použití funkcií AI. Licencia MIT.
