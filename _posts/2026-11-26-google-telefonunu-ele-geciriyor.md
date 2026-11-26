---
title: "Google Telefonunu Ele Geçiriyor: Kölesi Olmana Az Kaldı"
description: "Google, kendisine kimliğini vermeyen geliştiricilerin uygulamalarını telefonunda engelleyecek. Kilitlenmeye günler kaldı. 5 dakikada Rekabet Kurumu'na şikâyet ederek dur de."
nav: freeandroid
---
{%- assign now_s = site.time | date: '%s' | plus: 0 -%}
{%- assign end_s = '2027-01-01 00:00:00 +0000' | date: '%s' | plus: 0 -%}
{%- assign days = end_s | minus: now_s | divided_by: 86400.0 | ceil | at_least: 0 -%}
<div class="countdown">
  <p class="countdown-lede">Telefonun senin olmaktan çıkmak üzere.</p>
  <span class="countdown-number" data-deadline="2027-01-01T00:00:00Z">{{ days }}</span>
  <span class="countdown-label">kilitlenmeye kalan gün</span>
</div>

<figure class="wide">
  <img src="../assets/img/yazilar/freeandroid/kapak.svg" alt="Google telefonunu ele geçiriyor. Telefon ekranında: Uygulama kurulamadı, bu uygulamanın geliştiricisi Google'a kayıtlı değil." width="1200" height="630">
</figure>

Telefonunu sen aldın. Parasını sen ödedin. Ama yakında üzerine ne kuracağına **Google karar verecek.**

Google, kendisine kayıt olmayan geliştiricilerin **bütün** uygulamalarını Android telefonlarda engelliyor. Sana sormadan, sessiz bir güncellemeyle. İstisna yok: dünyadaki bütün sertifikalı Android cihazlar, bütün uygulamalar.

Buna "güvenlik" diyorlar. Biz başka bir şey görüyoruz: **senin cihazın üzerinde Google'ın tam kontrolü.**

## Ne oluyor?

Bir uygulamanın telefonuna kurulabilmesi için onu yapan kişinin önce Google'a şunları vermesi gerekecek:

- 💸 Google'a **ücret** ödemek
- 🪪 **Resmî kimlik belgesi** teslim etmek
- 🔑 İmzalama anahtarlarını ve bütün uygulamalarını Google'a bildirmek
- 📜 Google'ın **şartlarını** kabul etmek

Bunu yapmayan geliştiricinin uygulaması telefonunda **kurulamayacak.** Play Store'da olmasa bile. F-Droid'den indirsen bile. Arkadaşın yapmış olsa bile.

<figure>
  <img src="../assets/img/yazilar/freeandroid/bugun-ve-2027.svg" alt="Bugün: APK indir, kur, uygulama çalışır. Kilitlenmeden sonra: APK indir, Google kaydı kontrol edilir, kayıtsızsa kurulamaz." width="1200" height="520" loading="lazy">
</figure>

Türkiye'de telefondan gelen internet trafiğinin **yaklaşık %74'ü** Android'den geliyor. Yani bu hepimizi ilgilendiriyor.

## "Ama bir kaçış yolu bıraktılar" mı?

Bıraktılar. Ama bu bir yol değil, **tuzak kapısı.**

<div class="trapdoor">
<h3>Kayıtsız bir uygulamayı kurmak için yapman gerekenler</h3>
<ol>
<li>Ayarlar'da derleme numarasına <strong>yedi kez</strong> dokunup geliştirici modunu aç.</li>
<li>"Baskı altında mısın?" diye soran korkutucu uyarıları geç.</li>
<li>PIN kodunu gir.</li>
<li>Telefonu yeniden başlat.</li>
<li><strong>24 saat bekle.</strong></li>
<li>Geri dön, yeni uyarıları da geç.</li>
<li>"7 gün izin ver" ya da "süresiz izin ver"i seç.</li>
<li>Riskleri anladığını bir kez daha onayla.</li>
<li>Kurarken yine "Yine de yükle"ye bas.</li>
</ol>
<p><strong>Dokuz adım ve 24 saat bekleme.</strong> Hem de zaten senin olan bir telefona uygulama kurmak için. Üstelik bu yol Google Play Hizmetleri'nin içinde çalışıyor. Yani Google onu istediği an, sana sormadan kapatabilir.</p>
</div>

