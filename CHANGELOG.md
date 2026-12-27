# Jurnal de modificări — TranslateHub

Format: [SemVer](https://semver.org/lang/ro/) (MAJOR.MINOR.PATCH). Istoricul complet al versiunilor anterioare este în secțiunea „Istoric / Changelog” din [README.ro.md](README.ro.md).

## 2.4.3 — 2026-12-27

- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.4.2 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.4.1 — 2026-12-26

- Nucleul AI comun (fff-ai) nu mai folosește generatoare asincrone și `for await` (sintaxă ES2018), deci pagina se încadrează din nou în pragul de compatibilitate ES2017 (înainte, scriptul comun nu putea fi citit în browserele vechi, de ex. Chrome 55 sau Firefox 52). Răspunsul curge la fel, bucată cu bucată, iar anularea și erorile se tratează identic.

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.3.5 — 2026-12-13

- SEO: canonical către domeniul propriu, Open Graph/Twitter, JSON-LD WebApplication, robots.txt, sitemap.xml; PromptVault/TranslateHub/VoiceAtelier: hreflang și JSON-LD aliniate la domeniul real.

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.10 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.5 — 2026-11-08

- Nou: contor «~N caractere / ~N tokeni» (caractere ÷ 4) lângă «Traduce», pentru textul sursă din modul curent; fără prețuri (se schimbă), fără rețea (8 limbi).

## 2.2.2 — 2026-11-03

Etapa 9: versiunea API Anthropic (anthropic-version 2026-10-21, verificată în documentația oficială la 2026-11-03) și modelele vin dintr-un singur loc, nucleul AI comun (FFF.ai); temperature/top_p/top_k nu se mai trimit niciodată (eliminate în 2026-10-21); modele retrase înlocuite.

## 2.2.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.1 — 2026-11-02

Actualizare surse (verificate la 2026-11-02). Fără schimbări de logică.

- Linkul „Get key” către cheile API Anthropic: `console.anthropic.com/settings/keys` -> `platform.claude.com/settings/keys` (consola s-a mutat; vechiul URL doar redirecționează).
- Verificate fără modificări: modelul `claude-sonnet-5-5` (activ), păstrarea datelor API de 30 de zile, Google Translate (249 de limbi), documentația Ollama (docs.ollama.com/faq).
- Fereastra Legal & GDPR (GDPR, Cookies, Impressum, Accesibilitate, Tehnologie, Termeni) are acum traduceri încorporate în ro, fr, de, es, it, pt, hu (127 de texte × 7 limbi), afișate instant și fără cheie API; celelalte limbi rămân traduse prin API, ca înainte. Descrierile, taguri-le și textele de ajutor ale cardurilor erau deja traduse în cele 7 limbi.

## 2.2.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 2.1.1 — 2026-10-31

Doar interfață (accesibilitate pe telefon, 360×740): casetele de bifare mai mici de 24 px → 24 px (WCAG 2.5.8). Fără alte schimbări de comportament.

## 2.1.0 — 2026-10-27

### Adăugat
- Motor local opțional Ollama: panoul „Motor de traducere”, adresă (localhost / 127.0.0.1, port 11434), nume model, „Testează conexiunea” (listează modelele). Fără cheie API și fără consimțământ Anthropic în acest mod; scanarea datelor personale este omisă (textul rămâne pe calculator); chip-ul „ce pleacă” și avertismentul despre Anthropic se adaptează. Funcționează în toate modurile de traducere, inclusiv memoria de traducere.
- CSP `connect-src`: adăugate `http://localhost:11434` și `http://127.0.0.1:11434` (singurele gazde noi).
- Panou „Compară”: diferență pe cuvinte (LCS) între traducerea afișată (A) și o a doua traducere (B), lipită sau obținută cu celălalt motor; procent de similaritate; B nu este interpretat ca HTML.
- Test nou `tests/ollama.test.mjs` (53 de verificări: configurare, flux NDJSON, non-stream, erori, trunchiere, diff, comparare în interfață, limbi, 360 px; Ollama și API Anthropic simulate; 0 cereri în afara lor).
- README: „Stare” și „Offline”, limitele motorului local.

### Nu s-a implementat
- Teste cu un server Ollama real și cu modele reale (calitatea traducerii, CORS din browserele reale, comportamentul `file://`): de făcut; marcate în README.
- Alte porturi sau servere Ollama la distanță (ar cere extinderea CSP și au alte implicații de confidențialitate).
- Compararea în modurile text îmbogățit și fișier; compararea a mai mult de două traduceri.
- Memoria de traducere și glosarul existau deja (2.0.0), neschimbate.
- Traducerea interfeței și a secțiunilor Legal/GDPR rămâne la Claude (nu pe modele locale mici).

## 2.0.0 — 2026-10-26

Versiunea anterioară; vezi README.ro.md.
