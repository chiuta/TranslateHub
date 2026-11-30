# TranslateHub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Palutni nevo-kerdini:** 22 noemvri 2026

**Stari:** stabili · **Offline:** kampel internet vasch o AI-ipi-vaker-pe-kerdi le Claude-ea (thaj vasch e chiba e interfaceske save naj len ando kerdo-ando vaker-pe-kerdi); le lokalone motorosa Ollama khanchi na džal pe internet, ma kampel te avel pe kava kompjuteri jek server Ollama savo kerel buti

Chiba e interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jek lil le bi-love-ske instrumentenge vasch o vaker-pe-kerdi, le AI-ipi-vaker-pe-kerdi-torkeripnaske (Claude) ando kerdo-andar, ande jek HTML-lil.

**Pe internet:** https://chiuta.github.io/TranslateHub/

![Fotografia e ekraneski](screenshot.en.png)

## So si

TranslateHub si jek rig (`index.html`) save phandel duj chizi:

- jek lil alosardo le 22 bi-love-ske instrumentenge vasch o vaker-pe-kerdi thaj e linguistika (Google Translate, DeepL, Linguee, WordReference, MateCat, OmegaT, LibreTranslate thaj aver), thodine pe trin nivelurja: *Počinitorja*, *Maškarutne* thaj *Profesionalcja*;
- jek AI-vaker-pe-kerdi-torkeripen so xasnil o API le Anthropic-eskero (Claude), le API-chaveja save del la o xasnitori.

## Šajdipa

