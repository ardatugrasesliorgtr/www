---
title: "Google Telefonunu Ele Geçiriyor: Kölesi Olmana Az Kaldı"
description: "Google, güvenlik bahanesi adı altında telefonuna hangi uygulamayı kurabileceğine kendisi karar vermek istiyor. 5 dakikada Rekabet Kurumu'na şikâyet ederek dur de."
nav: freeandroid
---
{%- assign now_s = site.time | date: '%s' | plus: 0 -%}
{%- assign end_s = '2027-01-01 00:00:00 +0000' | date: '%s' | plus: 0 -%}
{%- assign days = end_s | minus: now_s | divided_by: 86400.0 | ceil | at_least: 0 -%}
<div class="countdown">
  <p class="countdown-lede">Telefonun senin olmaktan çıkmak üzere.</p>
  <span class="countdown-number" data-deadline="2027-01-01T00:00:00Z">{{ days }}</span>
  <span class="countdown-label">kilitlenmeye gün kaldı</span>
</div>

<figure class="wide">
  <img src="../assets/img/yazilar/freeandroid/kapak.svg" alt="Google telefonunu ele geçiriyor. Telefon ekranında: Uygulama kurulamadı, bu uygulamanın geliştiricisi Google'a kayıtlı değil." width="1200" height="630">
</figure>

Telefonunu sen aldın. Parasını sen ödedin. Ama yakında üzerine hangi uygulamayı kuracağına **Google karar verecek.**

Google bunu **güvenlik bahanesi adı altında** yapıyor. Gerçekte olan şu: Senin telefonunun anahtarı Google'ın cebine giriyor.

## Ne Oluyor?

- Bir uygulamayı yapan kişi **Google'a kimliğini vermezse**, o uygulama artık telefonuna **kurulamayacak.**
- Bu yalnızca Play Store için değil. İnternetten indirdiğin uygulamalar da, F-Droid gibi başka mağazalardaki uygulamalar da, arkadaşının yaptığı bir uygulama da bu kurala takılacak.
- Sana sorulmayacak. Telefonuna gelen sessiz bir güncellemeyle olacak.

<figure>
  <img src="../assets/img/yazilar/freeandroid/bugun-ve-2027.svg" alt="Bugün: APK'yi indir, kur, uygulama çalışır. Kilitlenmeden sonra: APK'yi indir, Google kaydı kontrol edilir, kayıtsızsa kurulamaz." width="1200" height="520" loading="lazy">
</figure>

Google'a kayıt olmak için uygulamayı yapan kişinin **ücret ödemesi**, **kimliğini vermesi** ve **Google'ın şartlarını kabul etmesi** gerekiyor. Buna para yetiremeyen, kimliğini vermek istemeyen ya da sadece hobi olarak uygulama yapan herkes dışarıda kalıyor.

Türkiye'de telefondan gelen internet trafiğinin **yaklaşık %74'ü** Android'den geliyor. Yani bu, neredeyse hepimizi ilgilendiriyor.

## Google "İstersen yine kurarsın" Diyor. Gerçekten Öyle Mi?

Google, kayıtlı olmayan bir uygulamayı kurmak isteyenler için bir yol bıraktığını söylüyor. Ama bu yol bilerek **o kadar zor** yapılmış ki neredeyse kimse kullanamayacak:

<div class="trapdoor">
<h3>Kayıtsız bir uygulamayı kurmak için</h3>
<ol>
<li>Ayarların içindeki gizli bir menüyü açmak için bir yere <strong>yedi kez</strong> dokun.</li>
<li>Önüne çıkan korkutucu uyarıları tek tek geç.</li>
<li>Telefonu yeniden başlat ve <strong>24 saat bekle.</strong></li>
<li>Geri dön ve yine uyarıları onayla.</li>
</ol>
<p>Toplamda <strong>9 adım ve bir gün bekleme.</strong> Üstelik Google bu yolu istediği gün, sana sormadan kapatabilir.</p>
</div>

