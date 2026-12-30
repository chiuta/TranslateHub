# TranslateHub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Zadnje ažuriranje:** 22. 11. 2026.

**Status:** stabilno · **Izvan mreže:** treba internet za AI prevođenje s Claudeom (i za jezike sučelja bez ugrađenog prijevoda); s lokalnim alatom Ollama ništa ne ide internetom, ali na ovom računalu mora raditi Ollama poslužitelj

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Imenik besplatnih alata za prevođenje s ugrađenim AI prevoditeljem (Claude), u jednoj HTML datoteci.

**Uživo:** https://chiuta.github.io/TranslateHub/

![Snimka zaslona](screenshot.en.png)

## Što je to

TranslateHub je jedna stranica (`index.html`) koja spaja dvije stvari:

- pažljivo odabran imenik od 22 besplatna alata za prevođenje i lingvistiku (Google Translate, DeepL, Linguee, WordReference, MateCat, OmegaT, LibreTranslate itd.), grupiranih u tri razine: *Početnici*, *Prosječni korisnici* i *Profesionalci*;
- AI prevoditelj koji koristi Anthropic API (Claude), s API ključem koji daje korisnik.

## Značajke

- Imenik s karticama za svaki alat (opis, značajke, približan broj jezika, gumb „Otvori ↗"), s pretraživanjem („Pretraži alate za prevođenje") i navigacijskim vezama po razinama.
- Brzi filtri (čipovi) ispod područja prevoditelja, generirani iz oznaka kartica (npr. „Otvoreni kod", „API"); prečaci: `/` prebacuje fokus na pretraživanje, `Esc` ga briše.
- Tri načina AI prevođenja: **Običan tekst**, **Obogaćeni tekst** (traka oblikovanja B / I / U / H1–H3 / popisi / tablica; izvoz u `.html`) i **Učitavanje datoteke**.
- Učitavanje datoteke (najviše 2 MB): `.txt`, `.md`, `.html`, `.docx`, `.srt`, `.po`, `.csv`, `.json`; pregled i preuzimanje prevedene datoteke.
- Izbor izvornog jezika (s „Automatsko otkrivanje") i ciljnog jezika, gumb za zamjenu (⇄; uz „Automatsko otkrivanje" koristi jezik otkriven u zadnjem prijevodu, što omogućuje provjeru povratnim prevođenjem), pretraživanje popisa jezika.
- Brojač znakova i riječi, gumbi „Očisti", „Kopiraj", „↓ .txt".
- Gumb „Otkaži" za prijevod u tijeku.
- Jezik sučelja: izbornik „EN" u gornjoj traci. Ugrađeni prijevodi za 20 jezika (en, ro, fr, es, de, it, pt, ru, zh-Hans, ja, ar, ko, tr, pl, nl, sv, cs, hu, el, hi); za ostale jezike sučelje se prevodi putem Claude API-ja i sprema lokalno. Tekstovi provjere osobnih podataka, pokazatelja „što izlazi" i povijesti postoje na 8 jezika (ro, en, fr, it, es, pt, de, hu); na ostalih 12 ugrađenih jezika prikazuju se na engleskom.
- Pravni odjeljci/odjeljci o privatnosti u aplikaciji (GDPR, pohrana u pregledniku, prijenosi trećim stranama).
- **Lokalni alat: Ollama (neobavezno, 2.1.0):** u ploči „Prevoditeljski alat" iznad načina rada možete prijeći s Claudea na model koji radi na vašem računalu s [Ollamom](https://ollama.com/). Odaberite adresu (`http://localhost:11434` ili `http://127.0.0.1:11434` - jedine dvije koje CSP dopušta) i naziv modela, pritisnite „Testiraj vezu" za popis instaliranih modela. U tom načinu nisu potrebni API ključ ni pristanak pri prvom slanju, provjera osobnih podataka se preskače (tekst ne napušta vaše računalo), obavijest o Anthropicu zamjenjuje se obavijesti da tekst ide samo Ollami, a prijevodi običnog teksta, obogaćenog teksta, datoteka i prevoditeljske memorije koriste lokalni model (sistemski upit + tekst preko `/api/chat`, strujanje za kratke tekstove). Prijevod jezika sučelja i prijevod pravnog teksta/GDPR-a (gumbi koji pozivaju API) i dalje koriste Claudea i njegov ključ. **Ograničenja:** kvaliteta ovisi o modelu - mali modeli prevode lošije (osobito rijetke jezike) i mogu dodati ili izostaviti tekst, stoga provjerite važne prijevode; ako preglednik prijavi CORS pogrešku, Ollama se mora pokrenuti s postavljenim `OLLAMA_ORIGINS` na izvor ove stranice (vidi [Ollama FAQ](https://docs.ollama.com/faq)); neki preglednici mogu blokirati zahtjeve s HTTPS stranice prema `http://localhost` (nije testirano); drugi portovi ili udaljeni Ollama poslužitelji nisu dopušteni (zahtijevali bi promjenu CSP-a). **Testirano samo na simuliranom Ollama poslužitelju** (`tests/ollama.test.mjs`), ne sa stvarnom Ollamom i stvarnim modelima - treba provjeriti.
- **Usporedba prijevoda (2.1.0):** „⚖ Usporedi" ispod rezultata običnog teksta otvara dva stupca: A = prikazani rezultat, B = drugi prijevod koji zalijepite (na primjer iz DeepL-a ili Google Translatea, čije su veze u imeniku) ili koji dobijete ponovnim prevođenjem *drugim* alatom (Claude ⇄ Ollama; vrijede Claudeov pristanak pri prvom slanju i provjera osobnih podataka). Razlike se označavaju riječ po riječ (lokalni najdulji zajednički podniz; velika i mala slova se zanemaruju; crveno = samo u A, zeleno = samo u B) uz postotak sličnosti; do otprilike 2500 riječi po strani; tekstovi se prikazuju kao tekst, nikad kao HTML.
- **Već prisutno (2.0.0, nepromijenjeno):** prevoditeljska memorija s pojmovnikom te izvoz/uvoz TMX/XLIFF; ova verzija ne dodaje nove značajke memorije.

## Nove značajke (1.1.0)

- **Lokalna provjera osobnih podataka prije „Prevedi"** (`FFF.pii`), u sva tri načina (obični tekst, obogaćeni tekst, datoteka): ako tekst sadrži e-adrese, telefonske brojeve, IBAN-ove, osobne identifikacijske brojeve (CNP), kartice, IP adrese ili ključeve, ništa ne ide na `api.anthropic.com` dok ne odaberete „Maskiraj označeno i nastavi", „Nastavi bez maskiranja" ili „Otkaži". Radi i uz Ctrl+Enter. Može se isključiti (postavka se pamti).
- **Pokazatelj „što izlazi":** „↗ Na „Prevedi" tekst ide na api.anthropic.com", s objašnjenjem (vaš ključ, čuva se samo u kartici). Imenik alata i pretraživanje rade lokalno.
- **Neobavezna lokalna povijest prijevoda (isključena prema zadanome):** samo stvarni rezultati primljeni od API-ja; ploča „🗂 Povijest prijevoda" s lokalnim semantičkim pretraživanjem (`FFF.search`), ponovnom uporabom izvornog teksta, kopiranjem, izvozom u Markdown, brisanjem, skeniranjem/maskiranjem osobnih podataka u povijesti.
- **Šifrirana sigurnosna kopija** putem oznake transparentnosti (`FFF.bundle`). API ključ ostaje u `sessionStorage` i **ne ulazi** u sigurnosnu kopiju.

### Ograničenja
- Otkrivanje osobnih podataka je heuristično i može nešto propustiti; maskiranje zamjenjuje vrijednosti oznakama, što može promijeniti prijevod.
- U načinu „obogaćeni tekst" maskiranje se primjenjuje na tekstualne čvorove; oblikovanje ostaje.
- Povijest ima ograničenje (200 unosa / ~1,5 M znakova).

**FFF kit.** Iz `fff-kit` (zalijepljen u `index.html`, bez mreže) koriste se moduli `core, label, bundle, pii, search`: oznaka transparentnosti (pritisnite verziju u podnožju), izvoz/uvoz/brisanje `.fff.json` uz neobavezno AES-GCM + PBKDF2 šifriranje, lokalno otkrivanje osobnih podataka i lokalno BM25 pretraživanje. CSP politika **nije promijenjena** u odnosu na prethodnu verziju osim `sha256` sažetaka ugrađenih skripti (novi stilovi su u `<style>`, pokriveni već postojećim `style-src 'unsafe-inline'`; nije dodan nijedan novi host). Prijevodi novih tekstova na fr/it/es/pt/hu/de su automatski i **nisu provjereni od izvornih govornika**. Otkrivanje osobnih podataka je heuristično: može propustiti ili pogrešno označiti; ne zamjenjuje vašu vlastitu provjeru.

## Korisnički vodič

1. Otvorite stranicu. Za AI prevođenje, u natpisu „Potreban je API ključ" unesite Anthropic ključ u polje „Anthropic API ključ" i pritisnite „Spremi ključ". „Očisti" ga briše; „Nabavi ključ ↗" otvara stranicu za dobivanje ključa.
2. Odaberite način: „✎ Običan tekst", „❡ Obogaćeni tekst" ili „⇪ Učitavanje datoteke".
3. Odaberite izvorni jezik (ili „Automatsko otkrivanje") i ciljni jezik; ⇄ ih zamjenjuje.
4. Utipkajte/zalijepite tekst (ili povucite datoteku u područje „Ovdje ispustite datoteku" / kliknite za odabir).
5. Pritisnite gumb **Prevedi** ili `Ctrl+Enter` (`Cmd+Enter` na macOS-u) u tekstnom polju.
6. Kopirajte rezultat („⧉ Kopiraj"), preuzmite ga („↓ .txt", „↓ .html" ili „↓ Preuzmi prevedenu datoteku").
7. Za promjenu jezika sučelja pritisnite gumb jezika u gornjoj traci i odaberite jezik; izbor se pamti.
8. Za imenik alata pomaknite se do „Početnici", „Prosječni korisnici" ili „Profesionalci" ili koristite pretraživanje; „Otvori ↗" otvara stranicu alata u novoj kartici.

## Privatnost i mreža

- **Lokalna pohrana:** `localStorage` — kod jezika sučelja (`translatehub.ui_lang_pref`, `translatehub.ui_lang_name`) i predmemorirani prijevodi sučelja (`translatehub.ui_<code>`). `sessionStorage` — Anthropic API ključ (`th_apikey`), briše se zatvaranjem kartice; prijevod pravnih odjeljaka/GDPR-a također se privremeno čuva u `sessionStorage`, ako ga zatražite putem API-ja. Aplikacija ne postavlja kolačiće.
- **Mreža:** aplikacija kontaktira `https://api.anthropic.com/v1/messages` **samo** kad koristite AI prevođenje ili kad odaberete jezik sučelja bez ugrađenog prijevoda. Tekst koji unesete (ili sadržaj datoteke) i vaš ključ šalju se Anthropicu; politika aplikacije spominje da Anthropic zadržava podatke do 30 dana. Sigurnosna politika stranice (CSP) dopušta veze samo prema ovom hostu (`connect-src https://api.anthropic.com`, `img-src 'self' data:`); `script-src` dopušta samo vlastitu skriptu stranice, identificiranu SHA-256 sažetkom, bez ugrađenih rukovatelja. S neobveznim lokalnim alatom (Ollama) CSP dopušta i `http://localhost:11434` i `http://127.0.0.1:11434` (ništa drugo).
- **Vidljivo upozorenje prije AI načina:** iznad izbornika načina, ploča prevođenja prikazuje napomenu (EN, RO, FR, ES, DE, IT, PT, HU; ostali jezici je dobivaju na engleskom) da se tekst ili datoteka šalje Anthropicu (SAD), s korisnikovim ključem, da se ne smiju unositi osobni/osjetljivi podaci i da se ništa ne šalje prije „Prevedi". GDPR tekst u aplikaciji je usklađen (više ne tvrdi da aplikacija „ne obrađuje osobne podatke").
- Fontovi su ugrađeni u datoteku; parser za `.docx` (mammoth.js) uključen je lokalno u `vendor/`.
- Veze u imeniku prema stranicama alata obične su veze; prema njima se ne šalje nikakav zahtjev dok ih ne otvorite.
- Bez analitike i bez oglasa (prema napomeni u aplikaciji).

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` (i, za `.docx` datoteke, mapu `vendor/`) i otvorite ga u pregledniku. Imenik alata i sučelje na 20 ugrađenih jezika rade bez interneta; AI prevođenje zahtijeva internetsku vezu i Anthropic API ključ.

## Povijest / Popis promjena

### 2.1.0 — 2026-10-27
- Neobavezni lokalni prevoditeljski alat (Ollama) s pločom postavki, testom veze i jasnim obavijestima; CSP sada dopušta i `http://localhost:11434` i `http://127.0.0.1:11434` (samo njih).
- Nova ploča „Usporedi": razlike na razini riječi između prikazanog prijevoda i drugog (zalijepljenog ili iz drugog alata).
- Napomenuto da prevoditeljska memorija i pojmovnik već postoje. Testovi: `tests/ollama.test.mjs` (53 provjere, simulirani Ollama i API; nije testirano sa stvarnom Ollamom).
- Tekstovi na 8 jezika (fr/it/es/pt/de/hu su automatski, bez provjere izvornih govornika).

### 2.0.0 — 2026-10-26

- **Lokalna prevoditeljska memorija** (neobavezna, isključena prema zadanome; potvrdni okvir „Prevoditeljska memorija" pored opcija povijesti): obični tekst i datoteke `txt`/`md`/`docx` dijele se na rečenice; već prevedeni segmenti (potpuno podudaranje, po jezičnom paru) ponovno se koriste u pregledniku, a AI prevoditelju šalju se samo novi segmenti, u numeriranim serijama (segment koji nedostaje u odgovoru ponovno se traži zasebno).
- Gumb „Memorija i pojmovnik": pretraživanje, uređivanje i brisanje unosa; **pojmovnik** za trenutni par (prisutni pojmovi dodaju se uputama poslanima AI-ju, a odstupanja se poslije označavaju); **izvoz/uvoz TMX 1.4 i XLIFF 1.2/2.0**. Memorija se nalazi u `localStorage` (`translatehub.tm`, `translatehub.tm.gl`), do 4000 segmenata (najmanje korišteni unosi odbacuju se prvi).
- Ograničenja: treba izričit izvorni jezik (ne „Automatsko otkrivanje"); ne primjenjuje se na način Obogaćeni tekst niti na datoteke html/srt/po/csv/json; nema neizrazitog podudaranja.

### 1.3.10 — 2026-10-23

- Pristupačnost: na dodirnim zaslonima (`pointer:coarse`) navigacijske veze, čipovi oznaka, veze alata, gumbi jezika, kopiranja, brisanja i povijesti imaju najmanje 44 px. Bez promjene na stolnom računalu.
- Sigurnost (obrana u dubini): sanitizer za preneseni pravni tekst/GDPR sada uklanja i `<noscript>` i `<template>`.

### 1.3.9 — 2026-10-23

- Ključevi lokalne pohrane sada koriste prefiks `translatehub.` (`FFF.store.migrate` pri pokretanju, prije bilo kakvog čitanja): postojeći podaci čuvaju se automatski, a stare sigurnosne kopije `.fff.json` i dalje se mogu uvesti.

### 1.3.7 — 2026-10-22
- fff-kit 1.1.4: dodirne površine i najmanja veličina teksta; dodirne površine/tekst ispravljeni

### 1.3.6 — 2026-10-22
- Pristupačnost: jasan prsten fokusa na ploči izvornog teksta, izbornicima jezika i ostalim poljima za unos (kontrast od najmanje 3:1).

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.3.4 — 2026-10-22
- Bez API ključa nema zahtjeva: pritisak na Prevedi bez ključa više ne poziva api.anthropic.com (bez preflighta, bez ponovnih pokušaja) te odmah prikazuje traku za ključ i poruku.
- Pristanak pri prvom slanju: dijalog objašnjava da tekst ide na api.anthropic.com s vašim vlastitim ključem; ništa se ne šalje dok ne potvrdite.
- Neobavezno, provjereno polje modela pored ključa; veliki unosi više ne koriste alert()/confirm(), zamijenjeni su dijalozima i obavijestima na stranici.
- Mobilni uređaji: nijedan tekst ispod 12 px i dodirne površine od najmanje 24 px (WCAG 2.5.8).

### 1.3.3 — 2026-10-22
- Nazivi jezika u izborniku jezika sučelja sada su lokalizirani (egzonimi na trenutnom jeziku sučelja, mogu se pretraživati i prema engleskom nazivu i endonimu); preostala dva naslova (IATE, Glossary & TM resources), aria-label „Legal sections" i naputak za Ctrl+Enter su prevedeni. Pravni tekstovi generirani na zahtjev ostaju onakvi kakve vrati API.

### 1.3.2 — 2026-10-22
- Ispravci prijevoda: naslov stranice i meta oznake slijede jezik sučelja; poruke, obavijesti, tekst napretka, nazivi jezika, čipovi oznaka i natpis API ključa su prevedeni; brojač #char-count više ne nestaje nakon promjene jezika. Pravni tekstovi i nazivi proizvoda namjerno ostaju na engleskom.

### 19. listopada 2026. — verzija 1.3.1
- Provjera osobnih podataka prije „Prevedi", pokazatelj „što izlazi" i neobavezna lokalna povijest (vidi 1.1.0) prisutni su u trenutnoj verziji: bili su greškom uklonjeni u ranijem čišćenju i ponovno implementirani (1.3.0) s istim ponašanjem i novim testovima. Opisi kartica alata i poruke upozorenja/potvrde prevedeni su na 8 jezika (ro, en, fr, it, es, pt, de, hu).

### 14. listopada 2026. — verzija 1.1.0
- Lokalna provjera osobnih podataka prije slanja, pokazatelj „što izlazi", neobavezna lokalna povijest s pretraživanjem, šifrirana sigurnosna kopija `.fff.json`, oznaka transparentnosti; testovi u `tests/fff-r8.test.mjs`.

### 12. listopada 2026. — verzija 1.0.0
- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026. (treći prolaz)
- Gumb ⇄ radi i s izvorom „Automatsko otkrivanje": koristi jezik otkriven u zadnjem prijevodu (oznaka „Otkriveno: …"), pa je povratno prevođenje radi provjere jedan klik; inače poruka objašnjava što učiniti. Provjereno simuliranim odgovorom API-ja (bez mreže). CSP: sažetak ponovno izračunat.

### 11. listopada 2026. (drugi prolaz)
- Imenik: brzi filtri po oznakama (generirani automatski iz kartica, bez novih podataka) i tipkovnički prečaci za pretraživanje (`/`, `Esc`); gumb Prevedi prikazuje `Ctrl+Enter` kao naslov. CSP: sažetak skripte ponovno izračunat.

### 11. listopada 2026.
- Pristupačnost: sadržaj stranice (uključujući područje prevoditelja) sada je omotan u `<main>`, a widget za podršku ima ulogu orijentira; axe-core prijavljuje 0 povreda pri 1280 i 360 px.
- Sigurnost: ugrađeni `onclick` rukovatelji zamijenjeni su delegiranim rukovateljem, a CSP dopušta samo vlastitu skriptu stranice putem SHA-256 sažetka (bez `'unsafe-inline'` u `script-src`).
- Bez API ključa, pogreška „Failed to fetch" zamijenjena je izričitom porukom, a natpis „Potreban je API ključ" prikazuje se i prima fokus.
- Oznaka „100% besplatno" postala je „Besplatni imenik" (na svih 20 jezika): imenik je besplatan, ali AI prevođenje koristi korisnikov vlastiti API ključ, koji korisnik plaća.
- Podaci ažurirani: Google Translate 249 jezika, DeepL 120 jezika; ograničenje DeepL-a „3 dokumenta/mjesec" uklonjeno (nije se moglo potvrditi). Tekstovi „Zadnje ažuriranje" u pravnim odjeljcima: listopad 2026.

**Izvori provjereni 11. 10. 2026.:** Wikipedia — Google Translate (249 jezika, rujan 2026.); Wikipedia — DeepL Translator (120 jezika, srpanj 2026.).

## Licencija

MIT — vidi datoteku LICENSE

## Revizija

Revizija: 2026-10-10 (revidirano 2026-10-11) — opisi u README-u odgovaraju kodu (jedini kontaktirani host: `api.anthropic.com`, samo za AI prevođenje / za prevođenje sučelja na jezike bez ugrađenog prijevoda). Manji ispravci pristupačnosti (kontrast, fokus). Strojni prijevod može sadržavati pogreške; ne koristite ga bez provjere za službene dokumente ili one s osjetljivim osobnim podacima.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Sažetak

TranslateHub je jednodatotečna HTML stranica s pažljivo odabranim imenikom od 22 besplatna alata za prevođenje te AI prevoditeljem (obični tekst, obogaćeni tekst, učitavanje datoteke za 8 formata) koji poziva Anthropic API s korisnikovim vlastitim ključem, pohranjenim u sessionStorage. Sučelje dolazi s 20 ugrađenih jezika. Jedini kontaktirani host je api.anthropic.com, i to samo kad se koriste AI značajke. MIT licencija.