- Lil le kartenca vasch sako instrument (describimos, šajdipa, približno numero chibjengo, buton "Open ↗"), le rodimasa ("Search translation tools") thaj le linkurja vasch o nivelurja.
- Lokhe filterja (chips) tela o than e vaker-pe-kerdi-torkeripneskero, kerde andar o tagurja le kartengere (sar "Open source", "API"); lokhe-drumurja: `/` thovel o fokus pe rodimos, `Esc` čhinel les.
- Trin modurja AI-vaker-pe-kerdi: **Plain Text**, **Rich Text** (rig vasch formatim B / I / U / H1–H3 / listi / tabela; eksporto `.html`) thaj **File Upload**.
- Čhuripen le lilengo (maks. 2 MB): `.txt`, `.md`, `.html`, `.docx`, `.srt`, `.po`, `.csv`, `.json`; dikhipen angle thaj ladipen le lilesko vaker-pe-kerdo.
- Alosaripen e chibako andar savi (le "Auto-detect") thaj e chibako ando save, buton vasch o paruvipen (⇄; le "Auto-detect" xasnil e chib sikavdi ando palutno vaker-pe-kerdi, so del šajdipen te dikhel pe le palpale-vaker-pe-kerdi-ea), rodimos ando lil e chibengo.
- Ginavipen le semnengo thaj le lafengo, butonurja "Clear", "Copy", "↓ .txt".
- Buton "Cancel" vasch o vaker-pe-kerdi so džal.
- Chib e interfaceske: alosarno "EN" ando opral-rig. Kerde-andar vaker-pe-kerdi vasch 20 chiba (en, ro, fr, es, de, it, pt, ru, zh-Hans, ja, ar, ko, tr, pl, nl, sv, cs, hu, el, hi); vasch averčhibja e interface si vaker-pe-kerdi prekal o API Claude thaj čhutino lokalones. O lafa le dikhipnaske le personale datengere, le sikaviparne "so džal avri" thaj e istoriake si ande 8 chiba (ro, en, fr, it, es, pt, de, hu); ande aver 12 kerde-andar chiba sikavnas pe ando English.
- Legale/privatnosti rigi ande aplikacia (GDPR, thanosko le browserosko, bičhaldipa pe trito rig).
- **Lokalo motori: Ollama (opcionalo, 2.1.0):** ando panel "Translation engine" opral le modurja šaj parunes andar Claude ko jek model so kerel buti pe ćiro kompjuteri le [Ollama](https://ollama.com/)-ea. Alos e adresa (`http://localhost:11434` vaj `http://127.0.0.1:11434` - e korkori duj save mukel o CSP) thaj o nav le modeleskero, dab "Test connection" te dikhes o instalime modelja. Ande kava modo naj nevoja vasch API-chavi, vasch e mutipe le jekhto bičhaldipeske, o scan le personale datengero na kerdol (o lil na džal avri andar ćiro kompjuteri), e notica vasch Anthropic si parudi le jekhesa so phenel kaj o lil džal korkoro ko Ollama, thaj o vaker-pe-kerdi le sade lilesko, le formatime lilesko, le lilengo thaj e memoria le vaker-pe-kerdiengi xasnil o lokalo model (sistemo-pučhipen + lil prekal `/api/chat`, streaming vasch o cikne lila). O vaker-pe-kerdi e interfaceske thaj o vaker-pe-kerdi Legal/GDPR (butonurja save pučhen o API) xasnin fal o Claude thaj lesko chavi. **Limiturja:** e kvaliteta zavisil andar o model - le cikne modelja kerena vaker-pe-kerdi maj ghelo (maj but le rodzenge chiba) thaj šaj čhuven vaj lel avri lil, vaj ando kontrolin le vazhne vaker-pe-kerdi; te o browseri phenel CORS-xal, Ollama kampel te lel start le `OLLAMA_ORIGINS` thovdo ko origin kale rigako (dikh o [Ollama FAQ](https://docs.ollama.com/faq)); varesave browserja šaj phagen le kamimata andar jek HTTPS rig ko `http://localhost` (na proverime); averi portja vaj dureder Ollama serverja na si mukhle (kamas te paruvel o CSP). **Proverime korkoro pe jek simulime Ollama server** (`tests/ollama.test.mjs`), na le čačune Ollama-ea thaj čače modelenca - kampel te dikhel pe.
- **Del paše le vaker-pe-kerdipa (2.1.0):** "⚖ Compare" tela o rezultati le sade lilesko putrel duj kolonurja: A = o sikado rezultati, B = aver vaker-pe-kerdi so ćhuves (sar andar DeepL vaj Google Translate, savenge linkurja si ando lil) vaj so lines kerindoj vaker-pe-kerdi nevo le *averesa* motoroha (Claude ⇄ Ollama; mutipe le jekhto bičhaldipeske le Claude thaj e kontrola le personale datengiri xasnin). E diferenci si markime lafeskere (lokalo najlungo-jekhutno-poddrom; mare thaj cikne semna na dikhen; lolo = korkoro ando A, zeleno = korkoro ando B) le procentoha e kamutnipeski; dži ke 2500 lafa vasch sako rig; o lila sikavnas pe sar lil, nikana sar HTML.
- **Phirdo sine (2.0.0, bi paruvipen):** memoria le vaker-pe-kerdiengi le glosariosa thaj eksporto/importo TMX/XLIFF; kaja versia na čhuvel nevi funkcia vasch e memoria.

## Nevi šajdipa (1.1.0)

- **Lokali kontrola le personale datengiri angle "Translate"** (`FFF.pii`), ande saure trin modurja (sado lil, formatimo lil, lil-file): te o lil si ande leste emailurja, telefon-numerurja, IBAN, personale ID-numerurja (CNP), kartenca, IP-ja vaj chavja, khanchi na džal ko `api.anthropic.com` dži kaj na alosares "Mask the ticked items and continue", "Continue without masking" vaj "Cancel". Kerel buti ni le Ctrl+Enter. Šaj te nakhavel pe (e alosaripen ačhol).
- **Sikaviparno "so džal avri":** "↗ On "Translate", the text goes to api.anthropic.com", le sikaviparnesa (ćiro chavi, ačhardo korkoro ando tab). O lil le instrumentengo thaj o rodimos kerena buti lokalones.
- **Opcionalo lokalo istoria le vaker-pe-kerdiengi (bandi sar sistemo):** korkoro čače rezultaturja ladine andar o API; jek panel "🗂 Translation history" le lokale semantikane rodimasa (`FFF.search`), pale-xasnaripen le sursako lilesko, kopirimos, eksporto Markdown, čhinaripen, scan/maskirimos le personale datengo ande istoria.
- **Šifrime kopia vasch ačhaviben** prekal e etiketa e transparencake (`FFF.bundle`). O API-chavi ačhol ando `sessionStorage` thaj **na** džal ando ačhaviben.

### Limiturja
- O arakhipen le personale datengo si heuristiko thaj šaj te na dikhel varesosko; o maskirimos parudel e valorja le etiketenca, so šaj te paruvel o vaker-pe-kerdi.
- Ando modo "rich text" o maskirimos xasnil pe le nodurja le lilesko; o formatimos ačhol.
- E istoria si le limitosa (200 ando kerdo / ~1,5 milioni semnja).

**Kitul FFF.** Andar `fff-kit` (čhutino ando `index.html`, bi rjetako) xasnin pe o modulurja `core, label, bundle, pii, search`: etiketa e transparencake (dab pe e versia ando talpa), eksporto/importo/čhinaripen `.fff.json` le opcionalo šifrisaripnaha AES-GCM + PBKDF2, lokalo arakhipen le personale datengo thaj lokalo rodimos BM25. E politika CSP **na parudilo** ke angli versia, bin le hashurjendar `sha256` le ando-rig skriptengere (e neve stilurja si ando `<style>`, ko save si dži akana `style-src 'unsafe-inline'`; nevo host na čhutino). O vaker-pe-kerdi le neve lilengo ko fr/it/es/pt/hu/de si automatikano thaj **na proverime le manušenge save vakeren e chib sar dajake chib**. O arakhipen le personale datengo si heuristiko: šaj te na dikhel vaj te sikavel zhilo; na parudel ćiri korkori kontrola.

## Ghid le xasnitoreske

1. Putar e rig. Vasch AI-vaker-pe-kerdi, ando banero "API key required" čhuv o chavi le Anthropic ando than "Anthropic API key" thaj dab "Save key". "Clear" čhinel les; "Get key ↗" putrel e rig vasch te lel o chavi.
2. Alos o modo: "✎ Plain Text", "❡ Rich Text" vaj "⇪ File Upload".
3. Alos e chib andar savi (vaj "Auto-detect") thaj e chib ando save; ⇄ parudel len.
4. Ćhi/čhuv o lil (vaj tre o lil ando than "Drop your file here" / dab te alosares les).
5. Dab o buton **Translate** vaj `Ctrl+Enter` (`Cmd+Enter` ko macOS) ando than le lilesko.
6. Kopirin o rezultati ("⧉ Copy"), ladin les ("↓ .txt", "↓ .html" vaj "↓ Download translated file").
7. Te parunes e chib e interfaceske, dab o buton e chibako ando opral-rig thaj alos e chib; o alosaripen ačhol.
8. Vasch o lil le instrumentengo, nakh dži ko "Beginners", "Average users" vaj "Professionals" vaj xasnin o rodimos; "Open ↗" putrel e rig le instrumentesko ando nevo tab.

## Privatnosti thaj rjeta

- **Lokali thanosko:** `localStorage` — o kodo e chibako e interfaceske (`translatehub.ui_lang_pref`, `translatehub.ui_lang_name`) thaj le čhutine vaker-pe-kerdipa e interfaceske (`translatehub.ui_<code>`). `sessionStorage` — o API-chavi le Anthropic (`th_apikey`), čhindo kana phandavel pe o tab; o vaker-pe-kerdi le legale/GDPR rigengo si ačhardo ni vaxtoski ando `sessionStorage`, te mangesa les prekal o API. E aplikacia na čhuvel cookies.
- **Rjeta:** e aplikacia kontaktil `https://api.anthropic.com/v1/messages` **korkoro** kana xasnis AI-vaker-pe-kerdi vaj kana alosares jek chib e interfaceske bi kerdo-ando vaker-pe-kerdi. O lil so ćhives (vaj o ando le lilesko) thaj ćiro chavi bičhalen pe ko Anthropic; e politika e aplikaciaki phenel kaj Anthropic ačhavel le datenge dži ke 30 źive. E politika e sigurancake e rigaki (CSP) mukel kontaktura korkoro le kale hostoha (`connect-src https://api.anthropic.com`, `img-src 'self' data:`); `script-src` mukel korkoro o skripto e rigako, sikado le hashosa SHA-256, bi ando-rig handlerja. Le opcionale lokale motorosa (Ollama) o CSP mukel ni `http://localhost:11434` thaj `http://127.0.0.1:11434` (khanchi aver).
- **Dikhlo dar angle o modo AI:** opral o alosarno le modurjengo, o panel le vaker-pe-kerdiko sikavel jek notica (EN, RO, FR, ES, DE, IT, PT, HU; averi chiba lel la ando English) so phenel kaj o lil vaj o lil-file bičhalel pe ko Anthropic (SAD), le chaveja le xasnitoreskero, kaj te na čhuves personale/zhilo datenca thaj kaj khanchi na bičhalel pe angle "Translate". O lil GDPR ando aplikacia sine thodo ando jekhipen (na phenel ni kaj e aplikacia "na kerel buti le personale datenca").
- O fontura si ande lil; o parser `.docx` (mammoth.js) si pe than ando `vendor/`.
- O linkurja ando lil ko saitura le instrumentengere si sade linkurja; khanchi kamimos na kerdol pe lende dži kaj na putres len.
- Bi analitika thaj bi reklami (pal e notica ande aplikacia).

## Te kerel buti lokalones / offline

Ladin `index.html` (thaj, vasch lila `.docx`, e xangeri `vendor/`) thaj putar les ando browseri. O lil le instrumentengo thaj e interface ande 20 kerde-andar chiba kerena buti bi internet; AI-vaker-pe-kerdi kamel internet thaj API-chavi le Anthropic.

## Istoria / Changelog

### 2.1.0 — 2026-10-27
- Opcionalo lokalo motori vaker-pe-kerdiko (Ollama) le panelosa le setaripnengo, testo le phandipeske thaj sikade notice; CSP mukel ni `http://localhost:11434` thaj `http://127.0.0.1:11434` (korkoro len).
- Nevo panel "Compare": diferenci pe lafeskero nivelo maškar o sikado vaker-pe-kerdi thaj aver (čhuto vaj andar aver motori).
- Phendo kaj e memoria le vaker-pe-kerdiengi thaj o glosario si dži akana. Testurja: `tests/ollama.test.mjs` (53 kontroli, simulime Ollama thaj API; na testime le čače Ollama-ea).
- Lila ande 8 chiba (fr/it/es/pt/de/hu si automatikane, na proverime le manušenge save vakeren e chib sar dajake chib).

### 2.0.0 — 2026-10-26

- **Lokali memoria le vaker-pe-kerdiengi** (opcionalo, bandi sar sistemo; e kutija "Translation memory" paše le opcie e istoriaki): o sado lil thaj o lila `txt`/`md`/`docx` si čhinde ande propozicie; le segmentura dži akana vaker-pe-kerde (čačo jekhipen, pe jek čhoripen chibengo) si pale-xasnime ando browseri, thaj korkoro le neve segmentura bičhalen pe ko AI-vaker-pe-kerdi, ande numerime pačkipa (jek segmento so našti ando jevap lel pe pale korkoro).
- Buton "Memory & glossary": rodimos, parudipen thaj čhinaripen le ando-kerdengo; jek **glosario** vasch e akanutni čhoripen (le termenura so si čhuven pe ando instrukcie so bičhalen pe ko AI, thaj le parudipa si markime palpale); **eksporto/importo TMX 1.4 thaj XLIFF 1.2/2.0**. E memoria bešel ando `localStorage` (`translatehub.tm`, `translatehub.tm.gl`), dži ke 4000 segmentura (le maj cikne xasnime ando-kerde si čhinde angle).
- Limiturja: kamel jek čhači chib andar savi (na Auto-detect); na xasnil pe ko modo Rich Text vaj ko lila html/srt/po/csv/json; bi fuzzy matching.

### 1.3.10 — 2026-10-23

- Dostupnosti: pe ekranura so si pipinde (`pointer:coarse`) o linkurja vasch o drom, o chips le tagurjengere, o linkurja le instrumentengere, o butonurja e chibake, kopirimoske, čhinaripnaske thaj e istoriake si ciknes 44 px. Bi paruvipen pe desktopi.
- Siguranca (arakhipen pe but nivelurja): o sanitizeri vasch o vaker-pe-kerdo lil Legal & GDPR ni lel avri `<noscript>` thaj `<template>`.

### 1.3.9 — 2026-10-23

- O chavurja le lokale thanoskere si akana le prefikso `translatehub.` (`FFF.store.migrate` ando start, angle sako citipen): le datengo ačhol korkoro, thaj le phurane kopie `.fff.json` šaj te importin pe.

### 1.3.7 — 2026-10-22
- fff-kit 1.1.4: thana pipinde thaj cikno bareipen le lilesko; thana pipinde/lil thodo ko than

### 1.3.6 — 2026-10-22
- Dostupnosti: sikado inelo e fokuseski pe o panel le sursako lilesko, ko alosarne e chibengo thaj ko aver thana vasch inpuc (kontrasti ciknes 3:1).

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 le 600.000 iteraciencar, arakhipen kontra clickjacking.

### 1.3.4 — 2026-10-22
- Bi API-chavi, bi kamimos: te dabes Translate bi chavi, na kerdol ni kamimos ko api.anthropic.com (bi preflight, bi pale-probi) thaj sikavel sigo e bara le chaveski thaj jek mesaji.
- Mutipe le jekhto bičhaldipeske: jek dialogo sikavel kaj o lil džal ko api.anthropic.com le ćire korkore chaveja; khanchi na bičhalel pe dži kaj na mutines.
- Opcionalo, proverimo than vasch o model paše o chavi; le alert()/confirm() vasch bare inputurja si parudine le dialogonenca thaj toastenca ando rig.
- Mobili: bi lil tela 12 px thaj thana pipinde le 24 px ciknes (WCAG 2.5.8).

### 1.3.3 — 2026-10-22
- O nava e chibengere ando alosarno e chibako e interfaceske si akana lokalizime (ekzonimurja ando akanutni chib e interfaceske, šaj te rodes ni le English navesa thaj le endonimosa); le duj aver sluvurja (IATE, Glossary & TM resources), o aria-label "Legal sections" thaj o sikaviparno vasch Ctrl+Enter si vaker-pe-kerde. O legale lila kerde pe mangipe ačhon sar o API pale bičhalda len.

### 1.3.2 — 2026-10-22
- Vaker-pe-kerdi korekture: o anav e rigako thaj o meta-tagurja džan palal e chib e interfaceske; o mesaja, toastura, o lil le progresesko, o nava e chibengere, o tag chips thaj o banero le API-chaveske si vaker-pe-kerde; o ginavimos #char-count na našel ni palal o paruvipen e chibako. O legale lila thaj o nava le produktengere ačhon sa ando English.

### 19 oktomvri 2026 — versia 1.3.1
- E kontrola le personale datengiri angle "Translate", o sikaviparno "so džal avri" thaj e opcionalo lokali istoria (dikh 1.1.0) si ando akanutni versia: sine čhinde ande greshala ande jek purano kuripen thaj sine kerde nevo (1.3.0) le jekhe kerimaha thaj le neve testurenca. O describimata le kartengere le instrumentengere thaj o mesaja alert/mutipe si vaker-pe-kerde ande 8 chiba (ro, en, fr, it, es, pt, de, hu).

### 14 oktomvri 2026 — versia 1.1.0
- Lokali kontrola le personale datengiri angle bičhaldipen, sikaviparno "so džal avri", opcionalo lokali istoria le rodimasa, šifrime ačhaviben `.fff.json`, etiketa e transparencake; testurja ando `tests/fff-r8.test.mjs`.

### 12 oktomvri 2026 — versia 1.0.0
- 1.0.0 — 2026-10-12: e versia thaj e data e palutne nevo-kerdipaski sikavnas pe ando aplikacia

### 11 oktomvri 2026 (o trito nakhipen)
- O buton ⇄ kerel buti ni le sursa "Auto-detect": xasnil e chib sikavdi ando palutno vaker-pe-kerdi (o semno "Detected: …"), so o palpale-vaker-pe-kerdi vasch kontrola si jek dabipen; aver mesaji sikavel so te kerel. Proverimo jek simulime jevapeha le API (bi rjeta). CSP: o hashi pale-kerdo.

### 11 oktomvri 2026 (o dujto nakhipen)
- Lil: lokhe filterja pal o tagurja (kerde korkoro andar e kartenca, bi neve datenge) thaj lokhe-drumurja vasch o rodimos (`/`, `Esc`); o buton Translate sikavel `Ctrl+Enter` sar anav. CSP: o hashi le skripteskero pale-kerdo.

### 11 oktomvri 2026
- Dostupnosti: o than le rigako (le than e vaker-pe-kerdipneskero ni) si akana ando `<main>`, thaj o widgeti le zumavipnaske si le landmark role; axe-core sikavel 0 phagipa ko 1280 thaj 360 px.
- Siguranca: le ando-rig handlerja `onclick` sine parude jekhe delegatosa, thaj o CSP mukel korkoro o skripto e rigako le hashosa SHA-256 (bi `'unsafe-inline'` ando `script-src`).
- Bi API-chavi, e greshala "Failed to fetch" si parudi jek mesajesa so si sikado, thaj o banero "API key required" sikavel pe thaj lel fokus.
- O anav "100% Free to use" sine "Free directory" (ande saure 20 chiba): o lil si bi-love, ali AI-vaker-pe-kerdi xasnil o korkoro API-chavi le xasnitoreskero, so pal les.
- Datenga nevo-kerdine: Google Translate 249 chiba, DeepL 120 chiba; o limiti le DeepL-eskero "3 lila/čhon" sine čhindo (na sine šaj te pačavel pe). O lila "Last updated" ande legale rigi: oktomvri 2026.

**Surse proverime ko 11.10.2026:** Wikipedia — Google Translate (249 chiba, septemvri 2026); Wikipedia — DeepL Translator (120 chiba, julio 2026).

## Licensa

MIT — dikh o lil LICENSE

## Audito

Audito: 2026-10-10 (dikhlo pale 2026-10-11) — o describimata ando README si jekhe le kodosa (o korkoro host kontaktime: `api.anthropic.com`, korkoro vasch AI-vaker-pe-kerdi / vasch e interface ande chiba bi kerdo-ando vaker-pe-kerdi). Cikne dostupnosti korekture (kontrasti, fokus). O mašinako vaker-pe-kerdi šaj te avel le greshalenca; na xasnin les bi kontrola vasch ofičale lila vaj vasch lende le zhile personale datenca.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakti: alexio@trom.tf

## Sumaro

TranslateHub si jek HTML-lil jekhe rigaha le jek lil alosardo le 22 bi-love-ske instrumentenge vasch o vaker-pe-kerdi thaj jek AI-vaker-pe-kerdi (sado lil, formatimo lil, čhuripen le lilengo vasch 8 formatura) so kamel o API le Anthropic-eskero le ćire korkore chaveha, ačhardo ando sessionStorage. O UI avel le 20 kerde-andar chibenca. O korkoro host kontaktime si api.anthropic.com, thaj korkoro kana xasnin pe o AI-funkcie. Licensa MIT.