Kendi telefonuna uygulama kurmak için kimseden izin almak zorunda olmamalısın.

## "Ama bu güvenlik için" Diyorlar

Bu bir bahane. Kimlik istemek bir uygulamayı güvenli yapmaz. Kötü niyetli biri de kayıt olabilir. F-Droid'in hatırlattığı gibi, Google Play'in kendisinde bile defalarca zararlı uygulama çıktı.

Bilgisayarına program kurarken kimseden izin almıyorsun. **Telefon da senin cihazın.**

## Kimi Etkiliyor?

<div class="impact-cards">
<div class="impact-card">
<h3>Seni</h3>
<p>Android'i özgür olduğu için seçtin. Artık sadece Google'ın izin verdiği uygulamaları kurabileceksin.</p>
</div>
<div class="impact-card dev">
<h3>Geliştiricileri</h3>
<p>Bir öğrencinin/geliştiricinin ilk uygulaması bile Google'dan izin almadan kimsenin telefonuna kurulamayacak.</p>
</div>
<div class="impact-card gov">
<h3>Hepimizi</h3>
<p>Hangi uygulamanın yaşayacağına tek bir yabancı şirket kendi kafasına göre karar verecek.</p>
</div>
</div>

## Şimdiye Kadar Neler Oldu?

<figure>
  <img src="../assets/img/yazilar/freeandroid/takvim.svg" alt="Ağustos 2025: plan duyuruldu. 8 Ocak 2026: Rekabet Kurulu soruşturma açtı. Şubat 2026: açık mektup. 19 Mart 2026: izinli kurma yolu açıklandı. 30 Eylül 2026: ilk aşama dört ülkede başladı. 1 Ocak 2027: kilitlenme." width="900" height="610" loading="lazy">
</figure>

En önemli gelişme Türkiye'den: **Rekabet Kurulu, 8 Ocak 2026'da Google hakkında soruşturma açtı ve bu konu da soruşturmanın içinde.** Yani dosya açık ve sesimizi duyurmanın tam zamanı.

## Kim Ne Diyor?

<div class="quote">
<p>"Bu kural yürürlüğe girerse F-Droid'i ve diğer özgür uygulama kaynaklarını bugün bildiğimiz hâliyle bitirecek."</p>
<cite>— <a href="https://f-droid.org/en/2025/09/29/google-developer-registration-decree.html">F-Droid</a></cite>
</div>
<div class="quote">
<p>"Bir kapı kurarsanız, yetkilileri sevmedikleri şeyleri engellemek için onu kullanmaya davet edersiniz."</p>
<cite>— <a href="https://www.eff.org/deeplinks/2025/11/application-gatekeeping-ever-expanding-pathway-internet-censorship">Electronic Frontier Foundation (EFF)</a></cite>
</div>
<div class="quote">
<p>"Google'ın Apple'a özenmesi, Android'in açık mirasını yıkma tehdidi yaratıyor."</p>
<cite>— <a href="https://arstechnica.com/gadgets/2026/03/with-developer-verification-googles-apple-envy-threatens-to-dismantle-androids-open-legacy/">Ars Technica</a></cite>
</div>

<p class="source-note">Alıntılar İngilizceden çevrilmiştir.</p>

## Şikâyet İşe Yarar Mı?

Evet. Rekabet Kurulu 2018'de Android yüzünden Google'a **yaklaşık 93 milyon TL** ceza kesti. Bugün de soruşturma açık. Senin şikâyetin, bu kuralın Türkiye'de gerçek insanları etkilediğini resmî olarak kayda geçiriyor.

<p><strong>Sadece <u>benim şikâyetimle mi duracak</u> deme. Herkes imzalıyor; damlaya damlaya göl olur.</strong></p>

## 5 Dakikada Rekabet Kurumu'na Şikâyet Et

