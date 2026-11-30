# TranslateHub

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md)

**Versiune:** 2.4.0 · **Ultima actualizare:** 2026-11-29

**Stare:** stabil · **Offline:** cere internet pentru traducerea AI cu Claude (și limbile fără traducere încorporată); cu motorul local Ollama nu trimite nimic pe internet, dar cere un server Ollama pornit pe acest calculator

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Director de instrumente gratuite de traducere, cu un traducător AI integrat (Claude), într-un singur fișier HTML.

**Live:** https://chiuta.github.io/TranslateHub/

![Captura de ecran](screenshot.ro.png)

## Ce este

TranslateHub este o pagină unică (`index.html`) care combină două lucruri:

- un director curatoriat de 22 de instrumente gratuite de traducere și lingvistică (Google Translate, DeepL, Linguee, WordReference, MateCat, OmegaT, LibreTranslate etc.), grupate pe trei niveluri: *Beginners*, *Average* și *Professionals*;
- un traducător AI care folosește API-ul Anthropic (Claude), cu cheia API furnizată de utilizator.

## Funcții

- Director cu fișe pentru fiecare instrument (descriere, caracteristici, număr aproximativ de limbi, buton „Open ↗"), cu căutare („Search translation tools") și link-uri de navigare pe niveluri.
- Filtre rapide (chips) sub zona traducătorului, generate din etichetele cardurilor (ex. „Open source”, „API”); scurtături: `/` mută focusul pe căutare, `Esc` o golește.
- Trei moduri de traducere cu AI: **Plain Text**, **Rich Text** (bară de formatare B / I / U / H1–H3 / liste / tabel; export `.html`) și **File Upload**.
- Încărcare de fișiere (max. 2 MB): `.txt`, `.md`, `.html`, `.docx`, `.srt`, `.po`, `.csv`, `.json`; previzualizare și descărcarea fișierului tradus.
- Alegerea limbii sursă (cu „Auto-detect") și a limbii țintă, buton de inversare (⇄; cu „Auto-detect” folosește limba detectată la ultima traducere, ceea ce permite verificarea prin retraducere), căutare în lista de limbi.
- Contor de caractere și cuvinte, butoane „Clear", „Copy", „↓ .txt".
- Buton „Cancel" pentru o traducere în curs.
- Limba interfeței: selector „EN" în bara de sus. Traduceri încorporate pentru 20 de limbi (en, ro, fr, es, de, it, pt, ru, zh-Hans, ja, ar, ko, tr, pl, nl, sv, cs, hu, el, hi); pentru alte limbi interfața este tradusă prin API-ul Claude și păstrată în cache local. Textele pentru verificarea datelor personale, indicatorul „ce pleacă” și istoric există în 8 limbi (ro, en, fr, it, es, pt, de, hu); în celelalte 12 limbi încorporate apar în engleză.
- Secțiuni juridice/de confidențialitate în aplicație (GDPR, stocare în browser, transferuri către terți).
- **Motor local: Ollama (opțional, 2.1.0):** în panoul „Motor de traducere” de deasupra modurilor poți trece de la Claude la un model care rulează pe propriul calculator, prin [Ollama](https://ollama.com/). Alegi adresa (`http://localhost:11434` sau `http://127.0.0.1:11434` - singurele două permise de CSP) și numele modelului, apoi „Testează conexiunea” listează modelele instalate. În acest mod nu e nevoie de cheie API și nici de consimțământul pentru prima trimitere, scanarea datelor personale este omisă (textul nu iese de pe calculator), avertismentul despre Anthropic este înlocuit de unul care spune că textul merge doar la Ollama, iar traducerile în modurile text simplu, text îmbogățit, fișier și memoria de traducere folosesc modelul local (prompt de sistem + text prin `/api/chat`, flux continuu pentru texte scurte). Traducerea interfeței și a secțiunilor Legal/GDPR (butoanele care cer API-ului) rămân la Claude, cu cheia lui. **Limite:** calitatea depinde de model - modelele mici traduc mai prost (mai ales limbile rare) și pot adăuga sau omite text, deci verifică traducerile importante; dacă browserul raportează o eroare CORS, Ollama trebuie pornit cu `OLLAMA_ORIGINS` setat la originea acestei pagini (vezi [FAQ Ollama](https://docs.ollama.com/faq)); unele browsere pot bloca cererile de la o pagină HTTPS către `http://localhost` (netestat); alte porturi sau servere Ollama la distanță nu sunt permise (ar cere schimbarea CSP). **Testat doar cu un server Ollama simulat** (`tests/ollama.test.mjs`), nu cu un Ollama real și modele reale - de verificat.
- **Compararea traducerilor (2.1.0):** „⚖ Compară”, sub rezultatul din modul text simplu, deschide două coloane: A = rezultatul afișat, B = altă traducere pe care o lipești (de exemplu din DeepL sau Google Translate, ale căror linkuri sunt în director) sau pe care o obții traducând din nou cu *celălalt* motor (Claude ⇄ Ollama; se aplică consimțământul pentru prima trimitere către Claude și verificarea datelor personale). Diferențele sunt marcate cuvânt cu cuvânt (cea mai lungă subsecvență comună, local; majusculele ignorate; roșu = doar în A, verde = doar în B), cu un procent de similaritate; până la circa 2500 de cuvinte pe parte; textele sunt afișate ca text, niciodată ca HTML.
- **Existente deja (2.0.0, neschimbate):** memoria de traducere cu glosar și export/import TMX/XLIFF; această versiune nu adaugă funcții noi de memorie.

## Funcții noi (1.1.0)

- **Verificare locală de date personale înainte de „Translate”** (`FFF.pii`), în toate cele trei moduri (text simplu, text formatat, fișier): dacă textul conține e-mailuri, telefoane, IBAN, CNP, carduri, IP sau chei, nimic nu pleacă spre `api.anthropic.com` până nu alegi „Maschează bifatele și continuă”, „Continuă fără mascare” sau „Anulează”. Funcționează și cu Ctrl+Enter. Se poate opri (preferința se păstrează).
- **Indicator „ce pleacă”:** „↗ La «Traduce», textul pleacă spre api.anthropic.com”, cu explicație (cheia ta, păstrată doar în filă). Directorul de instrumente și căutarea rulează local.
- **Istoric local de traduceri, opțional (oprit implicit):** doar rezultate reale primite de la API; panou „🗂 Istoric traduceri” cu căutare locală după sens (`FFF.search`), reluarea textului sursă, copiere, export Markdown, ștergere, scanare/mascare de date personale în istoric.
- **Copie criptată** prin eticheta de transparență (`FFF.bundle`). Cheia API rămâne în `sessionStorage` și **nu** intră în copie.

### Limite
- Detecția de date personale este euristică și poate rata ceva; mascarea înlocuiește valorile cu etichete, ceea ce poate schimba traducerea.
- În modul „text formatat” mascarea se aplică nodurilor de text; formatarea rămâne.
- Istoricul are plafon (200 intrări / ~1,5 M caractere).

**Kit FFF.** Din `fff-kit` (lipit în `index.html`, fără rețea) se folosesc modulele `core, label, bundle, pii, search`: etichetă de transparență (apasă versiunea din subsol), export/import/ștergere `.fff.json` cu criptare opțională AES-GCM + PBKDF2, detecția locală de date personale și căutarea locală BM25. Politica CSP **nu a fost schimbată** față de versiunea anterioară în afară de hash-urile `sha256` ale scripturilor inline (stilurile noi sunt în `<style>`, acoperit de `style-src 'unsafe-inline'` deja prezent; nu s-a adăugat nicio gazdă nouă). Traducerile textelor noi în fr/it/es/pt/hu/de sunt automate și **neverificate nativ**. Detecția de date personale este euristică: poate rata sau semnala greșit; nu înlocuiește verificarea ta.

## Manual de utilizare

1. Deschideți pagina. Pentru traducerea cu AI, în bannerul „API key required" introduceți cheia Anthropic în câmpul „Anthropic API key" și apăsați „Save key". „Clear" o șterge; „Get key ↗" deschide pagina de obținere a cheii.
2. Alegeți modul: „✎ Plain Text", „❡ Rich Text" sau „⇪ File Upload".
3. Alegeți limba sursă (sau „Auto-detect") și limba țintă; ⇄ le inversează.
4. Scrieți/lipiți textul (sau trageți fișierul în zona „Drop your file here" / faceți clic pentru a-l alege).
5. Apăsați butonul **Translate** sau `Ctrl+Enter` (`Cmd+Enter` pe macOS) în câmpul de text.
6. Copiați rezultatul („⧉ Copy"), descărcați-l („↓ .txt", „↓ .html" sau „↓ Download translated file").
7. Pentru a schimba limba interfeței, apăsați butonul de limbă din bara de sus și alegeți limba; alegerea se reține.
8. Pentru directorul de instrumente, derulați la „Beginners", „Average users" sau „Professionals" sau folosiți căutarea; „Open ↗" deschide site-ul instrumentului într-o filă nouă.

## Confidențialitate și rețea

- **Stocare locală:** `localStorage` — codul limbii interfeței (`translatehub.ui_lang_pref`, `translatehub.ui_lang_name`) și traducerile de interfață păstrate în cache (`ui_<cod>`). `sessionStorage` — cheia API Anthropic (`th_apikey`), ștearsă la închiderea filei; tot în `sessionStorage` se păstrează temporar traducerea secțiunilor juridice/GDPR, dacă o cereți prin API. Aplicația nu setează cookie-uri.
- **Rețea:** aplicația contactează `https://api.anthropic.com/v1/messages` **doar** când folosiți traducerea cu AI sau când alegeți o limbă de interfață fără traducere încorporată. Textul introdus (sau conținutul fișierului) și cheia dumneavoastră sunt trimise către Anthropic; politica aplicației menționează păstrarea datelor de către Anthropic până la 30 de zile. Politica de securitate a paginii (CSP) permite conexiuni doar către acest host (`connect-src https://api.anthropic.com`, `img-src 'self' data:`); `script-src` permite doar scriptul propriu, identificat prin hash SHA-256, fără handler-e inline. Cu motorul local opțional (Ollama), CSP permite și `http://localhost:11434` și `http://127.0.0.1:11434` (nimic altceva).
- **Avertisment vizibil înainte de modul AI:** deasupra selectorului de moduri, panoul de traducere afișează o notă (EN, RO, FR, ES, DE, IT, PT, HU; celelalte limbi o primesc în engleză) care spune că textul sau fișierul sunt trimise la Anthropic (SUA), cu cheia utilizatorului, că nu trebuie introduse date personale/sensibile și că nimic nu se trimite înainte de „Translate”. Textul GDPR din aplicație a fost aliniat (nu mai afirmă că aplicația „nu prelucrează date personale”).
- Fonturile sunt încorporate în fișier; parserul `.docx` (mammoth.js) este inclus local în `vendor/`.
- Link-urile din director către site-urile instrumentelor sunt simple legături; nu se face nicio cerere către ele până nu le deschideți.
- Fără analitice și fără reclame (conform notei din aplicație).

## Rulare locală / offline

Descărcați `index.html` (și, pentru fișiere `.docx`, folderul `vendor/`) și deschideți-l în browser. Directorul de instrumente și interfața în cele 20 de limbi încorporate funcționează fără internet; traducerea AI necesită conexiune la internet și o cheie API Anthropic.

## Istoric / Changelog

### 2.1.0 — 2026-10-27
- Motor local opțional de traducere (Ollama), cu panou de setări, test de conexiune și avertismente clare; CSP permite acum și `http://localhost:11434` și `http://127.0.0.1:11434` (doar acestea).
- Panou nou „Compară”: diferențe pe cuvinte între traducerea afișată și alta (lipită sau obținută cu celălalt motor).
- Notat că memoria de traducere și glosarul existau deja. Teste: `tests/ollama.test.mjs` (53 de verificări, Ollama și API simulate; netestat cu un Ollama real).
- Texte în 8 limbi (fr/it/es/pt/de/hu sunt automate, neverificate de vorbitori nativi).

### 2.0.0 — 2026-10-26

- **Memorie de traducere locală** (opțională, oprită implicit; caseta „Memorie de traducere” lângă opțiunile de istoric): textul simplu și fișierele `txt`/`md`/`docx` sunt împărțite pe propoziții; segmentele deja traduse (potrivire exactă, pe perechea de limbi) sunt reutilizate din browser, iar spre traducătorul AI pleacă doar segmentele noi, în loturi numerotate (un segment lipsă din răspuns se reia separat).
- Buton „Memorie și glosar”: căutare, editare și ștergere de intrări; **glosar propriu** pe perechea curentă (termenii prezenți intră în instrucțiunile trimise AI, iar abaterile sunt semnalate după traducere); **export/import TMX 1.4 și XLIFF 1.2/2.0**. Memoria stă în `localStorage` (`translatehub.tm`, `translatehub.tm.gl`), maximum 4000 de segmente (cele mai puțin folosite sunt eliminate).
- Limite: necesită limbă sursă explicită (nu „Auto-detect”); nu se aplică modului Rich Text și fișierelor html/srt/po/csv/json; fără potrivire aproximată (fuzzy).

### 1.3.9 — 2026-10-23

- Cheile din stocarea locală folosesc acum prefixul `translatehub.` (`FFF.store.migrate` la pornire, înainte de orice citire): datele existente se păstrează automat, iar copiile `.fff.json` vechi se pot importa în continuare.

### 1.3.7 — 2026-10-22
- fff-kit 1.1.4: ținte tactile și text minim; ținte tactile/text corectate

### 1.3.6 — 2026-10-22
- Accesibilitate: inel de focalizare clar la panoul textului-sursă, la selectoarele de limbă și la celelalte câmpuri (contrast de cel puțin 3:1).

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 de iterații, protecție anti-clickjacking.

### 1.3.4 — 2026-10-22
- Fără cheie API, nicio cerere: apăsarea Traduce fără cheie nu mai apelează api.anthropic.com (fără preflight, fără reîncercări) și afișează imediat bara pentru cheie și un mesaj.
- Consimțământ la prima trimitere: un dialog explică faptul că textul pleacă la api.anthropic.com cu propria ta cheie; nu se trimite nimic până nu confirmi.
- Câmp opțional, validat, pentru model, lângă cheie; alert()/confirm() pentru textele mari au fost înlocuite cu dialoguri și notificări în pagină.
- Mobil: niciun text sub 12 px și ținte tactile de cel puțin 24 px (WCAG 2.5.8).

### 1.3.3 — 2026-10-22
- Numele limbilor din selectorul limbii interfeței sunt acum localizate (exonime în limba curentă a interfeței, căutabile și după numele englez sau endonim); cele două antete rămase (IATE, Glossary & TM resources), aria-label-ul „Secțiuni juridice” și indiciul Ctrl+Enter sunt traduse. Textele juridice generate la cerere rămân cele returnate de API.

### 1.3.2 — 2026-10-22
- Corecturi de traducere: titlul paginii și meta-etichetele urmează limba interfeței; mesajele, notificările, textul de progres, numele limbilor, etichetele și bannerul cheii API sunt traduse; contorul de caractere nu mai dispare la schimbarea limbii. Textele juridice și numele produselor rămân intenționat în engleză.

### 19 octombrie 2026 — versiunea 1.3.1
- Verificarea datelor personale înainte de „Translate”, indicatorul „ce pleacă” și istoricul local opțional (vezi 1.1.0) sunt prezente în versiunea curentă: fuseseră eliminate din greșeală într-o curățare anterioară și au fost reimplementate (1.3.0) cu același comportament și teste noi. Descrierile cardurilor de instrumente și mesajele de alertă/confirmare sunt traduse în cele 8 limbi (ro, en, fr, it, es, pt, de, hu).

### 14 octombrie 2026 — versiunea 1.1.0
- Verificare locală de date personale înainte de trimitere, indicator „ce pleacă”, istoric local opțional căutabil, copie criptată `.fff.json`, etichetă de transparență; teste în `tests/fff-r8.test.mjs`.

### 12 octombrie 2026 — versiunea 1.0.0
- 1.0.0 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație

### 11 octombrie 2026 (a treia trecere)
- Butonul ⇄ funcționează și cu sursa „Auto-detect”: folosește limba detectată la ultima traducere (insigna „Detected: …”), așa încât retraducerea pentru verificare e un singur clic; altfel mesajul explică ce de făcut. Verificat cu un răspuns API simulat (fără rețea). CSP: hash recalculat.

### 11 octombrie 2026 (a doua trecere)
- Director: filtre rapide pe etichete (generate automat din carduri, fără date noi) și scurtături de tastatură pentru căutare (`/`, `Esc`); butonul Translate arată `Ctrl+Enter` ca titlu. CSP: hash-ul scriptului recalculat.

### 11 octombrie 2026
- Accesibilitate: conținutul paginii (inclusiv zona traducătorului) este acum încadrat în `<main>`, iar widgetul de sprijin are rol de reper; axe-core raportează 0 încălcări la 1280 și 360 px.
- Securitate: handler-ele `onclick` inline au fost înlocuite cu un handler delegat, iar CSP permite doar scriptul propriu prin hash SHA-256 (fără `'unsafe-inline'` în `script-src`).
- Fără cheie API, eroarea „Failed to fetch” este înlocuită cu un mesaj explicit, iar bannerul „API key required” se afișează și primește focus.
- Eticheta „100% Free to use” a devenit „Free directory” (în toate cele 20 de limbi): directorul e gratuit, dar traducerea AI folosește cheia API proprie, plătită de utilizator.
- Date actualizate: Google Translate 249 limbi, DeepL 120 limbi; limita „3 documente/lună” DeepL eliminată (nu a putut fi confirmată). Textele „Last updated” din secțiunile juridice: octombrie 2026.

**Surse verificate la 11.10.2026:** Wikipedia — Google Translate (249 limbi, septembrie 2026); Wikipedia — DeepL Translator (120 limbi, iulie 2026).

## Licență

MIT — vezi fișierul LICENSE

## Audit

Audit: 2026-10-10 (revizuit 2026-10-11) — descrierile din README corespund codului (singurul host contactat: `api.anthropic.com`, doar la traducerea AI / la traducerea interfeței în limbi fără traducere încorporată). Corecturi minore de accesibilitate (contrast, focus). Traducerea automată poate conține erori; nu o folosiți fără verificare pentru documente oficiale sau cu date personale sensibile.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Contact: alexio@trom.tf

## Rezumat

TranslateHub este o pagină HTML într-un singur fișier cu un director curatoriat de 22 de instrumente gratuite de traducere plus un traducător AI (text simplu, text îmbogățit, încărcare de fișiere pentru 8 formate) care apelează API-ul Anthropic cu cheia proprie a utilizatorului, păstrată în sessionStorage. Interfața vine cu 20 de limbi integrate. Singura gazdă contactată este api.anthropic.com, și doar când se folosesc funcțiile AI. Licență MIT.

## Comparator pentru mai multe traduceri (2.4.0)

- Sub „⚖ Compară” poți adăuga acum până la două traduceri lipite în plus (C, D), lângă A și B, cu butonul „＋ Adaugă încă o traducere”. Un tabel arată similitudinea la nivel de cuvânt pentru fiecare pereche, iar fiecare traducere în plus arată diferențele față de A. Calcul în browser; **nu se trimite nimic**, fără cereri noi de rețea. Glosarul personal din memoria de traducere exista deja (2.0.0) și rămâne neschimbat. Textele noi în fr/it/es/pt/de/hu sunt traduceri asistate de AI. Test: `tests/multi-compare.test.mjs` (date sintetice).
