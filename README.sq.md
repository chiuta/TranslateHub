# TranslateHub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** kërkon internet për përkthimin me AI me Claude (dhe për gjuhët e ndërfaqes pa përkthim të integruar); me motorin lokal Ollama asgjë nuk del në internet, por kërkon një server Ollama që punon në këtë kompjuter

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një katalog mjetesh falas përkthimi, me një përkthyes AI të integruar (Claude), në një skedar të vetëm HTML.

**Drejtpërdrejt:** https://chiuta.github.io/TranslateHub/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

TranslateHub është një faqe e vetme (`index.html`) që bashkon dy gjëra:

- një katalog i përzgjedhur me 22 mjete falas përkthimi dhe gjuhësie (Google Translate, DeepL, Linguee, WordReference, MateCat, OmegaT, LibreTranslate etj.), të grupuara në tri nivele: *Fillestarë*, *Të mesëm* dhe *Profesionistë*;
- një përkthyes AI që përdor API-n e Anthropic (Claude), me çelësin API të dhënë nga përdoruesi.

## Veçoritë

- Katalog me karta për secilin mjet (përshkrim, veçori, numër i përafërt gjuhësh, butoni „Open ↗"), me kërkim („Search translation tools") dhe lidhje navigimi sipas nivelit.
- Filtra të shpejtë (chips) poshtë zonës së përkthyesit, të gjeneruar nga etiketat e kartave (p.sh. „Open source", „API"); shkurtore: `/` e kalon fokusin te kërkimi, `Esc` e pastron.
- Tri mënyra përkthimi me AI: **Plain Text**, **Rich Text** (shirit formatimi B / I / U / H1–H3 / lista / tabelë; eksport `.html`) dhe **File Upload**.
- Ngarkim skedari (maks. 2 MB): `.txt`, `.md`, `.html`, `.docx`, `.srt`, `.po`, `.csv`, `.json`; parapamje dhe shkarkim i skedarit të përkthyer.
- Zgjedhja e gjuhës burimore (me „Auto-detect") dhe e gjuhës së synuar, buton këmbimi (⇄; me „Auto-detect" përdor gjuhën e zbuluar në përkthimin e fundit, çka lejon kontrollin me përkthim të kundërt), kërkim në listën e gjuhëve.
- Numërues karakteresh dhe fjalësh, butonat „Clear", „Copy", „↓ .txt".
- Butoni „Cancel" për një përkthim në vazhdim.
- Gjuha e ndërfaqes: përzgjedhësi „EN" në shiritin e sipërm. Përkthime të integruara për 20 gjuhë (en, ro, fr, es, de, it, pt, ru, zh-Hans, ja, ar, ko, tr, pl, nl, sv, cs, hu, el, hi); për gjuhët e tjera ndërfaqja përkthehet përmes API-t të Claude dhe ruhet lokalisht në cache. Tekstet e kontrollit të të dhënave personale, të treguesit „what leaves" dhe të historikut ekzistojnë në 8 gjuhë (ro, en, fr, it, es, pt, de, hu); në 12 gjuhët e tjera të integruara shfaqen në anglisht.
- Seksione ligjore/privatësie në aplikacion (GDPR, ruajtja në shfletues, transferimet te palë të treta).
- **Motori lokal: Ollama (opsional, 2.1.0):** në panelin „Translation engine" mbi mënyrat mund të kaloni nga Claude te një model që punon në kompjuterin tuaj me [Ollama](https://ollama.com/). Zgjidhni adresën (`http://localhost:11434` ose `http://127.0.0.1:11434` - të vetmet dy që lejon CSP) dhe emrin e modelit, shtypni „Test connection" për të listuar modelet e instaluara. Në këtë mënyrë nuk nevojitet çelës API as pëlqim për dërgimin e parë, skanimi i të dhënave personale anashkalohet (teksti nuk del nga kompjuteri juaj), njoftimi për Anthropic zëvendësohet nga një që thotë se teksti shkon vetëm te Ollama, dhe përkthimet e tekstit të thjeshtë, tekstit të pasur, skedarëve dhe kujtesës së përkthimit përdorin modelin lokal (prompt sistemi + tekst përmes `/api/chat`, transmetim për tekste të shkurtra). Përkthimi i gjuhës së ndërfaqes dhe përkthimi i Legal/GDPR (butonat që pyesin API-n) vazhdojnë të përdorin Claude dhe çelësin e tij. **Kufizime:** cilësia varet nga modeli - modelet e vogla përkthejnë më keq (sidomos gjuhët e rralla) dhe mund të shtojnë ose heqin tekst, ndaj kontrolloni përkthimet e rëndësishme; nëse shfletuesi raporton gabim CORS, Ollama duhet nisur me `OLLAMA_ORIGINS` të vendosur te origjina e kësaj faqeje (shih [Ollama FAQ](https://docs.ollama.com/faq)); disa shfletues mund të bllokojnë kërkesat nga një faqe HTTPS drejt `http://localhost` (nuk është testuar); porte të tjera ose serverë Ollama në distancë nuk lejohen (do të duhej ndryshim i CSP). **Testuar vetëm kundrejt një serveri Ollama të simuluar** (`tests/ollama.test.mjs`), jo me një Ollama të vërtetë dhe modele të vërteta - për t'u kontrolluar.
- **Krahasimi i përkthimeve (2.1.0):** „⚖ Compare" nën një rezultat teksti të thjeshtë hap dy kolona: A = rezultati i shfaqur, B = një përkthim tjetër që ngjitni (për shembull nga DeepL ose Google Translate, lidhjet e të cilave janë në katalog) ose që merrni duke përkthyer sërish me motorin *tjetër* (Claude ⇄ Ollama; zbatohen pëlqimi për dërgimin e parë te Claude dhe kontrolli i të dhënave personale). Dallimet shënohen fjalë për fjalë (nënsekuenca më e gjatë e përbashkët lokale; shkronjat e mëdha/të vogla shpërfillen; e kuqe = vetëm në A, e gjelbër = vetëm në B) me përqindje ngjashmërie; deri në rreth 2500 fjalë për anë; tekstet shfaqen si tekst, kurrë si HTML.
- **Tashmë prezente (2.0.0, e pandryshuar):** kujtesë përkthimi me fjalor dhe eksport/import TMX/XLIFF; ky version nuk shton veçori të reja kujtese.

## Veçori të reja (1.1.0)

- **Kontroll lokal i të dhënave personale para „Translate"** (`FFF.pii`), në të tri mënyrat (tekst i thjeshtë, tekst i pasur, skedar): nëse teksti përmban email-e, numra telefoni, IBAN-e, numra identifikimi personal (CNP), karta, IP ose çelësa, asgjë nuk shkon te `api.anthropic.com` derisa të zgjidhni „Mask the ticked items and continue", „Continue without masking" ose „Cancel". Funksionon edhe me Ctrl+Enter. Mund të çaktivizohet (preferenca ruhet).
- **Treguesi „What leaves":** „↗ On "Translate", the text goes to api.anthropic.com", me shpjegim (çelësi juaj, i ruajtur vetëm në skedë). Katalogu i mjeteve dhe kërkimi punojnë lokalisht.
- **Historik lokal përkthimesh opsional (i çaktivizuar si parazgjedhje):** vetëm rezultate të vërteta të marra nga API; një panel „🗂 Translation history" me kërkim semantik lokal (`FFF.search`), ripërdorim të tekstit burimor, kopjim, eksport Markdown, fshirje, skanim/maskim të të dhënave personale në historik.
- **Kopje rezervë e enkriptuar** përmes etiketës së transparencës (`FFF.bundle`). Çelësi API qëndron në `sessionStorage` dhe **nuk** hyn në kopjen rezervë.

### Kufizime
- Zbulimi i të dhënave personale është heuristik dhe mund të humbasë diçka; maskimi i zëvendëson vlerat me etiketa, çka mund ta ndryshojë përkthimin.
- Në mënyrën „rich text" maskimi zbatohet te nyjet e tekstit; formatimi mbetet.
- Historiku ka një kufi (200 hyrje / ~1,5 M karaktere).

**Paketa FFF.** Nga `fff-kit` (e ngjitur në `index.html`, pa rrjet) përdoren modulet `core, label, bundle, pii, search`: etiketa e transparencës (shtypni versionin në fund të faqes), eksport/import/fshirje `.fff.json` me enkriptim opsional AES-GCM + PBKDF2, zbulim lokal i të dhënave personale dhe kërkim lokal BM25. Politika CSP **nuk u ndryshua** krahasuar me versionin e mëparshëm, përveç hasheve `sha256` të skripteve inline (stilet e reja janë në `<style>`, të mbuluara nga `style-src 'unsafe-inline'` që ekziston tashmë; nuk u shtua asnjë host i ri). Përkthimet e teksteve të reja në fr/it/es/pt/hu/de janë automatike dhe **nuk janë verifikuar nga folës amtarë**. Zbulimi i të dhënave personale është heuristik: mund të humbasë ose të shënojë gabimisht; nuk zëvendëson kontrollin tuaj.

## Udhëzues përdorimi

1. Hapni faqen. Për përkthim me AI, në banerin „API key required" shkruani çelësin Anthropic në fushën „Anthropic API key" dhe shtypni „Save key". „Clear" e fshin; „Get key ↗" hap faqen për marrjen e çelësit.
2. Zgjidhni mënyrën: „✎ Plain Text", „❡ Rich Text" ose „⇪ File Upload".
3. Zgjidhni gjuhën burimore (ose „Auto-detect") dhe gjuhën e synuar; ⇄ i këmben.
4. Shkruani/ngjitni tekstin (ose tërhiqni skedarin në zonën „Drop your file here" / klikoni për ta zgjedhur).
5. Shtypni butonin **Translate** ose `Ctrl+Enter` (`Cmd+Enter` në macOS) në fushën e tekstit.
6. Kopjoni rezultatin („⧉ Copy"), shkarkojeni („↓ .txt", „↓ .html" ose „↓ Download translated file").
7. Për të ndryshuar gjuhën e ndërfaqes, shtypni butonin e gjuhës në shiritin e sipërm dhe zgjidhni gjuhën; zgjedhja mbahet mend.
8. Për katalogun e mjeteve, lëvizni te „Beginners", „Average users" ose „Professionals" ose përdorni kërkimin; „Open ↗" e hap faqen e mjetit në një skedë të re.

## Privatësia dhe rrjeti

- **Ruajtja lokale:** `localStorage` — kodi i gjuhës së ndërfaqes (`translatehub.ui_lang_pref`, `translatehub.ui_lang_name`) dhe përkthimet e ruajtura në cache të ndërfaqes (`translatehub.ui_<code>`). `sessionStorage` — çelësi API i Anthropic (`th_apikey`), që fshihet kur mbyllet skeda; përkthimi i seksioneve ligjore/GDPR ruhet gjithashtu përkohësisht në `sessionStorage`, nëse e kërkoni përmes API-t. Aplikacioni nuk vendos cookie.
- **Rrjeti:** aplikacioni kontakton `https://api.anthropic.com/v1/messages` **vetëm** kur përdorni përkthimin me AI ose kur zgjidhni një gjuhë ndërfaqeje pa përkthim të integruar. Teksti që shkruani (ose përmbajtja e skedarit) dhe çelësi juaj dërgohen te Anthropic; politika e aplikacionit përmend ruajtjen e të dhënave nga Anthropic deri në 30 ditë. Politika e sigurisë e faqes (CSP) lejon lidhje vetëm me këtë host (`connect-src https://api.anthropic.com`, `img-src 'self' data:`); `script-src` lejon vetëm skriptin e vetë faqes, të identifikuar me hash SHA-256, pa trajtues inline. Me motorin opsional lokal (Ollama) CSP lejon gjithashtu `http://localhost:11434` dhe `http://127.0.0.1:11434` (asgjë tjetër).
- **Paralajmërim i dukshëm para mënyrës AI:** mbi përzgjedhësin e mënyrave, paneli i përkthimit shfaq një shënim (EN, RO, FR, ES, DE, IT, PT, HU; gjuhët e tjera e marrin në anglisht) që thotë se teksti ose skedari dërgohet te Anthropic (SHBA), me çelësin e përdoruesit, se nuk duhen futur të dhëna personale/të ndjeshme dhe se asgjë nuk dërgohet para „Translate". Teksti GDPR në aplikacion u përafrua (nuk pohon më se aplikacioni „nuk përpunon të dhëna personale").
- Fontet janë të ngulitura në skedar; parseri `.docx` (mammoth.js) përfshihet lokalisht në `vendor/`.
- Lidhjet në katalog drejt faqeve të mjeteve janë lidhje të thjeshta; asnjë kërkesë nuk bëhet drejt tyre derisa t'i hapni.
- Pa analitikë dhe pa reklama (sipas shënimit në aplikacion).

## Ekzekutimi lokal / jashtë linje

Shkarkoni `index.html` (dhe, për skedarët `.docx`, dosjen `vendor/`) dhe hapeni në një shfletues. Katalogu i mjeteve dhe ndërfaqja në 20 gjuhët e integruara punojnë pa internet; përkthimi me AI kërkon lidhje interneti dhe një çelës API të Anthropic.

## Historiku / Regjistri i ndryshimeve

### 2.1.0 — 2026-10-27
- Motor lokal opsional përkthimi (Ollama) me panel cilësimesh, provë lidhjeje dhe njoftime të qarta; CSP tani lejon gjithashtu `http://localhost:11434` dhe `http://127.0.0.1:11434` (vetëm ato).
- Panel i ri „Compare": dallime në nivel fjale mes përkthimit të shfaqur dhe një tjetri (të ngjitur, ose nga motori tjetër).
- U shënua se kujtesa e përkthimit dhe fjalori ekzistojnë tashmë. Teste: `tests/ollama.test.mjs` (53 kontrolle, Ollama dhe API të simuluara; nuk është testuar me një Ollama të vërtetë).
- Tekste në 8 gjuhë (fr/it/es/pt/de/hu janë automatike, të paverifikuara nga folës amtarë).

### 2.0.0 — 2026-10-26

- **Kujtesë lokale përkthimi** (opsionale, e çaktivizuar si parazgjedhje; kutia „Translation memory" pranë opsioneve të historikut): teksti i thjeshtë dhe skedarët `txt`/`md`/`docx` ndahen në fjali; segmentet e përkthyera tashmë (përputhje e saktë, për çiftin e gjuhëve) ripërdoren në shfletues, dhe te përkthyesi AI dërgohen vetëm segmentet e reja, në grupe të numëruara (një segment që mungon në përgjigje provohet sërish më vete).
- Butoni „Memory & glossary": kërkim, redaktim dhe fshirje hyrjesh; një **fjalor** për çiftin aktual (termat e pranishëm shtohen te udhëzimet e dërguara te AI, dhe devijimet shënohen më pas); **eksport/import TMX 1.4 dhe XLIFF 1.2/2.0**. Kujtesa ndodhet në `localStorage` (`translatehub.tm`, `translatehub.tm.gl`), deri në 4000 segmente (hyrjet më pak të përdorura hiqen të parat).
- Kufizime: kërkon gjuhë burimore të shprehur (jo Auto-detect); nuk zbatohet te mënyra Rich Text apo te skedarët html/srt/po/csv/json; pa përputhje të përafërt.

### 1.3.10 — 2026-10-23

- Aksesueshmëria: në ekranet me prekje (`pointer:coarse`) lidhjet e navigimit, chips-et e etiketave, lidhjet e mjeteve dhe butonat e gjuhës, kopjimit, pastrimit dhe historikut janë të paktën 44 px. Asnjë ndryshim në desktop.
- Siguria (mbrojtje në thellësi): sanitizuesi për tekstin e përkthyer Legal & GDPR tani heq gjithashtu `<noscript>` dhe `<template>`.

### 1.3.9 — 2026-10-23

- Çelësat e ruajtjes lokale tani përdorin prefiksin `translatehub.` (`FFF.store.migrate` në nisje, para çdo leximi): të dhënat ekzistuese ruhen automatikisht, dhe kopjet rezervë të vjetra `.fff.json` mund të importohen ende.

### 1.3.7 — 2026-10-22
- fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale teksti; objektivat e prekjes/teksti u rregulluan

### 1.3.6 — 2026-10-22
- Aksesueshmëria: unazë e qartë fokusi te paneli i tekstit burimor, përzgjedhësit e gjuhëve dhe fushat e tjera të futjes (kontrast të paktën 3:1).

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 1.3.4 — 2026-10-22
- Pa çelës API, pa kërkesë: shtypja e Translate pa çelës nuk thërret më api.anthropic.com (pa preflight, pa riprovime) dhe shfaq menjëherë shiritin e çelësit plus një mesazh.
- Pëlqim për dërgimin e parë: një dialog shpjegon se teksti shkon te api.anthropic.com me çelësin tuaj; asgjë nuk dërgohet derisa të konfirmoni.
- Fushë modeli opsionale, e validuar, pranë çelësit; alert()/confirm() për hyrje të mëdha u zëvendësuan me dialogë dhe toast brenda faqes.
- Mobil: pa tekst nën 12 px dhe objektiva prekjeje të paktën 24 px (WCAG 2.5.8).

### 1.3.3 — 2026-10-22
- Emrat e gjuhëve në përzgjedhësin e gjuhës së ndërfaqes tani janë të lokalizuar (ekzonime në gjuhën aktuale të ndërfaqes, të kërkueshme edhe sipas emrit anglisht dhe endonimit); dy titujt e mbetur (IATE, Glossary & TM resources), aria-label „Legal sections" dhe sugjerimi Ctrl+Enter janë përkthyer. Tekstet ligjore të gjeneruara me kërkesë mbeten siç i ktheu API.

### 1.3.2 — 2026-10-22
- Korrigjime përkthimi: titulli i faqes dhe meta tag-et ndjekin gjuhën e ndërfaqes; mesazhet, toast-et, teksti i progresit, emrat e gjuhëve, chips-et e etiketave dhe banera e çelësit API janë përkthyer; numëruesi #char-count nuk zhduket më pas ndërrimit të gjuhës. Tekstet ligjore dhe emrat e produkteve mbeten qëllimisht në anglisht.

### 19 tetor 2026 — versioni 1.3.1
- Kontrolli i të dhënave personale para „Translate", treguesi „what leaves" dhe historiku lokal opsional (shih 1.1.0) janë prezentë në versionin aktual: ishin hequr gabimisht në një pastrim të mëparshëm dhe u rizbatuan (1.3.0) me të njëjtin sjellje dhe teste të reja. Përshkrimet e kartave të mjeteve dhe mesazhet e alarmit/konfirmimit janë përkthyer në 8 gjuhë (ro, en, fr, it, es, pt, de, hu).

### 14 tetor 2026 — versioni 1.1.0
- Kontroll lokal i të dhënave personale para dërgimit, treguesi „what leaves", historik lokal opsional i kërkueshëm, kopje rezervë e enkriptuar `.fff.json`, etiketë transparence; teste te `tests/fff-r8.test.mjs`.

### 12 tetor 2026 — versioni 1.0.0
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (kalimi i tretë)
- Butoni ⇄ funksionon edhe me burimin „Auto-detect": përdor gjuhën e zbuluar në përkthimin e fundit (shenja „Detected: …"), kështu që përkthimi i kundërt për kontroll është një klikim i vetëm; përndryshe mesazhi shpjegon çfarë të bëhet. Verifikuar me një përgjigje API të simuluar (pa rrjet). CSP: hashi u rillogarit.

### 11 tetor 2026 (kalimi i dytë)
- Katalogu: filtra të shpejtë sipas etiketave (gjeneruar automatikisht nga kartat, pa të dhëna të reja) dhe shkurtore tastiere për kërkimin (`/`, `Esc`); butoni Translate shfaq `Ctrl+Enter` si titull. CSP: hashi i skriptit u rillogarit.

### 11 tetor 2026
- Aksesueshmëria: përmbajtja e faqes (përfshirë zonën e përkthyesit) tani është e mbështjellë në `<main>`, dhe widget-i i mbështetjes ka rol landmark; axe-core raporton 0 shkelje në 1280 dhe 360 px.
- Siguria: trajtuesit inline `onclick` u zëvendësuan me një trajtues të deleguar, dhe CSP lejon vetëm skriptin e vetë faqes me hash SHA-256 (pa `'unsafe-inline'` në `script-src`).
- Pa çelës API, gabimi „Failed to fetch" zëvendësohet me një mesazh të qartë, dhe banera „API key required" shfaqet dhe merr fokus.
- Etiketa „100% Free to use" u bë „Free directory" (në të 20 gjuhët): katalogu është falas, por përkthimi me AI përdor çelësin API të vetë përdoruesit, të paguar nga përdoruesi.
- Të dhëna të përditësuara: Google Translate 249 gjuhë, DeepL 120 gjuhë; kufiri i DeepL „3 dokumente/muaj" u hoq (nuk mund të konfirmohej). Tekstet „Last updated" në seksionet ligjore: tetor 2026.

**Burimet e kontrolluara më 11.10.2026:** Wikipedia — Google Translate (249 gjuhë, shtator 2026); Wikipedia — DeepL Translator (120 gjuhë, korrik 2026).

## Licenca

MIT — shih skedarin LICENSE

## Auditimi

Auditim: 2026-10-10 (rishikuar 2026-10-11) — përshkrimet në README përputhen me kodin (i vetmi host i kontaktuar: `api.anthropic.com`, vetëm për përkthimin me AI / për përkthimin e ndërfaqes në gjuhë pa përkthim të integruar). Korrigjime të vogla aksesueshmërie (kontrast, fokus). Përkthimi automatik mund të përmbajë gabime; mos e përdorni pa kontroll për dokumente zyrtare ose për dokumente me të dhëna personale të ndjeshme.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Përmbledhje

TranslateHub është një faqe HTML me një skedar të vetëm, me një katalog të përzgjedhur me 22 mjete falas përkthimi plus një përkthyes AI (tekst i thjeshtë, tekst i pasur, ngarkim skedari për 8 formate) që thërret API-n e Anthropic me çelësin e vetë përdoruesit, të ruajtur në sessionStorage. Ndërfaqja vjen me 20 gjuhë të integruara. I vetmi host i kontaktuar është api.anthropic.com, dhe vetëm kur përdoren veçoritë AI. Licencë MIT.