İhtiyacın olan tek şey **e-Devlet şifren.** Ücretsiz. İstersen adın gizli kalıyor.

**1. Başvuru sayfasına gir.** [edevlet.rekabet.gov.tr](https://edevlet.rekabet.gov.tr/) adresine e-Devlet ile gir. **"Rekabet İhlali Başvurularının Alınması"**na tıkla.

<figure>
  <img src="../assets/img/yazilar/freeandroid/adim-1.webp" alt="Rekabet Kurumu başvuru listesi; Rekabet İhlali Başvurularının Alınması bağlantısı okla gösteriliyor." width="1100" height="683" loading="lazy">
</figure>

**2. "Gerçek Kişi Tarafından"ı seç.**

<figure>
  <img src="../assets/img/yazilar/freeandroid/adim-2.webp" alt="Başvuran türü seçimi; Gerçek Kişi Tarafından seçeneği okla gösteriliyor." width="1100" height="403" loading="lazy">
</figure>

**3. Bilgilerini doldur, aşağıdaki metni "Konu" kutusuna yapıştır ve Kaydet'e bas.** Adın gizli kalsın istiyorsan **"Başvuran Kimliğinin Gizli Tutulmasını Talep Ediyorum"** kutusunu işaretle.

<figure>
  <img src="../assets/img/yazilar/freeandroid/adim-3.webp" alt="Başvuru formu; Konu kutusu okla gösteriliyor." width="1100" height="734" loading="lazy">
  <figcaption>Görseldeki metin yalnızca örnek. Aşağıdaki metni kullan.</figcaption>
</figure>

Köşeli parantezli satırı kendi örneğinle değiştir. Somut örnek içeren şikâyet daha çok işe yarıyor.

<div class="template">
<div class="template-head"><button class="btn copy-btn" type="button" data-copy="sikayet-metni" data-done="Kopyalandı ✓">Metni kopyala</button></div>
<div id="sikayet-metni">
<p>Google'ın Android Geliştirici Doğrulama Programı hakkında şikayet</p>
<p>Rekabet Kurumu Başkanlığı'na,</p>
<p>Türkiye'de Android telefon kullanan bir tüketici olarak, Google'ın Android Geliştirici Doğrulama Programı (Android Developer Verification) hakkında şikayette bulunuyorum.</p>
<p>Google, 2027'den itibaren sertifikalı Android cihazlarda yalnızca kendisine kayıtlı geliştiricilerin uygulamalarının kurulabileceğini duyurdu. Kural 30 Eylül 2026'da Brezilya, Endonezya, Singapur ve Tayland'da yürürlüğe girdi. Kayıt için geliştiricinin Google'a ücret ödemesi, resmi kimlik belgesi vermesi, uygulamalarının paket adlarını ve imzalama anahtarlarını bildirmesi ve Google'ın şartlarını kabul etmesi gerekiyor.</p>
<p>Bu kural Türkiye'de uygulandığında:</p>
<p>1. Google Play dışındaki uygulama mağazaları ve geliştiriciler, Google'ın onayına bağlı kalacak. Google, rakibi olan dağıtım kanalları üzerinde denetim kurmuş olacak.</p>
<p>2. Kayıtsız bir uygulamayı kurmak isteyen kullanıcı geliştirici modunu açmak, cihazı yeniden başlatmak ve 24 saat beklemek zorunda kalacak. Bu adımlar alternatif mağazaları sıradan kullanıcı için fiilen kullanılamaz hale getiriyor.</p>
<p>3. Kimliğini Google'a vermek istemeyen ya da ücret ödeyemeyen bağımsız geliştiriciler ve F-Droid gibi açık kaynak projeler kullanıcıya ulaşamayacak.</p>
<p>[Kendi örneğiniz: Play dışından kullandığınız bir uygulamayı ve bu kuralın sizi nasıl etkileyeceğini bir iki cümleyle yazın.]</p>
<p>Kurulunuzun 8 Ocak 2026 tarihli ve 26-01/2-M sayılı kararıyla açılan soruşturmanın bu programı da kapsadığını biliyorum. Bu şikayetin soruşturma kapsamında değerlendirilmesini ve programın Türkiye'de uygulanmasının 4054 sayılı Kanun'un 6. maddesi açısından incelenmesini saygılarımla arz ederim.</p>
</div>
</div>

**4. "Sonraki Sayfa"ya geç.** Dosya eklemen gerekmiyor.

<figure>
  <img src="../assets/img/yazilar/freeandroid/adim-4.webp" alt="Dosya ekleme adımı; Sonraki Sayfa düğmesi okla gösteriliyor." width="1100" height="524" loading="lazy">
</figure>

**5. Onay kutusunu işaretle ve "Onayla"ya bas.** Dikkat: Kaydet tek başına yetmiyor. Başvuru **Onayla** ile tamamlanıyor.

<figure>
  <img src="../assets/img/yazilar/freeandroid/adim-5.webp" alt="Onay ekranı; Onayla düğmesi okla gösteriliyor." width="1100" height="846" loading="lazy">
</figure>

Bitti. Kurum, uygun başvurulara 30 gün içinde dönüş yapıyor. ✊

## Başka ne yapabilirsin?

- 📣 **Bu yazıyı paylaş.** Kural gelmeden ne kadar çok kişi duyarsa o kadar iyi.
- 📲 **[F-Droid'i kur.](https://f-droid.org)** Ücretsiz ve özgür uygulamaların bulunduğu bir mağaza. Ne kadar çok kişi kullanırsa kapatmak o kadar zorlaşır.
- ✍️ **[İmza kampanyasına katıl.](https://www.change.org/p/stop-google-from-limiting-apk-file-usage/)** 100.000'den fazla kişi şimdiden imzaladı.

<div class="closing">
<p>Telefonunu sen satın aldın.</p>
<p>Üzerinde ne çalışacağına sen karar vermelisin.</p>
</div>

**#freeandroid #AndroidAçıkKalsın #KeepAndroidOpen**

---

<p class="source-note">Bu yazı iki kampanyanın bilgilerine dayanır: Yusuf İpek'in <a href="https://ozgurandroid.yusufipek.me/">Android Açık Kalsın</a> sitesi (şikâyet metni ve başvuru ekran görüntüleri buradan alınmıştır; ilk görseldeki kişisel ad kırpılmıştır) ve <a href="https://keepandroidopen.org/tr/">Keep Android Open</a> (CC0). Geri sayım, Keep Android Open'ın kullandığı 1 Ocak 2027 tarihine göre hesaplanır.</p>

**Kaynaklar**

- [Keep Android Open (Türkçe)](https://keepandroidopen.org/tr/)
- [Android Açık Kalsın](https://ozgurandroid.yusufipek.me/)
- [Google'ın duyurusu](https://android-developers.googleblog.com/2026/06/android-developer-verification.html)
- [Google'ın izinli kurma yolu açıklaması (19 Mart 2026)](https://android-developers.googleblog.com/2026/03/android-developer-verification.html)
- [Google SSS](https://developer.android.com/developer-verification/guides/faq)
- [F-Droid açık mektubu](https://f-droid.org/en/2026/02/24/open-letter-opposing-developer-verification.html)
- [StatCounter, Türkiye mobil işletim sistemi payları](https://gs.statcounter.com/os-market-share/mobile/turkey)
- [Rekabet Kurumu'ndan Google'a Android soruşturması (DonanımHaber)](https://www.donanimhaber.com/rekabet-kurumu-ndan-google-a-android-sorusturmasi--201652)
- [Rekabet Kurumu Google'a 93 milyon TL ceza kesti (Webrazzi)](https://webrazzi.com/2018/09/20/rekabet-kurumu-googlea-93-milyon-tl-ceza-kesti/)
