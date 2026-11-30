# TranslateHub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 22 novembro 2026

**Stato:** stabila · **Senrete:** bezonas interreton por la AI-tradukado per Claude (kaj por interfacaj lingvoj sen enkonstruita traduko); kun la loka motoro Ollama nenio iras tra interreto, sed necesas Ollama-servilo funkcianta en ĉi tiu komputilo

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Katalogo de senpagaj tradukaj iloj, kun enkonstruita AI-tradukilo (Claude), en unu HTML-dosiero.

**Rekte:** https://chiuta.github.io/TranslateHub/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

TranslateHub estas unu paĝo (`index.html`), kiu kombinas du aferojn:

- zorge elektitan katalogon de 22 senpagaj iloj pri tradukado kaj lingvistiko (Google Translate, DeepL, Linguee, WordReference, MateCat, OmegaT, LibreTranslate ktp.), grupigitajn en tri nivelojn: *Komencantoj*, *Mezaj* kaj *Profesiuloj*;
- AI-tradukilon, kiu uzas la API-on de Anthropic (Claude), kun API-ŝlosilo liverata de la uzanto.

## Funkcioj

- Katalogo kun kartoj por ĉiu ilo (priskribo, funkcioj, proksimuma nombro de lingvoj, butono "Open ↗"), kun serĉo ("Search translation tools") kaj navigaj ligiloj laŭ nivelo.
- Rapidaj filtriloj (ĉipoj) sub la tradukzono, generitaj el la etikedoj de la kartoj (ekz. "Open source", "API"); klavkombinoj: `/` movas la fokuson al la serĉo, `Esc` malplenigas ĝin.
- Tri AI-tradukaj reĝimoj: **Plain Text**, **Rich Text** (formatada breto B / I / U / H1–H3 / listoj / tabelo; `.html`-eksporto) kaj **File Upload**.
- Alŝuto de dosiero (maks. 2 MB): `.txt`, `.md`, `.html`, `.docx`, `.srt`, `.po`, `.csv`, `.json`; antaŭrigardo kaj elŝuto de la tradukita dosiero.
- Elekto de la fontlingvo (kun "Auto-detect") kaj de la cellingvo, interŝanĝa butono (⇄; kun "Auto-detect" ĝi uzas la lingvon detektitan en la lasta traduko, kio ebligas kontroli per retrotraduko), serĉo en la lingva listo.
- Kalkulilo de signoj kaj vortoj, butonoj "Clear", "Copy", "↓ .txt".
- Butono "Cancel" por traduko en progreso.
- Interfaca lingvo: elektilo "EN" en la supra breto. Enkonstruitaj tradukoj por 20 lingvoj (en, ro, fr, es, de, it, pt, ru, zh-Hans, ja, ar, ko, tr, pl, nl, sv, cs, hu, el, hi); por aliaj lingvoj la interfaco estas tradukata per la API de Claude kaj konservata loke. La tekstoj de la kontrolo de personaj datumoj, de la indikilo "kio forlasas" kaj de la historio ekzistas en 8 lingvoj (ro, en, fr, it, es, pt, de, hu); en la aliaj 12 enkonstruitaj lingvoj ili aperas en la angla.
- Jurdiraj/privatecaj sekcioj en la aplikaĵo (GDPR, retumila konservejo, transdonoj al triaj partioj).
- **Loka motoro: Ollama (laŭvola, 2.1.0):** en la panelo "Translation engine" super la reĝimoj vi povas ŝanĝi de Claude al modelo funkcianta en via propra komputilo per [Ollama](https://ollama.com/). Elektu la adreson (`http://localhost:11434` aŭ `http://127.0.0.1:11434` - la nuraj du permesataj de la CSP) kaj la nomon de la modelo, premu "Test connection" por listigi la instalitajn modelojn. En ĉi tiu reĝimo nek API-ŝlosilo nek konsento ĉe la unua sendo estas bezonataj, la skanado de personaj datumoj estas preterlasata (la teksto ne forlasas vian komputilon), la avizo pri Anthropic estas anstataŭata de unu dirante ke la teksto iras nur al Ollama, kaj la tradukoj de simpla teksto, riĉa teksto, dosieroj kaj tradukmemoro uzas la lokan modelon (sistemprompto + teksto per `/api/chat`, fluado por mallongaj tekstoj). La traduko de la interfaca lingvo kaj la traduko de Legal/GDPR (butonoj, kiuj demandas la API-on) ankoraŭ uzas Claude kaj ĝian ŝlosilon. **Limoj:** la kvalito dependas de la modelo - malgrandaj modeloj tradukas pli malbone (precipe maloftajn lingvojn) kaj povas aldoni aŭ forlasi tekston, do kontrolu gravajn tradukojn; se la retumilo raportas CORS-eraron, Ollama devas esti startigita kun `OLLAMA_ORIGINS` fiksita al la origino de ĉi tiu paĝo (vidu la [Ollama FAQ](https://docs.ollama.com/faq)); iuj retumiloj povas bloki petojn de HTTPS-paĝo al `http://localhost` (ne testite); aliaj pordoj aŭ foraj Ollama-serviloj ne estas permesataj (ili bezonus ŝanĝon de la CSP). **Testite nur kontraŭ simulita Ollama-servilo** (`tests/ollama.test.mjs`), ne kun vera Ollama kaj veraj modeloj - kontrolenda.
- **Komparo de tradukoj (2.1.0):** "⚖ Compare" sub rezulto de simpla teksto malfermas du kolumnojn: A = la montrata rezulto, B = alia traduko, kiun vi algluas (ekzemple el DeepL aŭ Google Translate, kies ligiloj estas en la katalogo) aŭ kiun vi ricevas retradukante per la *alia* motoro (Claude ⇄ Ollama; validas la konsento de Claude ĉe la unua sendo kaj la kontrolo de personaj datumoj). La diferencoj estas markataj vorto post vorto (loka plej longa komuna subsekvenco; majuskloj ignorataj; ruĝa = nur en A, verda = nur en B) kun procento de simileco; ĝis ĉirkaŭ 2500 vortoj po flanko; la tekstoj estas montrataj kiel teksto, neniam kiel HTML.
- **Jam ĉeestas (2.0.0, senŝanĝe):** tradukmemoro kun glosaro kaj TMX/XLIFF-eksporto/importo; ĉi tiu versio aldonas neniujn novajn funkciojn de memoro.

## Novaj funkcioj (1.1.0)

- **Loka kontrolo de personaj datumoj antaŭ "Translate"** (`FFF.pii`), en ĉiuj tri reĝimoj (simpla teksto, riĉa teksto, dosiero): se la teksto enhavas retpoŝtadresojn, telefonnumerojn, IBAN-ojn, personajn identigajn numerojn (CNP), kartojn, IP-adresojn aŭ ŝlosilojn, nenio foriras al `api.anthropic.com` ĝis vi elektas "Mask the ticked items and continue", "Continue without masking" aŭ "Cancel". Ĝi funkcias ankaŭ kun Ctrl+Enter. Ĝi povas esti malŝaltita (la prefero estas konservata).
- **Indikilo "kio forlasas":** "↗ On "Translate", the text goes to api.anthropic.com", kun klarigo (via ŝlosilo, konservata nur en la langeto). La ila katalogo kaj la serĉo funkcias loke.
- **Laŭvola loka tradukhistorio (defaŭlte malŝaltita):** nur realaj rezultoj ricevitaj de la API; panelo "🗂 Translation history" kun loka semantika serĉo (`FFF.search`), reuzo de la fonta teksto, kopiado, Markdown-eksporto, forigo, skanado/maskado de personaj datumoj en la historio.
- **Ĉifrita sekurkopio** per la travidebla etikedo (`FFF.bundle`). La API-ŝlosilo restas en `sessionStorage` kaj **ne** iras en la sekurkopion.

### Limoj
- La detekto de personaj datumoj estas heŭristika kaj povas preteratenti ion; la maskado anstataŭigas valorojn per etikedoj, kio povas ŝanĝi la tradukon.
- En la reĝimo "rich text" la maskado estas aplikata al tekstaj nodoj; la formatado restas.
- La historio havas limon (200 enskriboj / ~1,5 M signoj).

**FFF kit.** El `fff-kit` (algluita en `index.html`, sen reto) estas uzataj la moduloj `core, label, bundle, pii, search`: travidebla etikedo (premu la version en la piedlinio), `.fff.json`-eksporto/importo/forigo kun laŭvola AES-GCM + PBKDF2-ĉifrado, loka detekto de personaj datumoj kaj loka BM25-serĉo. La CSP-politiko **ne estis ŝanĝita** kompare kun la antaŭa versio krom la `sha256`-haŝoj de la enliniaj skriptoj (la novaj stiloj estas en `<style>`, kovrita de la jam ĉeestanta `style-src 'unsafe-inline'`; neniu nova gastigo estis aldonita). La tradukoj de la novaj tekstoj al fr/it/es/pt/hu/de estas aŭtomataj kaj **ne kontrolitaj de denaskaj parolantoj**. La detekto de personaj datumoj estas heŭristika: ĝi povas preteratenti aŭ erare marki; ĝi ne anstataŭas vian propran kontrolon.

## Uzgvidilo

1. Malfermu la paĝon. Por AI-tradukado, en la rubando "API key required" enigu la Anthropic-ŝlosilon en la kampo "Anthropic API key" kaj premu "Save key". "Clear" forigas ĝin; "Get key ↗" malfermas la paĝon por akiri la ŝlosilon.
2. Elektu la reĝimon: "✎ Plain Text", "❡ Rich Text" aŭ "⇪ File Upload".
3. Elektu la fontlingvon (aŭ "Auto-detect") kaj la cellingvon; ⇄ interŝanĝas ilin.
4. Tajpu/algluu la tekston (aŭ trenu la dosieron al la areo "Drop your file here" / alklaku por elekti ĝin).
5. Premu la butonon **Translate** aŭ `Ctrl+Enter` (`Cmd+Enter` sur macOS) en la tekstkampo.
6. Kopiu la rezulton ("⧉ Copy"), elŝutu ĝin ("↓ .txt", "↓ .html" aŭ "↓ Download translated file").
7. Por ŝanĝi la interfacan lingvon, premu la lingvan butonon en la supra breto kaj elektu la lingvon; la elekto estas memorata.
8. Por la ila katalogo, rulumu al "Beginners", "Average users" aŭ "Professionals" aŭ uzu la serĉon; "Open ↗" malfermas la retejon de la ilo en nova langeto.

## Privateco kaj reto

- **Loka konservado:** `localStorage` — la kodo de la interfaca lingvo (`translatehub.ui_lang_pref`, `translatehub.ui_lang_name`) kaj la kaŝmemoritaj interfacaj tradukoj (`translatehub.ui_<code>`). `sessionStorage` — la Anthropic-API-ŝlosilo (`th_apikey`), forigata kiam la langeto fermiĝas; la traduko de la jurdiraj/GDPR-sekcioj estas ankaŭ provizore konservata en `sessionStorage`, se vi petas ĝin per la API. La aplikaĵo ne fiksas kuketojn.
- **Reto:** la aplikaĵo kontaktas `https://api.anthropic.com/v1/messages` **nur** kiam vi uzas AI-tradukadon aŭ kiam vi elektas interfacan lingvon sen enkonstruita traduko. La teksto, kiun vi enigas (aŭ la enhavo de la dosiero), kaj via ŝlosilo estas senditaj al Anthropic; la politiko de la aplikaĵo mencias, ke Anthropic konservas datumojn ĝis 30 tagoj. La sekureca politiko de la paĝo (CSP) permesas konektojn nur al ĉi tiu gastigo (`connect-src https://api.anthropic.com`, `img-src 'self' data:`); `script-src` permesas nur la propran skripton de la paĝo, identigitan per SHA-256-haŝo, sen enliniaj traktiloj. Kun la laŭvola loka motoro (Ollama) la CSP permesas ankaŭ `http://localhost:11434` kaj `http://127.0.0.1:11434` (nenion alian).
- **Videbla averto antaŭ la AI-reĝimo:** super la reĝimelektilo, la tradukpanelo montras noton (EN, RO, FR, ES, DE, IT, PT, HU; la aliaj lingvoj ricevas ĝin en la angla) dirante ke la teksto aŭ dosiero estas sendata al Anthropic (Usono), kun la ŝlosilo de la uzanto, ke neniuj personaj/sentemaj datumoj estu enigitaj, kaj ke nenio estas sendata antaŭ "Translate". La GDPR-teksto en la aplikaĵo estis akordigita (ĝi ne plu asertas, ke la aplikaĵo "ne prilaboras personajn datumojn").
- Tiparoj estas enkonstruitaj en la dosiero; la `.docx`-analizilo (mammoth.js) estas inkluzivita loke en `vendor/`.
- La ligiloj en la katalogo al la retejoj de la iloj estas simplaj ligiloj; neniu peto estas farata al ili ĝis vi malfermas ilin.
- Neniu analizado kaj neniaj reklamoj (laŭ la noto en la aplikaĵo).

## Lanĉo loke / senrete

Elŝutu `index.html` (kaj, por `.docx`-dosieroj, la dosierujon `vendor/`) kaj malfermu ĝin en retumilo. La ila katalogo kaj la interfaco en la 20 enkonstruitaj lingvoj funkcias sen interreto; la AI-tradukado postulas interretan konekton kaj API-ŝlosilon de Anthropic.

## Historio / Ŝanĝprotokolo

### 2.1.0 — 2026-10-27
- Laŭvola loka tradukmotoro (Ollama) kun agorda panelo, konekta testo kaj klaraj avizoj; la CSP nun permesas ankaŭ `http://localhost:11434` kaj `http://127.0.0.1:11434` (nur tiujn).
- Nova panelo "Compare": vort-nivelaj diferencoj inter la montrata traduko kaj alia (algluita, aŭ el la alia motoro).
- Notite, ke la tradukmemoro kaj la glosaro jam ekzistas. Testoj: `tests/ollama.test.mjs` (53 kontroloj, simulitaj Ollama kaj API; ne testite kun vera Ollama).
- Tekstoj en 8 lingvoj (fr/it/es/pt/de/hu estas aŭtomataj, ne kontrolitaj de denaskaj parolantoj).

### 2.0.0 — 2026-10-26

- **Loka tradukmemoro** (laŭvola, defaŭlte malŝaltita; la markobutono "Translation memory" apud la historiaj opcioj): simpla teksto kaj `txt`/`md`/`docx`-dosieroj estas dividataj en frazojn; jam tradukitaj segmentoj (preciza kongruo, laŭ lingva paro) estas reuzataj en la retumilo, kaj nur novaj segmentoj estas senditaj al la AI-tradukilo, en numeritaj aroj (segmento mankanta en la respondo estas reprovata aparte).
- Butono "Memory & glossary": serĉi, redakti kaj forigi enskribojn; **glosaro** por la nuna paro (la ĉeestantaj terminoj estas aldonataj al la instrukcioj senditaj al la AI, kaj deviaĵoj estas markataj poste); **TMX 1.4 kaj XLIFF 1.2/2.0 eksporto/importo**. La memoro loĝas en `localStorage` (`translatehub.tm`, `translatehub.tm.gl`), ĝis 4000 segmentoj (la malplej uzataj enskriboj estas forĵetataj unue).
- Limoj: bezonas eksplicitan fontlingvon (ne Auto-detect); ne aplikata al la reĝimo Rich Text nek al html/srt/po/csv/json-dosieroj; neniu malpreciza kongruo.

### 1.3.10 — 2026-10-23

- Alirebleco: sur tuŝekranoj (`pointer:coarse`) la navigaj ligiloj, etikedaj ĉipoj, ilaj ligiloj kaj la butonoj de lingvo, kopio, forigo kaj historio estas almenaŭ 44 px. Neniu ŝanĝo sur labortablo.
- Sekureco (defendo en profundo): la sanigilo por la tradukita teksto de Legal & GDPR nun forigas ankaŭ `<noscript>` kaj `<template>`.

### 1.3.9 — 2026-10-23

- Lokaj konservaj ŝlosiloj nun uzas la prefikson `translatehub.` (`FFF.store.migrate` je la starto, antaŭ ajna legado): ekzistantaj datumoj estas konservataj aŭtomate, kaj malnovaj `.fff.json`-sekurkopioj ankoraŭ povas esti importitaj.

### 1.3.7 — 2026-10-22
- fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco; tuŝceloj/teksto korektitaj

### 1.3.6 — 2026-10-22
- Alirebleco: klara fokusa ringo sur la panelo de fonta teksto, la lingvaj elektiloj kaj la aliaj enigaj kampoj (kontrasto almenaŭ 3:1).

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 1.3.4 — 2026-10-22
- Sen API-ŝlosilo, neniu peto: premo de Translate sen ŝlosilo ne plu vokas api.anthropic.com (neniu preflight, neniuj reprovoj) kaj tuj montras la ŝlosilan breton kaj mesaĝon.
- Konsento ĉe la unua sendo: dialogo klarigas, ke la teksto iras al api.anthropic.com kun via ŝlosilo; nenio estas sendata ĝis vi konfirmas.
- Laŭvola, validigita modela kampo apud la ŝlosilo; la alert()/confirm() por grandaj enigoj estis anstataŭitaj de dialogoj kaj mesaĝetoj en la paĝo.
- Poŝtelefono: neniu teksto sub 12 px kaj tuŝceloj de almenaŭ 24 px (WCAG 2.5.8).

### 1.3.3 — 2026-10-22
- Lingvonomoj en la elektilo de interfaca lingvo nun estas lokalizitaj (eksonimoj en la nuna interfaca lingvo, serĉeblaj ankaŭ laŭ angla nomo kaj endonimo); la du restantaj titoloj (IATE, Glossary & TM resources), la aria-etikedo "Legal sections" kaj la sugesto pri Ctrl+Enter estas tradukitaj. Jurdiraj tekstoj generitaj laŭ peto restas kiel redonitaj de la API.

### 1.3.2 — 2026-10-22
- Tradukaj korektoj: paĝa titolo kaj metaetikedoj sekvas la interfacan lingvon; mesaĝoj, mesaĝetoj, progresa teksto, lingvonomoj, etikedaj ĉipoj kaj la API-ŝlosila rubando estas tradukitaj; la kalkulilo #char-count ne plu malaperas post lingvoŝanĝo. Jurdiraj tekstoj kaj produktonomoj intence restas en la angla.

### 19 oktobro 2026 — versio 1.3.1
- La kontrolo de personaj datumoj antaŭ "Translate", la indikilo "kio forlasas" kaj la laŭvola loka historio (vidu 1.1.0) ĉeestas en la nuna versio: ili estis erare forigitaj en pli frua purigado kaj estis reimplementitaj (1.3.0) kun sama konduto kaj novaj testoj. La priskriboj de la ilaj kartoj kaj la alarmaj/konfirmaj mesaĝoj estas tradukitaj en la 8 lingvojn (ro, en, fr, it, es, pt, de, hu).

### 14 oktobro 2026 — versio 1.1.0
- Loka kontrolo de personaj datumoj antaŭ sendo, indikilo "kio forlasas", laŭvola serĉebla loka historio, ĉifrita `.fff.json`-sekurkopio, travidebla etikedo; testoj en `tests/fff-r8.test.mjs`.

### 12 oktobro 2026 — versio 1.0.0
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11 oktobro 2026 (tria trairo)
- La butono ⇄ funkcias ankaŭ kun la fonto "Auto-detect": ĝi uzas la lingvon detektitan en la lasta traduko (la insigno "Detected: …"), do retrotraduko por kontrolo estas unu klako; alie la mesaĝo klarigas kion fari. Kontrolite per simulita API-respondo (sen reto). CSP: haŝo rekalkulita.

### 11 oktobro 2026 (dua trairo)
- Katalogo: rapidaj filtriloj laŭ etikedoj (generitaj aŭtomate el la kartoj, neniuj novaj datumoj) kaj klavkombinoj por la serĉo (`/`, `Esc`); la butono Translate montras `Ctrl+Enter` kiel sian titolon. CSP: la haŝo de la skripto rekalkulita.

### 11 oktobro 2026
- Alirebleco: la paĝa enhavo (inkluzive de la tradukzono) nun estas envolvita en `<main>`, kaj la subtena fenestraĵo havas landmark-rolon; axe-core raportas 0 malobservojn je 1280 kaj 360 px.
- Sekureco: la enliniaj `onclick`-traktiloj estis anstataŭitaj de delegita traktilo, kaj la CSP permesas nur la propran skripton de la paĝo per SHA-256-haŝo (neniu `'unsafe-inline'` en `script-src`).
- Sen API-ŝlosilo, la eraro "Failed to fetch" estas anstataŭita de eksplicita mesaĝo, kaj la rubando "API key required" estas montrata kaj ricevas fokuson.
- La etikedo "100% Free to use" fariĝis "Free directory" (en ĉiuj 20 lingvoj): la katalogo estas senpaga, sed la AI-tradukado uzas la propran API-ŝlosilon de la uzanto, pagitan de la uzanto.
- Datumoj ĝisdatigitaj: Google Translate 249 lingvoj, DeepL 120 lingvoj; la limo de DeepL "3 documents/month" forigita (ĝi ne povis esti konfirmita). La tekstoj "Last updated" en la jurdiraj sekcioj: oktobro 2026.

**Fontoj kontrolitaj la 11.10.2026:** Vikipedio — Google Translate (249 lingvoj, septembro 2026); Vikipedio — DeepL Translator (120 lingvoj, julio 2026).

## Licenco

MIT — vidu la dosieron LICENSE

## Revizio

Revizio: 2026-10-10 (reviziita 2026-10-11) — la priskriboj en la README kongruas kun la kodo (la sola kontaktata gastigo: `api.anthropic.com`, nur por AI-tradukado / por traduki la interfacon al lingvoj sen enkonstruita traduko). Malgravaj alireblecaj korektoj (kontrasto, fokuso). Maŝina traduko povas enhavi erarojn; ne uzu ĝin sen kontrolo por oficialaj dokumentoj aŭ tiaj kun sentemaj personaj datumoj.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Resumo

TranslateHub estas unudosiera HTML-paĝo kun zorge elektita katalogo de 22 senpagaj tradukiloj plus AI-tradukilo (simpla teksto, riĉa teksto, dosieralŝuto por 8 formatoj), kiu vokas la API-on de Anthropic per la propra ŝlosilo de la uzanto, konservata en sessionStorage. La UI venas kun 20 enkonstruitaj lingvoj. La sola kontaktata gastigo estas api.anthropic.com, kaj nur kiam AI-funkcioj estas uzataj. Licenco MIT.
