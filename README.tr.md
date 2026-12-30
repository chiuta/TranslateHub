# TranslateHub

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı · **Çevrimdışı:** Claude ile yapay zekâ çevirisi (ve yerleşik çevirisi olmayan arayüz dilleri) için internet gerekir; yerel Ollama motoruyla hiçbir şey internet üzerinden gitmez, ancak bu bilgisayarda çalışan bir Ollama sunucusu gerekir

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tek bir HTML dosyasında, yerleşik yapay zekâ çevirmeni (Claude) bulunan, ücretsiz çeviri araçları rehberi.

**Canlı:** https://chiuta.github.io/TranslateHub/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

TranslateHub, iki şeyi bir araya getiren tek bir sayfadır (`index.html`):

- üç düzeyde gruplandırılmış 22 ücretsiz çeviri ve dilbilim aracından oluşan seçilmiş bir rehber (Google Translate, DeepL, Linguee, WordReference, MateCat, OmegaT, LibreTranslate vb.): *Yeni başlayanlar*, *Orta düzey* ve *Profesyoneller*;
- Anthropic API'sini (Claude) kullanan, API anahtarı kullanıcı tarafından sağlanan bir yapay zekâ çevirmeni.

## Özellikler

- Her araç için kartlar içeren rehber (açıklama, özellikler, yaklaşık dil sayısı, "Open ↗" düğmesi), arama ("Search translation tools") ve düzeylere göre gezinme bağlantılarıyla.
- Çevirmen alanının altında, kartların etiketlerinden oluşturulan hızlı filtreler (çipler) (ör. "Open source", "API"); kısayollar: `/` odağı aramaya taşır, `Esc` aramayı temizler.
- Üç yapay zekâ çeviri modu: **Plain Text** (düz metin), **Rich Text** (zengin metin; B / I / U / H1–H3 / listeler / tablo biçimlendirme çubuğu; `.html` dışa aktarma) ve **File Upload** (dosya yükleme).
- Dosya yükleme (en fazla 2 MB): `.txt`, `.md`, `.html`, `.docx`, `.srt`, `.po`, `.csv`, `.json`; çevrilmiş dosyanın önizlemesi ve indirilmesi.
- Kaynak dilin ("Auto-detect" ile) ve hedef dilin seçimi, değiştirme düğmesi (⇄; "Auto-detect" ile son çeviride algılanan dili kullanır, bu da geri çeviriyle kontrol yapmayı sağlar), dil listesinde arama.
- Karakter ve sözcük sayacı, "Clear", "Copy", "↓ .txt" düğmeleri.
- Devam eden bir çeviri için "Cancel" düğmesi.
- Arayüz dili: üst çubukta "EN" seçicisi. 20 dil için yerleşik çeviriler (en, ro, fr, es, de, it, pt, ru, zh-Hans, ja, ar, ko, tr, pl, nl, sv, cs, hu, el, hi); diğer diller için arayüz Claude API'si aracılığıyla çevrilir ve yerel olarak önbelleğe alınır. Kişisel veri denetimi, "neler dışarı çıkıyor" göstergesi ve geçmişin metinleri 8 dilde bulunur (ro, en, fr, it, es, pt, de, hu); diğer 12 yerleşik dilde İngilizce görünürler.
- Uygulamada hukuki/gizlilik bölümleri (GDPR, tarayıcı depolaması, üçüncü taraflara aktarımlar).
- **Yerel motor: Ollama (isteğe bağlı, 2.1.0):** modların üstündeki "Translation engine" panelinde, Claude'dan [Ollama](https://ollama.com/) ile kendi bilgisayarınızda çalışan bir modele geçebilirsiniz. Adresi (`http://localhost:11434` veya `http://127.0.0.1:11434` - CSP'nin izin verdiği tek iki adres) ve model adını seçin, yüklü modelleri listelemek için "Test connection" düğmesine basın. Bu modda API anahtarına ve ilk gönderim onayına gerek yoktur, kişisel veri taraması atlanır (metin bilgisayarınızdan çıkmaz), Anthropic hakkındaki bildirim metnin yalnızca Ollama'ya gittiğini söyleyen bir bildirimle değiştirilir ve düz metin, zengin metin, dosya ve çeviri belleği çevirileri yerel modeli kullanır (sistem istemi + metin `/api/chat` üzerinden, kısa metinler için akış). Arayüz dili çevirisi ve Legal/GDPR çevirisi (API'ye başvuran düğmeler) yine Claude'u ve anahtarını kullanır. **Sınırlamalar:** kalite modele bağlıdır - küçük modeller daha kötü çevirir (özellikle nadir dillerde) ve metin ekleyebilir veya atlayabilir, bu yüzden önemli çevirileri kontrol edin; tarayıcı bir CORS hatası bildirirse Ollama, bu sayfanın kaynağına (origin) ayarlanmış `OLLAMA_ORIGINS` ile başlatılmalıdır ([Ollama FAQ](https://docs.ollama.com/faq) bölümüne bakın); bazı tarayıcılar bir HTTPS sayfasından `http://localhost` adresine yapılan istekleri engelleyebilir (test edilmedi); başka bağlantı noktalarına veya uzak Ollama sunucularına izin verilmez (CSP değişikliği gerektirirdi). **Yalnızca simüle edilmiş bir Ollama sunucusuna karşı test edildi** (`tests/ollama.test.mjs`), gerçek bir Ollama ve gerçek modellerle değil - kontrol edilmeli.
- **Çevirileri karşılaştırma (2.1.0):** düz metin sonucunun altındaki "⚖ Compare" iki sütun açar: A = gösterilen sonuç, B = yapıştırdığınız başka bir çeviri (örneğin rehberde bağlantıları bulunan DeepL veya Google Translate'ten) ya da *diğer* motorla (Claude ⇄ Ollama) yeniden çevirerek elde ettiğiniz çeviri; Claude'un ilk gönderim onayı ve kişisel veri denetimi geçerlidir. Farklar sözcük sözcük işaretlenir (yerel en uzun ortak altdizi; büyük/küçük harf yok sayılır; kırmızı = yalnızca A'da, yeşil = yalnızca B'de) ve bir benzerlik yüzdesi gösterilir; her tarafta yaklaşık 2500 sözcüğe kadar; metinler metin olarak gösterilir, asla HTML olarak değil.
- **Zaten mevcut (2.0.0, değişmedi):** sözlük içeren çeviri belleği ve TMX/XLIFF dışa/içe aktarma; bu sürüm yeni bellek özellikleri eklemez.

## Yeni özellikler (1.1.0)

- **"Translate" öncesinde yerel kişisel veri denetimi** (`FFF.pii`), her üç modda (düz metin, zengin metin, dosya): metin e-posta adresleri, telefon numaraları, IBAN'lar, kişisel kimlik numaraları (CNP), kartlar, IP'ler veya anahtarlar içeriyorsa, "Mask the ticked items and continue", "Continue without masking" veya "Cancel" seçeneklerinden birini seçene kadar `api.anthropic.com` adresine hiçbir şey gönderilmez. Ctrl+Enter ile de çalışır. Kapatılabilir (tercih saklanır).
- **"Neler dışarı çıkıyor" göstergesi:** "↗ On "Translate", the text goes to api.anthropic.com", bir açıklamayla (anahtarınız, yalnızca sekmede saklanır). Araç rehberi ve arama yerel olarak çalışır.
- **İsteğe bağlı yerel çeviri geçmişi (varsayılan olarak kapalı):** yalnızca API'den alınan gerçek sonuçlar; yerel anlamsal arama (`FFF.search`), kaynak metnin yeniden kullanımı, kopyalama, Markdown dışa aktarma, silme, geçmişte kişisel verilerin taranması/maskelenmesi içeren bir "🗂 Translation history" paneli.
- Şeffaflık etiketi (`FFF.bundle`) aracılığıyla **şifreli yedek**. API anahtarı `sessionStorage` içinde kalır ve yedeğe **girmez**.

### Sınırlamalar
- Kişisel veri algılama sezgiseldir ve bir şeyi gözden kaçırabilir; maskeleme değerleri etiketlerle değiştirir, bu da çeviriyi değiştirebilir.
- "Rich text" modunda maskeleme metin düğümlerine uygulanır; biçimlendirme korunur.
- Geçmişin bir üst sınırı vardır (200 kayıt / ~1,5 M karakter).

**FFF kiti.** `fff-kit` kitinden (`index.html` içine yapıştırılmış, ağ yok) `core, label, bundle, pii, search` modülleri kullanılır: şeffaflık etiketi (altbilgideki sürüme basın), isteğe bağlı AES-GCM + PBKDF2 şifrelemeli `.fff.json` dışa aktarma/içe aktarma/silme, yerel kişisel veri algılama ve yerel BM25 araması. CSP ilkesi, satır içi betiklerin `sha256` karmaları dışında önceki sürüme göre **değiştirilmedi** (yeni stiller `<style>` içindedir ve zaten mevcut olan `style-src 'unsafe-inline'` kapsamındadır; yeni bir ana makine eklenmedi). Yeni metinlerin fr/it/es/pt/hu/de dillerine çevirileri otomatiktir ve **ana dili konuşanlar tarafından doğrulanmamıştır**. Kişisel veri algılama sezgiseldir: bir şeyi kaçırabilir veya yanlışlıkla işaretleyebilir; kendi kontrolünüzün yerini tutmaz.

## Kullanım kılavuzu

1. Sayfayı açın. Yapay zekâ çevirisi için "API key required" başlığında Anthropic anahtarını "Anthropic API key" alanına girin ve "Save key" düğmesine basın. "Clear" anahtarı siler; "Get key ↗" anahtarı almak için sayfayı açar.
2. Modu seçin: "✎ Plain Text", "❡ Rich Text" veya "⇪ File Upload".
3. Kaynak dili ("Auto-detect" de olabilir) ve hedef dili seçin; ⇄ bunları değiştirir.
4. Metni yazın/yapıştırın (veya dosyayı "Drop your file here" alanına sürükleyin / seçmek için tıklayın).
5. Metin alanında **Translate** düğmesine veya `Ctrl+Enter` (macOS'ta `Cmd+Enter`) tuşlarına basın.
6. Sonucu kopyalayın ("⧉ Copy"), indirin ("↓ .txt", "↓ .html" veya "↓ Download translated file").
7. Arayüz dilini değiştirmek için üst çubuktaki dil düğmesine basın ve dili seçin; seçim hatırlanır.
8. Araç rehberi için "Beginners", "Average users" veya "Professionals" bölümüne kaydırın ya da aramayı kullanın; "Open ↗" aracın sitesini yeni bir sekmede açar.

## Gizlilik ve ağ

- **Yerel depolama:** `localStorage` — arayüz dili kodu (`translatehub.ui_lang_pref`, `translatehub.ui_lang_name`) ve önbelleğe alınmış arayüz çevirileri (`translatehub.ui_<code>`). `sessionStorage` — Anthropic API anahtarı (`th_apikey`), sekme kapatıldığında silinir; hukuki/GDPR bölümlerinin çevirisi de API aracılığıyla isterseniz geçici olarak `sessionStorage` içinde tutulur. Uygulama çerez ayarlamaz.
- **Ağ:** uygulama `https://api.anthropic.com/v1/messages` adresiyle **yalnızca** yapay zekâ çevirisini kullandığınızda veya yerleşik çevirisi olmayan bir arayüz dili seçtiğinizde bağlantı kurar. Girdiğiniz metin (veya dosya içeriği) ve anahtarınız Anthropic'e gönderilir; uygulamanın ilkesi Anthropic'in verileri 30 güne kadar saklamasından söz eder. Sayfanın güvenlik ilkesi (CSP) yalnızca bu ana makineye bağlantıya izin verir (`connect-src https://api.anthropic.com`, `img-src 'self' data:`); `script-src` yalnızca SHA-256 karmasıyla tanımlanan sayfanın kendi betiğine izin verir, satır içi işleyici yoktur. İsteğe bağlı yerel motorla (Ollama) CSP ayrıca `http://localhost:11434` ve `http://127.0.0.1:11434` adreslerine izin verir (başka hiçbir şeye değil).
- **Yapay zekâ modundan önce görünür uyarı:** mod seçicinin üstünde, çeviri paneli metnin veya dosyanın kullanıcının anahtarıyla Anthropic'e (ABD) gönderildiğini, kişisel/hassas veri girilmemesi gerektiğini ve "Translate" düğmesine basılmadan hiçbir şey gönderilmediğini belirten bir not gösterir (EN, RO, FR, ES, DE, IT, PT, HU; diğer diller notu İngilizce alır). Uygulamadaki GDPR metni uyumlu hale getirildi (artık uygulamanın "kişisel verileri işlemediğini" belirtmiyor).
- Yazı tipleri dosyaya gömülüdür; `.docx` ayrıştırıcısı (mammoth.js) yerel olarak `vendor/` içinde bulunur.
- Rehberdeki araç sitelerine giden bağlantılar düz bağlantılardır; siz açana kadar bunlara hiçbir istek yapılmaz.
- Analitik ve reklam yoktur (uygulamadaki nota göre).

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını (ve `.docx` dosyaları için `vendor/` klasörünü) indirip bir tarayıcıda açın. Araç rehberi ve 20 yerleşik dildeki arayüz internetsiz çalışır; yapay zekâ çevirisi için internet bağlantısı ve bir Anthropic API anahtarı gerekir.

## Geçmiş / Değişiklik günlüğü

### 2.1.0 — 2026-10-27
- Ayarlar paneli, bağlantı testi ve açık bildirimlerle isteğe bağlı yerel çeviri motoru (Ollama); CSP artık ayrıca `http://localhost:11434` ve `http://127.0.0.1:11434` adreslerine de izin veriyor (yalnızca bunlara).
- Yeni "Compare" paneli: gösterilen çeviri ile bir diğeri (yapıştırılmış veya diğer motordan) arasında sözcük düzeyinde farklar.
- Çeviri belleği ve sözlüğün zaten var olduğu not edildi. Testler: `tests/ollama.test.mjs` (53 kontrol, simüle edilmiş Ollama ve API; gerçek bir Ollama ile test edilmedi).
- 8 dilde metinler (fr/it/es/pt/de/hu otomatiktir, ana dili konuşanlarca doğrulanmamıştır).

### 2.0.0 — 2026-10-26

- **Yerel çeviri belleği** (isteğe bağlı, varsayılan olarak kapalı; geçmiş seçeneklerinin yanındaki "Translation memory" onay kutusu): düz metin ve `txt`/`md`/`docx` dosyaları cümlelere bölünür; daha önce çevrilmiş segmentler (tam eşleşme, dil çifti başına) tarayıcıda yeniden kullanılır ve yalnızca yeni segmentler yapay zekâ çevirmenine numaralı gruplar hâlinde gönderilir (yanıtta eksik olan bir segment tek başına yeniden denenir).
- "Memory & glossary" düğmesi: kayıtları arama, düzenleme ve silme; geçerli çift için bir **sözlük** (bulunan terimler yapay zekâya gönderilen talimatlara eklenir ve sapmalar sonradan işaretlenir); **TMX 1.4 ve XLIFF 1.2/2.0 dışa/içe aktarma**. Bellek `localStorage` içinde bulunur (`translatehub.tm`, `translatehub.tm.gl`), en fazla 4000 segment (en az kullanılan kayıtlar önce atılır).
- Sınırlamalar: açık bir kaynak dil gerekir (Auto-detect olmaz); Rich Text moduna veya html/srt/po/csv/json dosyalarına uygulanmaz; bulanık eşleştirme yoktur.

### 1.3.10 — 2026-10-23

- Erişilebilirlik: dokunmatik ekranlarda (`pointer:coarse`) gezinme bağlantıları, etiket çipleri, araç bağlantıları, dil, kopyalama, temizleme ve geçmiş düğmeleri en az 44 px'tir. Masaüstünde değişiklik yok.
- Güvenlik (derinlemesine savunma): çevrilmiş Legal & GDPR metni için temizleyici artık `<noscript>` ve `<template>` öğelerini de kaldırır.

### 1.3.9 — 2026-10-23

- Yerel depolama anahtarları artık `translatehub.` önekini kullanır (`FFF.store.migrate`, açılışta, herhangi bir okumadan önce): mevcut veriler otomatik olarak korunur ve eski `.fff.json` yedekleri hâlâ içe aktarılabilir.

### 1.3.7 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri/metin düzeltildi

### 1.3.6 — 2026-10-22
- Erişilebilirlik: kaynak metin panelinde, dil seçicilerde ve diğer giriş alanlarında belirgin odak halkası (en az 3:1 kontrast).

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama gasbına (clickjacking) karşı koruma.

### 1.3.4 — 2026-10-22
- API anahtarı yoksa istek yok: anahtar olmadan Translate'e basmak artık api.anthropic.com adresini çağırmaz (ön kontrol yok, yeniden deneme yok) ve hemen anahtar çubuğunu ve bir ileti gösterir.
- İlk gönderim onayı: bir iletişim kutusu, metnin kendi anahtarınızla api.anthropic.com adresine gittiğini açıklar; siz onaylayana kadar hiçbir şey gönderilmez.
- Anahtarın yanında isteğe bağlı, doğrulanan bir model alanı; büyük girdi için alert()/confirm() yerine sayfa içi iletişim kutuları ve bildirimler (toast) kullanıldı.
- Mobil: 12 px'in altında metin yok ve dokunma hedefleri en az 24 px (WCAG 2.5.8).

### 1.3.3 — 2026-10-22
- Arayüz dili seçicisindeki dil adları artık yerelleştirildi (geçerli arayüz dilinde eksonimler, İngilizce ada ve endonime göre de aranabilir); kalan iki başlık (IATE, Glossary & TM resources), "Legal sections" aria-label'ı ve Ctrl+Enter ipucu çevrildi. İstek üzerine üretilen hukuki metinler API'nin döndürdüğü gibi kalır.

### 1.3.2 — 2026-10-22
- Çeviri düzeltmeleri: sayfa başlığı ve meta etiketleri arayüz dilini izler; iletiler, bildirimler, ilerleme metni, dil adları, etiket çipleri ve API anahtarı başlığı çevrildi; #char-count sayacı artık dil değişiminden sonra kaybolmuyor. Hukuki metinler ve ürün adları bilerek İngilizce kalır.

### 19 Ekim 2026 — sürüm 1.3.1
- "Translate" öncesindeki kişisel veri denetimi, "neler dışarı çıkıyor" göstergesi ve isteğe bağlı yerel geçmiş (bkz. 1.1.0) güncel sürümde mevcuttur: daha önceki bir temizlikte yanlışlıkla kaldırılmışlardı ve aynı davranış ve yeni testlerle yeniden uygulandılar (1.3.0). Araç kartlarının açıklamaları ve uyarı/onay iletileri 8 dile çevrildi (ro, en, fr, it, es, pt, de, hu).

### 14 Ekim 2026 — sürüm 1.1.0
- Göndermeden önce yerel kişisel veri denetimi, "neler dışarı çıkıyor" göstergesi, isteğe bağlı aranabilir yerel geçmiş, şifreli `.fff.json` yedek, şeffaflık etiketi; testler `tests/fff-r8.test.mjs` içinde.

### 12 Ekim 2026 — sürüm 1.0.0
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026 (üçüncü geçiş)
- ⇄ düğmesi "Auto-detect" kaynağıyla da çalışır: son çeviride algılanan dili kullanır ("Detected: …" rozeti), böylece kontrol için geri çeviri tek bir tıklamadır; aksi hâlde ileti ne yapılacağını açıklar. Simüle edilmiş bir API yanıtıyla doğrulandı (ağ yok). CSP: karma yeniden hesaplandı.

### 11 Ekim 2026 (ikinci geçiş)
- Rehber: etiketlere göre hızlı filtreler (kartlardan otomatik oluşturulur, yeni veri yok) ve arama için klavye kısayolları (`/`, `Esc`); Translate düğmesi başlık olarak `Ctrl+Enter` gösterir. CSP: betik karması yeniden hesaplandı.

### 11 Ekim 2026
- Erişilebilirlik: sayfa içeriği (çevirmen alanı dahil) artık `<main>` içine alındı ve destek parçacığı (widget) bir landmark rolüne sahip; axe-core 1280 ve 360 px'te 0 ihlal bildiriyor.
- Güvenlik: satır içi `onclick` işleyicileri yetkilendirilmiş (delegated) bir işleyiciyle değiştirildi ve CSP yalnızca sayfanın kendi betiğine SHA-256 karmasıyla izin veriyor (`script-src` içinde `'unsafe-inline'` yok).
- API anahtarı yoksa "Failed to fetch" hatası açık bir iletiyle değiştirildi ve "API key required" başlığı görüntülenip odak alıyor.
- "100% Free to use" etiketi "Free directory" oldu (20 dilin hepsinde): rehber ücretsizdir, ancak yapay zekâ çevirisi kullanıcının kendi, ücretini kendisinin ödediği API anahtarını kullanır.
- Veriler güncellendi: Google Translate 249 dil, DeepL 120 dil; DeepL'in "ayda 3 belge" sınırı kaldırıldı (doğrulanamadı). Hukuki bölümlerdeki "Last updated" metinleri: Ekim 2026.

**11.10.2026 tarihinde kontrol edilen kaynaklar:** Wikipedia — Google Translate (249 dil, Eylül 2026); Wikipedia — DeepL Translator (120 dil, Temmuz 2026).

## Lisans

MIT — LICENSE dosyasına bakın

## Denetim

Denetim: 2026-10-10 (2026-10-11 tarihinde gözden geçirildi) — README'deki açıklamalar kodla örtüşüyor (bağlantı kurulan tek ana makine: `api.anthropic.com`, yalnızca yapay zekâ çevirisi / yerleşik çevirisi olmayan dillere arayüz çevirisi için). Küçük erişilebilirlik düzeltmeleri (kontrast, odak). Makine çevirisi hata içerebilir; resmî belgeler veya hassas kişisel veriler içeren belgeler için kontrol etmeden kullanmayın.

## Yazar

Alexio — Alexandru-Ionuț Chiuță. İletişim: alexio@trom.tf

## Özet

TranslateHub, 22 ücretsiz çeviri aracından oluşan seçilmiş bir rehberin yanı sıra, kullanıcının sessionStorage içinde saklanan kendi anahtarıyla Anthropic API'sini çağıran bir yapay zekâ çevirmeni (düz metin, zengin metin, 8 biçim için dosya yükleme) içeren tek dosyalı bir HTML sayfasıdır. Arayüz 20 yerleşik dille gelir. Bağlantı kurulan tek ana makine api.anthropic.com'dur ve yalnızca yapay zekâ özellikleri kullanıldığında. MIT lisansı.
