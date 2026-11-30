# TranslateHub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Nusha:** 2.3.3 · **Soñki yañartma:** 2026 senesi qasım 22

**Vaziyet:** muvafaqiyetli · **Oflayn:** Claude ile suniy zekâ tercimesi (ve yerleşik tercimesi olmağan interfeys tilleri) içün internet kerek; yerli Ollama motorı ile hiç bir şey internet orayından keçmey, amma bu kompyuterde işleyğen bir Ollama serveri kerek

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Bir HTML dosyasında, yerleşik suniy zekâ tercimanı (Claude) olğan, bedava tercime aletleriniñ rehberi.

**Canlı:** https://chiuta.github.io/TranslateHub/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

TranslateHub eki şeyni birleştirgen bir saifedir (`index.html`):

- üç seviyede toplanğan 22 bedava tercime ve tilcilik aletinden ibaret saylanğan rehber (Google Translate, DeepL, Linguee, WordReference, MateCat, OmegaT, LibreTranslate ve ilâh.): *Baştan oğraşqanlar*, *Orta seviye* ve *Peşekârlar*;
- Anthropic API'sinden (Claude) faydalanğan, API açqıçını qullanıcı bergen bir suniy zekâ tercimanı.

## İmkânlar

- Er alet içün kartalar olğan rehber (tarif, hususiyetler, taqribiy til sayısı, "Open ↗" düymesi), qıdırma ("Search translation tools") ve seviyelerge köre kezinti bağlantıları ile.
- Tercimanlıq saasınıñ astında, kartalarnıñ etiketlerinden yaratılğan tez süzgüçler (çiplar) (meselâ "Open source", "API"); qısqa yollar: `/` diqqatnı qıdırmağa keçirir, `Esc` onı temizler.
- Üç suniy zekâ tercime rejimi: **Plain Text** (oñay metin), **Rich Text** (zengin metin; B / I / U / H1–H3 / cedveller / tablica format çubuğı; `.html` ihraç) ve **File Upload** (dosya yüklemek).
- Dosya yüklemek (azamiy 2 MB): `.txt`, `.md`, `.html`, `.docx`, `.srt`, `.po`, `.csv`, `.json`; tercime etilgen dosyanıñ evelcedem baqışı ve endirilmesi.
- Menba tilni ("Auto-detect" ile) ve maqsat tilni saylamaq, almaştırma düymesi (⇄; "Auto-detect" ile soñki tercimede añlanğan tilni qullanır, bu da keri tercime ile teşkermege imkân bere), til cedvelinde qıdırma.
- Işaret ve söz sayğıcı, "Clear", "Copy", "↓ .txt" düymeleri.
- Devam etken tercime içün "Cancel" düymesi.
- Interfeys tili: yuqarı çubuqta "EN" saylağıcı. 20 til içün yerleşik tercimeler (en, ro, fr, es, de, it, pt, ru, zh-Hans, ja, ar, ko, tr, pl, nl, sv, cs, hu, el, hi); başqa tiller içün interfeys Claude API vasıtasınen tercime etile ve yerli olaraq saqlana. Şahsiy malümat teşkerüvi, "neler çıqa" kösterici ve tarihnıñ metinleri 8 tilde bar (ro, en, fr, it, es, pt, de, hu); qalğan 12 yerleşik tilde olar inglizce kösterile.
- Ilovede yuridik/mahfiylik bölükleri (GDPR, brauzer saqlama yeri, üçünci taraflarğa berilüv).
- **Yerli motor: Ollama (ihtiyariy, 2.1.0):** rejimlerniñ üstündeki "Translation engine" panelinde Claude'dan [Ollama](https://ollama.com/) ile öz kompyuteriñizde işleyğen modelge keçe bilesiñiz. Adresni (`http://localhost:11434` yaki `http://127.0.0.1:11434` - CSP'niñ ruhset bergen yalıñız eki adresi) ve modelniñ adını saylañız, qurulğan modelleri kösterüv içün "Test connection" düymesine basıñız. Bu rejimde API açqıçı ve ilk yiberüv razılığı kerek degil, şahsiy malümat taramı keçirile (metin kompyuteriñizden çıqmay), Anthropic aqqında haber metinniñ yalıñız Ollama'ğa ketkenini köstergen haber ile almaştırıla, ve oñay metin, zengin metin, dosya ve tercime hafızası tercimeleri yerli modelni qullana (sistema istegi + metin `/api/chat` orayından, qısqa metinler içün aqım). Interfeys tilini tercime etüv ve Legal/GDPR tercimesi (API'den soraġan düymeler) yine Claude'nı ve onıñ açqıçını qullana. **Çekler:** sıfat modelge bağlı - kiçik modeller añsız (ögelikle az tarqalğan tillerde) tercime etip metin ilâve yaki taşlay bilir, onıñ içün ehemiyetli tercimelerni teşkeriñiz; eger brauzer CORS hatasını bildirse, Ollama bu saifeniñ menşesine (origin) tayin etilgen `OLLAMA_ORIGINS` ile başlatılmalı ([Ollama FAQ](https://docs.ollama.com/faq) baqıñız); bazı brauzerler HTTPS saifesinden `http://localhost` adresine sorawlarnı toqtata bilir (teşkerilmedi); başqa portlarğa yaki uzaq Ollama serverlerine ruhset yoq (CSP deñiştirmek kerek olur edi). **Yalıñız taqlit etilgen Ollama serverinde teşkerildi** (`tests/ollama.test.mjs`), kerçek Ollama ve kerçek modellerinen degil - teşkerilmek kerek.
- **Tercimelerni teñleştirmek (2.1.0):** oñay metin netijesiniñ astındaki "⚖ Compare" eki sütun açar: A = kösterilgen netije, B = siz yapıştırğan başqa tercime (meselâ rehberde bağlantıları olğan DeepL yaki Google Translate'ten) yaki *başqa* motornen (Claude ⇄ Ollama) yañıdan tercime etip alğanıñız; Claude'nıñ ilk yiberüv razılığı ve şahsiy malümat teşkerüvi tatbiq etile. Farqlar söz-söz işaretlene (yerli eñ uzun umumiy altsıra; baş/kiçik arif ögelikke alınmay; qırmızı = yalıñız A'da, yeşil = yalıñız B'de) ve beñzeşlik yüzdesi ile; er tarafta taqribiy 2500 sözge qadar; metinler metin kibi kösterile, hiç bir vaqıt HTML kibi degil.
- **Evelden bar (2.0.0, deñişmedi):** lugat ile tercime hafızası ve TMX/XLIFF ihraç/idhal; bu nusha yañı hafıza imkânları qoşmay.

## Yañı imkânlar (1.1.0)

- **"Translate"dan evel yerli şahsiy malümat teşkerüvi** (`FFF.pii`), üç rejimde de (oñay metin, zengin metin, dosya): eger metinde elektron poçta adresleri, telefon nomerleri, IBAN'lar, şahsiy kimlik nomerleri (CNP), kartalar, IP'ler yaki açqıçlar olsa, "Mask the ticked items and continue", "Continue without masking" yaki "Cancel" saylamağanıñızğa qadar `api.anthropic.com`'ğa hiç bir şey yiberilmey. Ctrl+Enter ile de işley. Onı ögelikke qapatmaq mümkün (tercih saqlana).
- **"Neler çıqa" kösterici:** "↗ On "Translate", the text goes to api.anthropic.com", añlatma ile (siziñ açqıçıñız, yalıñız sekmede saqlana). Alet rehberi ve qıdırma yerli olaraq işley.
- **İhtiyariy yerli tercime tarihı (ögelikke qapalı):** yalıñız API'den alınğan kerçek netijeler; yerli manaviy qıdırma (`FFF.search`), menba metinni qaytadan qullanuv, kopiyalamaq, Markdown ihraç, silmek, tarihte şahsiy malümatnı taramaq/maskalamaq olğan "🗂 Translation history" paneli.
- Açıqlıq etiketi (`FFF.bundle`) vasıtasınen **şifrelengen zapas nusha**. API açqıçı `sessionStorage`'de qala ve zapas nushağa **kirmey**.

### Çekler
- Şahsiy malümatnı añlamaq evristikdir ve bir şeyni qaçıra bilir; maskalamaq qıymetlerni etiketlerge almaştıra, bu da tercimeni deñiştire bilir.
- "Rich text" rejiminde maskalamaq metin düğümlerine tatbiq etile; format saqlana.
- Tarihnıñ sıñırı bar (200 yazı / ~1,5 M işaret).

**FFF kiti.** `fff-kit`'ten (`index.html`ge yapıştırılğan, tarmaqsız) `core, label, bundle, pii, search` modulleri qullanıla: açıqlıq etiketi (altbilgidegi nushağa basıñız), ihtiyariy AES-GCM + PBKDF2 şifrelemesi ile `.fff.json` ihraç/idhal/silüv, yerli şahsiy malümat añlamaq ve yerli BM25 qıdırması. CSP siyaseti, içindeki skriptlerniñ `sha256` heşlerinden maada, evelki nushağa köre **deñiştirilmedi** (yañı stiller `<style>`de, onıñ içün de evelden bar olğan `style-src 'unsafe-inline'` tesir ete; yañı host qoşulmadı). Yañı metinlerniñ fr/it/es/pt/hu/de tillerine tercimeleri avtomatikdir ve **ana tilinde laf etkenler tarafından teşkerilmedi**. Şahsiy malümat añlamaq evristikdir: bir şeyni qaçıra yaki yañlış işaretley bilir; öz teşkerüviñizniñ yerini tutmay.

## Qullanıcı rehberi

1. Saifeni açıñız. Suniy zekâ tercimesi içün "API key required" lentasında Anthropic açqıçını "Anthropic API key" meydanına kirsetiñiz ve "Save key"ge basıñız. "Clear" onı siler; "Get key ↗" açqıçnı almaq içün saifeni açar.
2. Rejimni saylañız: "✎ Plain Text", "❡ Rich Text" yaki "⇪ File Upload".
3. Menba tilni ("Auto-detect" de ola bile) ve maqsat tilni saylañız; ⇄ olarnı almaştıra.
4. Metinni yazıñız/yapıştırıñız (yaki dosyanı "Drop your file here" saasına sürüñiz / saylamaq içün basıñız).
5. Metin meydanında **Translate** düymesine yaki `Ctrl+Enter` (macOS'ta `Cmd+Enter`) basıñız.
6. Netijeni kopiyalañız ("⧉ Copy"), endiriñiz ("↓ .txt", "↓ .html" yaki "↓ Download translated file").
7. Interfeys tilini deñiştirmek içün yuqarı çubuqtaki til düymesine basıñız ve tilni saylañız; saylav ögrenile.
8. Alet rehberi içün "Beginners", "Average users" yaki "Professionals"ge qadar aşağı keziñiz yaki qıdırmanı qullanıñız; "Open ↗" aletniñ saytını yañı sekmede açar.

## Mahfiylik ve tarmaq

- **Yerli saqlama yeri:** `localStorage` — interfeys tili kodu (`translatehub.ui_lang_pref`, `translatehub.ui_lang_name`) ve keşlenken interfeys tercimeleri (`translatehub.ui_<code>`). `sessionStorage` — Anthropic API açqıçı (`th_apikey`), sekme qapatılğanda silinir; yuridik/GDPR bölüklerniñ tercimesi de, eger onı API vasıtasınen iste etseñiz, muvaqqat olaraq `sessionStorage`'de saqlana. Ilove hiç bir cookie qoymay.
- **Tarmaq:** ilove `https://api.anthropic.com/v1/messages` adresine **yalıñız** suniy zekâ tercimesini qullanğanıñızda yaki yerleşik tercimesi olmağan interfeys tilini saylağanıñızda baqlana. Kirsetilgen metin (yaki dosya mündericesi) ve açqıçıñız Anthropic'ke yiberile; ilovenıñ siyaseti Anthropic'niñ malümatnı 30 künge qadar saqlağanını añdıra. Saifeniñ emniyet siyaseti (CSP) yalıñız bu hostqa baqlanmağa ruhset bere (`connect-src https://api.anthropic.com`, `img-src 'self' data:`); `script-src` yalıñız SHA-256 heşi ile belgilengen saifeniñ öz skriptine ruhset bere, içindeki işleyiciler yoq. İhtiyariy yerli motor (Ollama) ile CSP ayrıca `http://localhost:11434` ve `http://127.0.0.1:11434`ke ruhset bere (başqa hiç bir şeyge degil).
- **Suniy zekâ rejiminden evel körünür ihtar:** rejim saylağıcınıñ üstünde tercime paneli metin yaki dosyanıñ qullanıcınıñ açqıçı ile Anthropic'ke (ABŞ) yiberilgenini, şahsiy/hassas malümat kirsetmemek kerekligini ve "Translate"ge basılmağanğa qadar hiç bir şey yiberilmegenini bildirgen bir not kösterir (EN, RO, FR, ES, DE, IT, PT, HU; qalğan tiller onı inglizce ala). Ilovedeki GDPR metni muvafıqlaştırıldı (artıq ilovenıñ "şahsiy malümatnı işlemegenini" bildirmey).
- Şriftler dosyağa ornatılğan; `.docx` parseri (mammoth.js) yerli olaraq `vendor/`te buluna.
- Rehberdeki aletlerniñ saytlarına bağlantılar oñay bağlantılar; siz açmağanğa qadar olarğa hiç bir soraw yapılmay.
- Analitika ve reklâma yoq (ilovedeki nota köre).

## Yerli / oflayn işletüv

`index.html`ni (ve `.docx` dosyaları içün `vendor/` papkasını) endirip brauzerde açıñız. Alet rehberi ve 20 yerleşik tildeki interfeys internetsiz işley; suniy zekâ tercimesi içün internet bağlantısı ve Anthropic API açqıçı kerek.

## Tarih / Deñişiklikler jurnalı

### 2.1.0 — 2026-10-27
- Sazlamalar paneli, bağlantı teşkerüvi ve añlaşıqlı haberler ile ihtiyariy yerli tercime motorı (Ollama); CSP endi ayrıca `http://localhost:11434` ve `http://127.0.0.1:11434`ke de ruhset bere (yalıñız olarğa).
- Yañı "Compare" paneli: kösterilgen tercime ile başqası (yapıştırılğan yaki başqa motordan) arasında söz seviyesinde farqlar.
- Tercime hafızası ve lugatnıñ evelden barlığı qayd etildi. Teşkerüvler: `tests/ollama.test.mjs` (53 teşkerüv, taqlit etilgen Ollama ve API; kerçek Ollama ile teşkerilmedi).
- 8 tilde metinler (fr/it/es/pt/de/hu avtomatik, ana tilinde laf etkenler tarafından teşkerilmedi).

### 2.0.0 — 2026-10-26

- **Yerli tercime hafızası** (ihtiyariy, ögelikke qapalı; tarih parametrleriniñ yanındaki "Translation memory" belgi qutusı): oñay metin ve `txt`/`md`/`docx` dosyaları cümlelerge bölüne; evelden tercime etilgen segmentler (tam kelişme, til çifti başına) brauzerde qaytadan qullanıla, ve yalıñız yañı segmentler suniy zekâ tercimanına numeralanğan toplamlar ile yiberile (cevapta eksik olğan segment yalıñız başına qaytadan denele).
- "Memory & glossary" düymesi: yazılarnı qıdırmaq, deñiştirmek ve silmek; cari çift içün **lugat** (bar terminler suniy zekâğa yiberilgen talimatlarğa qoşula, ve çetleşmeler soñra işaretlene); **TMX 1.4 ve XLIFF 1.2/2.0 ihraç/idhal**. Hafıza `localStorage`'de yaşay (`translatehub.tm`, `translatehub.tm.gl`), 4000 segmentke qadar (eñ az qullanılğan yazılar evel taşlana).
- Çekler: açıq menba til kerek (Auto-detect degil); Rich Text rejimine yaki html/srt/po/csv/json dosyalarına tatbiq etilmey; bulanıq kelişme yoq.

### 1.3.10 — 2026-10-23

- Erişilebilirlik: tuşlanğan ekranlarda (`pointer:coarse`) kezinti bağlantıları, etiket çipleri, alet bağlantıları, til, kopiyalamaq, temizlemek ve tarih düymeleri eñ az 44 px. Masaüstünde deñişiklik yoq.
- Emniyet (qatlamlı qorçalav): tercime etilgen Legal & GDPR metni içün temizleyici endi `<noscript>` ve `<template>`ni de çıqara.

### 1.3.9 — 2026-10-23

- Yerli saqlama açqıçları endi `translatehub.` önekini qullana (`FFF.store.migrate` başlanğıçta, er bir oqumadan evel): bar olğan malümat avtomatik saqlana, ve eski `.fff.json` zapas nushaları evelgi kibi idhal etile bile.

### 1.3.7 — 2026-10-22
- fff-kit 1.1.4: tuşlama maqsatları ve eñ kiçik metin ölçüsi; tuşlama maqsatları/metin tüzetildi

### 1.3.6 — 2026-10-22
- Erişilebilirlik: menba metin paneli, til saylağıçları ve başqa kirsetüv meydanlarında añlaşıqlı diqqat halqası (eñ az 3:1 kontrast).

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: 600.000 tekrarlı PBKDF2, clickjacking'ke qarşı qorçalav.

### 1.3.4 — 2026-10-22
- API açqıçı yoq – soraw yoq: açqıçsız Translate'ge basmaq endi api.anthropic.com'nı çağırmay (preflight yoq, qaytadan denemeler yoq) ve derhal açqıç çubuğını ve haber kösterir.
- İlk yiberüv razılığı: diyalog metinniñ öz açqıçıñız ile api.anthropic.com'ğa ketkenini añlata; tasdıqlağanıñızğa qadar hiç bir şey yiberilmey.
- Açqıçnıñ yanında ihtiyariy, teşkerile bilgen model meydanı; büyük kirsetüv içün alert()/confirm() saife içindeki diyaloglar ve toast'lar ile almaştırıldı.
- Mobil: 12 px'ten kiçik metin yoq ve tuşlama maqsatları eñ az 24 px (WCAG 2.5.8).

### 1.3.3 — 2026-10-22
- Interfeys tili saylağıçındaki til adları endi yerlileştirildi (cari interfeys tilinde ekzonimler, inglizce ad ve endonim boyunca da qıdırıla); qalğan eki başlıq (IATE, Glossary & TM resources), "Legal sections" aria-label ve Ctrl+Enter ipucı tercime etildi. İstek boyunca yaratılğan yuridik metinler API qaytarğanı kibi qala.

### 1.3.2 — 2026-10-22
- Tercime tüzetmeleri: saife başlığı ve meta etiketleri interfeys tilini ardınca keter; haberler, toast'lar, ilerleme metni, til adları, etiket çipleri ve API açqıçı lentası tercime etildi; #char-count sayğıcı til deñiştirgennen soñra endi yoq olmay. Yuridik metinler ve mahsul adları qasten inglizce qala.

### 2026 senesi ekim 19 — 1.3.1 nushası
- "Translate"dan evel şahsiy malümat teşkerüvi, "neler çıqa" kösterici ve ihtiyariy yerli tarih (baqıñız 1.1.0) cari nushada bar: olar evelki temizlikte yañlışlıqnen çıqarılğan edi ve aynı davranış ve yañı teşkerüvler ile qaytadan yapıldı (1.3.0). Alet kartalarınıñ tarifleri ve alert/tasdıqlav haberleri 8 tilge tercime etildi (ro, en, fr, it, es, pt, de, hu).

### 2026 senesi ekim 14 — 1.1.0 nushası
- Yiberüvden evel yerli şahsiy malümat teşkerüvi, "neler çıqa" kösterici, ihtiyariy qıdırılabilgen yerli tarih, şifrelengen `.fff.json` zapas nusha, açıqlıq etiketi; teşkerüvler `tests/fff-r8.test.mjs`te.

### 2026 senesi ekim 12 — 1.0.0 nushası
- 1.0.0 — 2026-10-12: nusha ve soñki yañartma tarihı ilovede kösterile

### 2026 senesi ekim 11 (üçünci keçiş)
- ⇄ düymesi "Auto-detect" menbası ile de işley: soñki tercimede añlanğan tilni qullana ("Detected: …" nişanı), onıñ içün teşkerüv içün keri tercime bir basuvdır; aksi halde haber ne yapmaq kerekligini añlata. Taqlit etilgen API cevabı ile teşkerildi (tarmaqsız). CSP: heş qaytadan esaplandı.

### 2026 senesi ekim 11 (ekinci keçiş)
- Rehber: etiketler boyunca tez süzgüçler (kartalardan avtomatik yaratıla, yañı malümat yoq) ve qıdırma içün klaviatura qısqa yolları (`/`, `Esc`); Translate düymesi başlıq olaraq `Ctrl+Enter`ni kösterir. CSP: skript heşi qaytadan esaplandı.

### 2026 senesi ekim 11
- Erişilebilirlik: saife mündericesi (tercimanlıq saası da) endi `<main>`ge ora ve destek vidjeti landmark rolüne sahip; axe-core 1280 ve 360 px'te 0 ihlâl bildire.
- Emniyet: içindeki `onclick` işleyiciler delege etilgen bir işleyici ile almaştırıldı, ve CSP yalıñız saifeniñ öz skriptine SHA-256 heşi ile ruhset bere (`script-src`te `'unsafe-inline'` yoq).
- API açqıçısız "Failed to fetch" hatası açıq bir haber ile almaştırıldı, ve "API key required" lentası kösterile ve diqqat ala.
- "100% Free to use" yazısı "Free directory" oldu (20 tilniñ ekisinde de): rehber bedava, amma suniy zekâ tercimesi qullanıcınıñ öz API açqıçını qullana, onıñ aqını qullanıcı töley.
- Malümat yañartıldı: Google Translate 249 til, DeepL 120 til; DeepL'niñ "ayda 3 vesiqa" çegi çıqarıldı (tasdıqlanamadı). Yuridik bölüklerdeki "Last updated" metinleri: 2026 senesi ekim.

**11.10.2026 tarihında teşkerilgen menbalar:** Wikipedia — Google Translate (249 til, 2026 senesi eylül); Wikipedia — DeepL Translator (120 til, 2026 senesi temmuz).

## Lisenziya

MIT — LICENSE dosyasına baqıñız

## Tedqiqat

Tedqiqat: 2026-10-10 (2026-10-11 tarihinde qaytadan baqıldı) — README'deki tariflerniñ kodqa uyğunlığı bar (baqlanğan yalıñız host: `api.anthropic.com`, yalıñız suniy zekâ tercimesi / yerleşik tercimesi olmağan tillerge interfeys tercimesi içün). Kiçik erişilebilirlik tüzetmeleri (kontrast, diqqat). Maşina tercimesi hata ola bile; resmiy vesiqalar yaki hassas şahsiy malümat olğan vesiqalar içün teşkermey qullanmañız.

## Müellif

Alexio — Alexandru-Ionuț Chiuță. Alâqa: alexio@trom.tf

## Hulâsa

TranslateHub — 22 bedava tercime aletinden ibaret saylanğan rehberi ve qullanıcınıñ sessionStorage'de saqlanğan öz açqıçı ile Anthropic API'sini çağırğan suniy zekâ tercimanı (oñay metin, zengin metin, 8 format içün dosya yüklemek) olğan, bir dosyalı HTML saifesidir. UI 20 yerleşik til ile kele. Baqlanğan yalıñız host — api.anthropic.com, ve yalıñız suniy zekâ imkânları qullanılğanda. MIT lisenziyası.