Sıradan bir kullanıcı bunu yapmaz. Google da bunu biliyor. Bu yol, kimse kullanmasın diye bu kadar zor yapıldı.

## Kimi vuruyor?

<div class="impact-cards">
<div class="impact-card">
<h3>Seni</h3>
<p>Android'i "açık" olduğu için seçtin. Artık yalnızca Google'ın onayladığı uygulamaları kurabileceksin.</p>
</div>
<div class="impact-card dev">
<h3>Geliştiricileri</h3>
<p>Bir gencin ilk uygulaması bile Google'a kimlik vermeden kimsenin telefonuna kurulamayacak.</p>
</div>
<div class="impact-card gov">
<h3>Hepimizi</h3>
<p>Hangi uygulamanın yaşayacağına, hesap vermeyen tek bir yabancı şirket karar verecek.</p>
</div>
</div>

## Şimdiye kadar neler oldu?

<figure>
  <img src="../assets/img/yazilar/freeandroid/takvim.svg" alt="Ağustos 2025: plan duyuruldu. 8 Ocak 2026: Rekabet Kurulu soruşturma açtı. Şubat 2026: açık mektup. 19 Mart 2026: kaçış yolunun ayrıntıları. 30 Eylül 2026: ilk aşama dört ülkede başladı. 1 Ocak 2027: kilitlenme." width="900" height="610" loading="lazy">
</figure>

En önemli gelişme Türkiye'den: **Rekabet Kurulu, 8 Ocak 2026'da Google hakkında soruşturma açtı ve bu program da soruşturmanın içinde.** Yani dosya açık ve şu an tam sesimizi duyurma zamanı.

## Kim ne diyor?

<div class="quote">
<p>"Yürürlüğe girerse bu kayıt zorunluluğu, F-Droid projesini ve diğer özgür ve açık kaynak uygulama kaynaklarını bugün bildiğimiz hâliyle bitirecek."</p>
<cite>— <a href="https://f-droid.org/en/2025/09/29/google-developer-registration-decree.html">F-Droid</a></cite>
</div>
<div class="quote">
<p>"Bir kapı kurduğunuzda, yetkilileri sevmedikleri şeyleri engellemek için onu kullanmaya davet edersiniz. Bir veri tabanı kurduğunuzda da hükümetleri ona erişmeye davet edersiniz."</p>
<cite>— <a href="https://www.eff.org/deeplinks/2025/11/application-gatekeeping-ever-expanding-pathway-internet-censorship">Electronic Frontier Foundation (EFF)</a></cite>
</div>
<div class="quote">
<p>"Bu politika, Android için yazılım yazan herkesin gerçek kimliğini, tek bir şirketin kontrolündeki merkezî bir veri tabanında topluyor."</p>
<cite>— <a href="https://brave.com/blog/keep-android-open/">Brave</a></cite>
</div>
<div class="quote">
<p>"Google'ın Apple'a özenmesi, Android'in açık mirasını dağıtma tehdidi yaratıyor."</p>
<cite>— <a href="https://arstechnica.com/gadgets/2026/03/with-developer-verification-googles-apple-envy-threatens-to-dismantle-androids-open-legacy/">Ars Technica</a></cite>
</div>

