# TranslateHub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 22 Novembris 2026

**Status:** stabilis · **Sine rete:** requirit interretiam ad translationem AI per Claude (et ad linguas interfaciei sine translatione inclusa); cum motore locali Ollama nihil per interretiam transit, sed requiritur servitor Ollama in hoc computatro operans

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Index instrumentorum translationis gratuitorum, cum translatore AI incluso (Claude), in uno plico HTML.

**In vivo:** https://chiuta.github.io/TranslateHub/

![Imago tegumenti](screenshot.en.png)

## Quid sit

TranslateHub est una pagina (`index.html`) quae duo coniungit:

- indicem selectum 22 instrumentorum translationis et linguisticae gratuitorum (Google Translate, DeepL, Linguee, WordReference, MateCat, OmegaT, LibreTranslate, etc.), in tres gradus ordinatorum: *Incipientes*, *Mediocres* et *Periti*;
- translatorem AI qui API Anthropic (Claude) adhibet, clave API ab usore praebita.

## Facultates

- Index cum tabellis pro singulis instrumentis (descriptio, facultates, numerus linguarum approximatus, bottone "Open ↗"), cum quaestione ("Search translation tools") et nexibus navigationis per gradus.
- Filtra celeria (chips) sub area translationis, ex tesseris tabellarum generata (e.g. "Open source", "API"); compendia: `/` focum ad quaestionem movet, `Esc` eam purgat.
- Tres modi translationis AI: **Plain Text**, **Rich Text** (taenia formandi B / I / U / H1–H3 / indices / tabula; exportatio `.html`) et **File Upload**.
- Plici impositio (max. 2 MB): `.txt`, `.md`, `.html`, `.docx`, `.srt`, `.po`, `.csv`, `.json`; praevisio et depositio plici translati.
- Electio linguae fontis (cum "Auto-detect") et linguae propositae, bottonus permutationis (⇄; cum "Auto-detect" linguam in ultima translatione detectam adhibet, quod verificationem per retrotranslationem sinit), quaestio in indice linguarum.
- Numerator litterarum et verborum, bottones "Clear", "Copy", "↓ .txt".
- Bottonus "Cancel" pro translatione in progressu.
- Lingua interfaciei: selector "EN" in taenia superiore. Translationes inclusae pro 20 linguis (en, ro, fr, es, de, it, pt, ru, zh-Hans, ja, ar, ko, tr, pl, nl, sv, cs, hu, el, hi); pro aliis linguis interfacies per API Claude traducitur et localiter servatur. Textus verificationis datorum personalium, indicatoris "quid exeat" et historiae in 8 linguis exstant (ro, en, fr, it, es, pt, de, hu); in aliis 12 linguis inclusis Anglice apparent.
- Sectiones legales/privatitatis in applicatione (GDPR, repositorium navigatri, translationes ad tertias partes).
- **Motor localis: Ollama (optionalis, 2.1.0):** in pariete "Translation engine" supra modos a Claude ad exemplar in tuo computatro currens per [Ollama](https://ollama.com/) transire potes. Elige inscriptionem (`http://localhost:11434` vel `http://127.0.0.1:11434` - solas duas quas CSP permittit) et nomen exemplaris, preme "Test connection" ut exemplaria instituta enumerentur. In hoc modo nec clavis API nec consensus primae missionis requiritur, scrutatio datorum personalium omittitur (textus computatrum tuum non relinquit), monitio de Anthropic ea substituitur quae dicit textum ad Ollama solum ire, et translationes textus simplicis, textus ditati, plicorum et memoriae translationis exemplar locale adhibent (mandatum systematis + textus per `/api/chat`, fluxus pro textibus brevibus). Translatio linguae interfaciei et translatio Legal/GDPR (bottones qui API rogant) Claude et eius clavem adhuc adhibent. **Limites:** qualitas ab exemplari pendet - exemplaria parva peius vertunt (praesertim linguas raras) et textum addere vel omittere possunt, itaque translationes graves inspice; si navigator errorem CORS nuntiat, Ollama cum `OLLAMA_ORIGINS` ad originem huius paginae posito incipiendus est (vide [Ollama FAQ](https://docs.ollama.com/faq)); quidam navigatores petitiones a pagina HTTPS ad `http://localhost` impedire possunt (non probatum); aliae portae vel servitores Ollama remoti non permittuntur (mutationem CSP requirerent). **Probatum solum contra servitorem Ollama simulatum** (`tests/ollama.test.mjs`), non cum Ollama vero et exemplaribus veris - verificandum.
- **Comparatio translationum (2.1.0):** "⚖ Compare" sub eventu textus simplicis duas columnas aperit: A = eventus ostensus, B = alia translatio quam inseris (exempli gratia ex DeepL vel Google Translate, quorum nexus in indice sunt) vel quam obtines iterum vertendo per motorem *alterum* (Claude ⇄ Ollama; consensus primae missionis Claude et verificatio datorum personalium valent). Differentiae verbum per verbum notantur (subsequentia communis longissima localis; maiusculae minusculaeque neglectae; ruber = in A solum, viridis = in B solum) cum centesima similitudinis; usque ad circiter 2500 verba in utroque latere; textus ut textus ostenduntur, numquam ut HTML.
- **Iam exstat (2.0.0, immutatum):** memoria translationis cum glossario et exportatione/importatione TMX/XLIFF; haec versio nullas novas facultates memoriae addit.

## Novae facultates (1.1.0)

- **Verificatio localis datorum personalium ante "Translate"** (`FFF.pii`), in omnibus tribus modis (textus simplex, textus ditatus, plicum): si textus continet inscriptiones electronicas, numeros telephonicos, IBAN, numeros identitatis personalis (CNP), chartas, inscriptiones IP vel claves, nihil ad `api.anthropic.com` abit donec eligis "Mask the ticked items and continue", "Continue without masking" vel "Cancel". Etiam cum Ctrl+Enter operatur. Exstingui potest (praeferentia servatur).
- **Indicator "quid exeat":** "↗ On "Translate", the text goes to api.anthropic.com", cum explicatione (clavis tua, in tabula sola servata). Index instrumentorum et quaestio localiter operantur.
- **Historia translationum localis optionalis (praedefinite exstincta):** solum eventus veri ab API accepti; paries "🗂 Translation history" cum quaestione semantica locali (`FFF.search`), reiteratione textus fontis, exscriptione, exportatione Markdown, deletione, scrutatione/obtectione datorum personalium in historia.
- **Copia subsidiaria cryptata** per tesseram perspicuitatis (`FFF.bundle`). Clavis API in `sessionStorage` manet et in copiam subsidiariam **non** intrat.

### Limites
- Detectio datorum personalium heuristica est et aliquid praetermittere potest; obtectio valores tesseris substituit, quod translationem mutare potest.
- In modo "rich text" obtectio nodis textus applicatur; formatio manet.
- Historia terminum habet (200 ingressus / ~1,5 M litterarum).

**FFF kit.** Ex `fff-kit` (in `index.html` inserto, sine rete) moduli `core, label, bundle, pii, search` adhibentur: tessera perspicuitatis (preme versionem in pede), exportatio/importatio/deletio `.fff.json` cum cryptatione optionali AES-GCM + PBKDF2, detectio localis datorum personalium et quaestio localis BM25. Consilium CSP **non mutatum est** respectu versionis prioris praeter hashes `sha256` scriptorum insertorum (novi stili in `<style>` sunt, a `style-src 'unsafe-inline'` iam praesenti comprehensi; nullus novus hospes additus est). Translationes novorum textuum in fr/it/es/pt/hu/de automaticae sunt et **a loquentibus nativis non verificatae**. Detectio datorum personalium heuristica est: praetermittere vel false notare potest; tuam ipsius verificationem non substituit.

## Manuale usoris

1. Aperi paginam. Ad translationem AI, in taenia "API key required" clavem Anthropic in campo "Anthropic API key" insere et preme "Save key". "Clear" eam delet; "Get key ↗" paginam ad clavem obtinendam aperit.
2. Elige modum: "✎ Plain Text", "❡ Rich Text" vel "⇪ File Upload".
3. Elige linguam fontis (vel "Auto-detect") et linguam propositam; ⇄ eas permutat.
4. Scribe/insere textum (vel plicum in aream "Drop your file here" trahe / preme ut eligas).
5. Preme bottonem **Translate** vel `Ctrl+Enter` (`Cmd+Enter` in macOS) in campo textus.
6. Exscribe eventum ("⧉ Copy"), onera eum ("↓ .txt", "↓ .html" vel "↓ Download translated file").
7. Ad linguam interfaciei mutandam, preme bottonem linguae in taenia superiore et elige linguam; electio memoratur.
8. Ad indicem instrumentorum, volve ad "Beginners", "Average users" vel "Professionals" vel quaestione utere; "Open ↗" situm instrumenti in nova tabula aperit.

## Privatitas et rete

- **Repositorium locale:** `localStorage` — codex linguae interfaciei (`translatehub.ui_lang_pref`, `translatehub.ui_lang_name`) et translationes interfaciei in cella repositae (`translatehub.ui_<code>`). `sessionStorage` — clavis API Anthropic (`th_apikey`), tabula clausa deleta; translatio sectionum legalium/GDPR etiam ad tempus in `sessionStorage` servatur, si per API petitur. Applicatio nullas crustulas ponit.
- **Rete:** applicatio `https://api.anthropic.com/v1/messages` **solum** contactat cum translatione AI uteris vel cum linguam interfaciei sine translatione inclusa eligis. Textus quem inseris (vel contentum plici) et clavis tua ad Anthropic mittuntur; consilium applicationis memorat Anthropic data usque ad 30 dies retinere. Consilium securitatis paginae (CSP) nexus ad hunc hospitem solum permittit (`connect-src https://api.anthropic.com`, `img-src 'self' data:`); `script-src` solum scriptum proprium paginae permittit, hash SHA-256 identificatum, sine tractatoribus insertis. Cum motore locali optionali (Ollama) CSP etiam `http://localhost:11434` et `http://127.0.0.1:11434` permittit (nihil aliud).
- **Admonitio visibilis ante modum AI:** supra selectorem modorum, paries translationis notam ostendit (EN, RO, FR, ES, DE, IT, PT, HU; aliae linguae eam Anglice accipiunt) dicentem textum vel plicum ad Anthropic (Civitates Foederatae) mitti, cum clave usoris, nulla data personalia/sensibilia inserenda esse, et nihil ante "Translate" mitti. Textus GDPR in applicatione conformatus est (non iam asserit applicationem "data personalia non tractare").
- Fontes in plico inclusi sunt; analytes `.docx` (mammoth.js) localiter in `vendor/` inclusus est.
- Nexus in indice ad situs instrumentorum nexus simplices sunt; nulla petitio ad eos fit donec eos aperis.
- Nullae analyses nullaeque reclamationes (secundum notam in applicatione).

## Usus localis / sine rete

Onera `index.html` (et, pro plicis `.docx`, fasciculum `vendor/`) et in navigatro aperi. Index instrumentorum et interfacies in 20 linguis inclusis sine interretia operantur; translatio AI nexum interretialem et clavem API Anthropic requirit.

## Historia / Acta mutationum

### 2.1.0 — 2026-10-27
- Motor translationis localis optionalis (Ollama) cum pariete configurationis, probatione nexus et monitionibus claris; CSP nunc etiam `http://localhost:11434` et `http://127.0.0.1:11434` permittit (illa sola).
- Novus paries "Compare": differentiae in gradu verborum inter translationem ostensam et aliam (insertam, vel ex altero motore).
- Notatum est memoriam translationis et glossarium iam exstare. Probationes: `tests/ollama.test.mjs` (53 verificationes, Ollama et API simulata; non probatum cum Ollama vero).
- Textus in 8 linguis (fr/it/es/pt/de/hu automatici sunt, non a nativis verificati).

### 2.0.0 — 2026-10-26

- **Memoria translationis localis** (optionalis, praedefinite exstincta; cistula "Translation memory" iuxta optiones historiae): textus simplex et plica `txt`/`md`/`docx` in sententias dividuntur; segmenta iam translata (congruentia exacta, per par linguarum) in navigatro reiterantur, et solum segmenta nova ad translatorem AI mittuntur, in fasciculis numeratis (segmentum in responso deficiens seorsum iterum temptatur).
- Bottonus "Memory & glossary": quaerere, emendare et delere ingressus; **glossarium** pro pari currenti (termini praesentes mandatis ad AI missis adduntur, et deviationes postea notantur); **exportatio/importatio TMX 1.4 et XLIFF 1.2/2.0**. Memoria in `localStorage` habitat (`translatehub.tm`, `translatehub.tm.gl`), usque ad 4000 segmenta (ingressus minime usitati primi eiciuntur).
- Limites: linguam fontis expressam requirit (non Auto-detect); non applicatur modo Rich Text nec plicis html/srt/po/csv/json; nulla congruentia dilatata.

### 1.3.10 — 2026-10-23

- Accessibilitas: in tegumentis tactilibus (`pointer:coarse`) nexus navigationis, chips tesserarum, nexus instrumentorum et bottones linguae, exscriptionis, purgationis et historiae saltem 44 px sunt. Nulla mutatio in mensa operis.
- Securitas (defensio in profundo): purgator pro textu translato Legal & GDPR nunc etiam `<noscript>` et `<template>` removet.

### 1.3.9 — 2026-10-23

- Claves repositorii localis nunc praefixo `translatehub.` utuntur (`FFF.store.migrate` in initio, ante quamlibet lectionem): data exstantia automatice servantur, et copiae subsidiariae veteres `.fff.json` adhuc importari possunt.

### 1.3.7 — 2026-10-22
- fff-kit 1.1.4: scopi tactiles et magnitudo textus minima; scopi tactiles/textus correcti

### 1.3.6 — 2026-10-22
- Accessibilitas: anulus focalis clarus in pariete textus fontis, selectoribus linguarum et aliis campis ingressus (contrastus saltem 3:1).

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, protectio contra clickjacking.

### 1.3.4 — 2026-10-22
- Sine clave API, nulla petitio: pressio Translate sine clave api.anthropic.com non iam vocat (nullum preflight, nullae repetitiones) et statim taeniam clavis et nuntium ostendit.
- Consensus primae missionis: dialogus explicat textum ad api.anthropic.com cum clave tua ire; nihil mittitur donec confirmas.
- Campus exemplaris optionalis, validatus iuxta clavem; alert()/confirm() pro ingressibus magnis dialogis et nuntiis in pagina substituta sunt.
- Mobile: nullus textus infra 12 px et scopi tactiles saltem 24 px (WCAG 2.5.8).

### 1.3.3 — 2026-10-22
- Nomina linguarum in selectore linguae interfaciei nunc localizata sunt (exonyma in lingua interfaciei currenti, quaerenda etiam per nomen Anglicum et endonymum); duo tituli reliqui (IATE, Glossary & TM resources), aria-label "Legal sections" et monitum de Ctrl+Enter translata sunt. Textus legales ad petitionem generati manent ut ab API redditi.

### 1.3.2 — 2026-10-22
- Correctiones translationis: titulus paginae et metatesserae linguam interfaciei sequuntur; nuntii, monita, textus progressus, nomina linguarum, chips tesserarum et taenia clavis API translata sunt; numerator #char-count post mutationem linguae non iam evanescit. Textus legales et nomina productorum de industria Anglice manent.

### 19 Octobris 2026 — versio 1.3.1
- Verificatio datorum personalium ante "Translate", indicator "quid exeat" et historia localis optionalis (vide 1.1.0) in versione currenti adsunt: errore in purgatione priore remota erant et (1.3.0) eadem condicione et probationibus novis reimplementata sunt. Descriptiones tabellarum instrumentorum et nuntii admonitionis/confirmationis in 8 linguas translati sunt (ro, en, fr, it, es, pt, de, hu).

### 14 Octobris 2026 — versio 1.1.0
- Verificatio localis datorum personalium ante missionem, indicator "quid exeat", historia localis quaerenda optionalis, copia subsidiaria cryptata `.fff.json`, tessera perspicuitatis; probationes in `tests/fff-r8.test.mjs`.

### 12 Octobris 2026 — versio 1.0.0
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (tertius transitus)
- Bottonus ⇄ etiam cum fonte "Auto-detect" operatur: linguam in ultima translatione detectam adhibet (insigne "Detected: …"), itaque retrotranslatio ad verificandum unus est ictus; alioquin nuntius explicat quid faciendum sit. Verificatum cum responso API simulato (sine rete). CSP: hash iterum computatus.

### 11 Octobris 2026 (secundus transitus)
- Index: filtra celeria per tesseras (sponte ex tabellis generata, nulla nova data) et compendia claviaturae pro quaestione (`/`, `Esc`); bottonus Translate `Ctrl+Enter` ut titulum ostendit. CSP: hash scripti iterum computatus.

### 11 Octobris 2026
- Accessibilitas: contentum paginae (area translationis inclusa) nunc in `<main>` involutum est, et instrumentum auxilii munus landmark habet; axe-core 0 violationes ad 1280 et 360 px nuntiat.
- Securitas: tractatores `onclick` inserti tractatore delegato substituti sunt, et CSP solum scriptum proprium paginae per hash SHA-256 permittit (nullum `'unsafe-inline'` in `script-src`).
- Sine clave API, error "Failed to fetch" nuntio expresso substituitur, et taenia "API key required" ostenditur et focum accipit.
- Tessera "100% Free to use" facta est "Free directory" (in omnibus 20 linguis): index gratuitus est, sed translatio AI clavem API propriam usoris adhibet, ab usore solutam.
- Data renovata: Google Translate 249 linguae, DeepL 120 linguae; limes DeepL "3 documents/month" remotus (confirmari non poterat). Textus "Last updated" in sectionibus legalibus: Octobris 2026.

**Fontes verificati die 11.10.2026:** Wikipedia — Google Translate (249 linguae, Septembris 2026); Wikipedia — DeepL Translator (120 linguae, Iulii 2026).

## Licentia

MIT — vide plicum LICENSE

## Recognitio

Recognitio: 2026-10-10 (recensita 2026-10-11) — descriptiones in README cum codice congruunt (solus hospes contactus: `api.anthropic.com`, solum ad translationem AI / ad interfaciem in linguas sine translatione inclusa vertendam). Correctiones accessibilitatis minores (contrastus, focus). Translatio machinalis errores continere potest; ne eam sine verificatione adhibeas pro documentis officialibus vel iis cum datis personalibus sensibilibus.

## Auctor

Alexio — Alexandru-Ionuț Chiuță. Contactus: alexio@trom.tf

## Summarium

TranslateHub est pagina HTML in uno plico cum indice selecto 22 instrumentorum translationis gratuitorum et translatore AI (textus simplex, textus ditatus, plici impositio pro 8 formis) qui API Anthropic cum clave propria usoris vocat, in sessionStorage servata. UI cum 20 linguis inclusis venit. Solus hospes contactus est api.anthropic.com, et solum cum facultates AI adhibentur. Licentia MIT.