Yazar Cory Doctorow ise bu plana kısaca ["Darth Android"](https://pluralistic.net/2025/09/01/fulu/) diyor.

<p class="source-note">Alıntılar İngilizceden çevrilmiştir.</p>

## "Ama bu güvenlik için değil mi?"

Hayır. Kimlik istemek kodu güvenli yapmaz. Kötü niyetli biri de kayıt olabilir. F-Droid'in hatırlattığı gibi, Google Play'in kendisinde bile defalarca zararlı uygulama çıktı. Bilgisayarına program kurarken kimseden izin almıyorsun. **Telefon da senin cihazın.**

## Şikâyet işe yarar mı?

Evet. Rekabet Kurulu 2018'de Android yüzünden Google'a **yaklaşık 93 milyon TL** ceza kesti. Bugün de soruşturma açık ve Kurul bu programı inceliyor. Senin şikâyetin, bu kuralın Türkiye'de gerçek insanları etkilediğini resmî olarak kayda geçiriyor.

**Kural gelmeden ses çıkarmazsak, sonra çok geç olacak.**

## 5 dakikada Rekabet Kurumu'na şikâyet et

İhtiyacın olan tek şey **e-Devlet şifren.** Ücretsiz. İstersen kimliğin gizli kalıyor.

**1. Başvuru sayfasına gir.** [edevlet.rekabet.gov.tr](https://edevlet.rekabet.gov.tr/) adresine e-Devlet ile gir. **"Rekabet İhlali Başvurularının Alınması"**na tıkla.

<figure>
  <img src="../assets/img/yazilar/freeandroid/adim-1.webp" alt="Rekabet Kurumu başvuru listesi; Rekabet İhlali Başvurularının Alınması bağlantısı okla gösteriliyor." width="1100" height="683" loading="lazy">
</figure>

**2. "Gerçek Kişi Tarafından"ı seç.**

<figure>
  <img src="../assets/img/yazilar/freeandroid/adim-2.webp" alt="Başvuran türü seçimi; Gerçek Kişi Tarafından seçeneği okla gösteriliyor." width="1100" height="403" loading="lazy">
</figure>

**3. Bilgilerini doldur, aşağıdaki metni "Konu" kutusuna yapıştır ve Kaydet'e bas.** Kimliğin gizli kalsın istiyorsan **"Başvuran Kimliğinin Gizli Tutulmasını Talep Ediyorum"** kutusunu işaretle.

<figure>
  <img src="../assets/img/yazilar/freeandroid/adim-3.webp" alt="Başvuru formu; Konu kutusu okla gösteriliyor." width="1100" height="734" loading="lazy">
  <figcaption>Görseldeki metin yalnızca örnek. Aşağıdaki metni kullan.</figcaption>
</figure>

Köşeli parantezli satırı kendi örneğinle değiştir. Somut örnek içeren şikâyet daha çok işe yarıyor.

<div class="template" id="sikayet-metni">
<p><strong>Google'ın Android Geliştirici Doğrulama Programı hakkında şikâyet</strong></p>
<p>Rekabet Kurumu Başkanlığına,</p>
<p>Türkiye'de Android telefon kullanan bir tüketici olarak, Google'ın Android Geliştirici Doğrulama Programı (Android Developer Verification) hakkında şikâyette bulunuyorum.</p>
<p>Google, 2027'den itibaren sertifikalı Android cihazlarda yalnızca kendisine kayıtlı geliştiricilerin uygulamalarının kurulabileceğini duyurdu. Kural 30 Eylül 2026'da Brezilya, Endonezya, Singapur ve Tayland'da yürürlüğe girdi. Kayıt için geliştiricinin Google'a ücret ödemesi, resmî kimlik belgesi vermesi, uygulamalarının paket adlarını ve imzalama anahtarlarını bildirmesi ve Google'ın şartlarını kabul etmesi gerekiyor.</p>
<p>Bu kural Türkiye'de uygulandığında:</p>
<p>1. Google Play dışındaki uygulama mağazaları ve geliştiriciler, Google'ın onayına bağlı kalacak. Google, rakibi olan dağıtım kanalları üzerinde denetim kurmuş olacak.</p>
<p>2. Kayıtsız bir uygulamayı kurmak isteyen kullanıcı geliştirici modunu açmak, cihazı yeniden başlatmak ve 24 saat beklemek zorunda kalacak. Bu adımlar alternatif mağazaları sıradan kullanıcı için fiilen kullanılamaz hâle getiriyor.</p>
<p>3. Kimliğini Google'a vermek istemeyen ya da ücret ödeyemeyen bağımsız geliştiriciler ve F-Droid gibi açık kaynak projeler kullanıcıya ulaşamayacak.</p>
<p>[Kendi örneğin: Play dışından kullandığın bir uygulamayı ve bu kuralın seni nasıl etkileyeceğini bir iki cümleyle yaz.]</p>
<p>Kurulunuzun 8 Ocak 2026 tarihli ve 26-01/2-M sayılı kararıyla açılan soruşturmanın bu programı da kapsadığını biliyorum. Bu şikâyetin soruşturma kapsamında değerlendirilmesini ve programın Türkiye'de uygulanmasının 4054 sayılı Kanun'un 6. maddesi açısından incelenmesini saygılarımla arz ederim.</p>
</div>
<button class="btn copy-btn" type="button" data-copy="sikayet-metni" data-done="Kopyalandı ✓">Metni kopyala</button>

**4. "Sonraki Sayfa"ya geç.** Dosya eklemen gerekmiyor.

<figure>
  <img src="../assets/img/yazilar/freeandroid/adim-4.webp" alt="Dosya ekleme adımı; Sonraki Sayfa düğmesi okla gösteriliyor." width="1100" height="524" loading="lazy">
</figure>

**5. Onay kutusunu işaretle ve "Onayla"ya bas.** Dikkat: Kaydet tek başına yetmiyor. Başvuru **Onayla** ile tamamlanıyor.

<figure>
  <img src="../assets/img/yazilar/freeandroid/adim-5.webp" alt="Onay ekranı; Onayla düğmesi okla gösteriliyor." width="1100" height="846" loading="lazy">
</figure>

Bitti. Kurum, uygun başvurulara 30 gün içinde dönüş yapıyor. ✊

## Daha fazlasını yapmak istersen

- 📲 **[F-Droid'i kur.](https://f-droid.org)** Alternatif mağazaları ne kadar çok kişi kullanırsa kapatmak o kadar zorlaşır.
- ✍️ **[İmza kampanyasına katıl.](https://www.change.org/p/stop-google-from-limiting-apk-file-usage/)** 100.000'den fazla kişi şimdiden imzaladı.
- 📣 **Bu yazıyı paylaş.** Kural gelmeden ne kadar çok kişi duyarsa o kadar iyi.
- 👩‍💻 **Geliştiriciysen Google'a kayıt olma.** Bu plan ancak geliştiriciler boyun eğerse işler.

<div class="closing">
<p>Telefonunu sen satın aldın.</p>
<p>Üzerinde ne çalışacağına sen karar vermelisin.</p>
</div>

**#freeandroid #AndroidAçıkKalsın #KeepAndroidOpen**

---

<p class="source-note">Bu yazı iki kampanyanın bilgilerine dayanır: Yusuf İpek'in <a href="https://ozgurandroid.yusufipek.me/">Android Açık Kalsın</a> sitesi (şikâyet metni ve başvuru ekran görüntüleri buradan uyarlanmıştır; ilk görseldeki kişisel ad kırpılmıştır) ve <a href="https://keepandroidopen.org/tr/">Keep Android Open</a> (CC0). Geri sayım, Keep Android Open'ın kullandığı 1 Ocak 2027 tarihine göre hesaplanır.</p>

**Kaynaklar**

- [Keep Android Open (Türkçe)](https://keepandroidopen.org/tr/)
- [Android Açık Kalsın](https://ozgurandroid.yusufipek.me/)
- [Google'ın duyurusu](https://android-developers.googleblog.com/2026/06/android-developer-verification.html)
- [Google'ın "gelişmiş akış" açıklaması (19 Mart 2026)](https://android-developers.googleblog.com/2026/03/android-developer-verification.html)
- [Google SSS](https://developer.android.com/developer-verification/guides/faq)
- [F-Droid açık mektubu](https://f-droid.org/en/2026/02/24/open-letter-opposing-developer-verification.html)
- [StatCounter, Türkiye mobil işletim sistemi payları](https://gs.statcounter.com/os-market-share/mobile/turkey)
- [Rekabet Kurumu'ndan Google'a Android soruşturması (DonanımHaber)](https://www.donanimhaber.com/rekabet-kurumu-ndan-google-a-android-sorusturmasi--201652)
- [Rekabet Kurumu Google'a 93 milyon TL ceza kesti (Webrazzi)](https://webrazzi.com/2018/09/20/rekabet-kurumu-googlea-93-milyon-tl-ceza-kesti/)
