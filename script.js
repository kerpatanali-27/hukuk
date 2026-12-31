"use strict";

/* ===== PARAMETRELER ===== */
const CEILINGS = [
  ["2026-07-01", 73729.87], ["2026-01-01", 64948.77],
  ["2025-07-01", 53919.68], ["2025-01-01", 46655.43],
  ["2024-07-01", 41828.42], ["2024-01-01", 35058.58],
  ["2023-07-01", 23489.83], ["2023-01-01", 19982.83],
  ["2022-07-01", 15371.40], ["2022-01-01", 10848.59],
  ["2021-07-01", 8284.51],  ["2021-01-01", 7638.96],
  ["2020-07-01", 7117.17],  ["2020-01-01", 6730.15],
  ["2019-07-01", 6379.86],  ["2019-01-01", 6017.60],
  ["2018-07-01", 5434.42],  ["2018-01-01", 5001.76],
  ["2017-07-01", 4732.48],  ["2017-01-01", 4426.16],
  ["2016-07-01", 4297.21],  ["2016-01-01", 4092.53],
  ["2015-09-01", 3828.37],  ["2015-07-01", 3709.98],
  ["2015-01-01", 3541.37]
];
const CEILING_VALID_UNTIL = "2026-12-31";
// Ücret gelirleri tarifesi (2027: GVK Genel Tebliği Seri No: 337)
const TAX_TABLES = {
  2026: [[190000, 0.15], [400000, 0.20], [1500000, 0.27], [5300000, 0.35], [Infinity, 0.40]],
  2027: [[240000, 0.15], [500000, 0.20], [1900000, 0.27], [6700000, 0.35], [Infinity, 0.40]]
};
const taxYearFor = (y) => (TAX_TABLES[y] ? y : 2027);
const STAMP_RATE = 0.00759;
const OFFICE_EMAIL = "kerpatanali@gmail.com";

/* ===== TR / EN ÇEVİRİ SÖZLÜĞÜ ===== */
const I18N = {
  tr: {
    "ar.1.0": "İfade ve sorgu öncesi hazırlık",
    "ar.1.1": "Tutukluluğa itiraz",
    "ar.1.2": "Mağdur ve katılan vekilliği",
    "ar.2.0": "Anlaşmalı boşanma protokolü",
    "ar.2.1": "Velayet ve kişisel ilişki",
    "ar.2.2": "Nafaka artırım ve indirim davaları",
    "ar.3.0": "Ortaklık sözleşmeleri",
    "ar.3.1": "Ticari alacak takibi",
    "ar.3.2": "Genel kurul kararlarının iptali",
    "ar.4.0": "İşe iade",
    "ar.4.1": "Mobbing kaynaklı talepler",
    "ar.4.2": "İş kazası tazminatı",
    "ar.5.0": "Aydınlatma ve açık rıza metinleri",
    "ar.5.1": "Veri ihlali bildirimi",
    "ar.5.2": "İçerik kaldırma başvuruları",
    "ar.6.0": "Tahliye taahhüdü ve ihtarname",
    "ar.6.1": "Kira bedeli tespiti",
    "ar.6.2": "Kat mülkiyeti uyuşmazlıkları",
    "ar.more": "Sık görülen işler",
    "g.0.t": "Gözaltına alınırsanız",
    "g.0.0": "Susma hakkınız vardır.",
    "g.0.1": "İfadeden önce avukat isteyebilirsiniz.",
    "g.0.2": "Yakınlarınıza haber verilmesini isteyebilirsiniz.",
    "g.0.3": "Okumadığınız tutanağı imzalamayın.",
    "g.1.t": "Ödeme emri aldıysanız",
    "g.1.0": "Tebliğ tarihini not edin.",
    "g.1.1": "İlamsız takipte itiraz süresi 7 gündür.",
    "g.1.2": "Kambiyo senedine dayalı takipte süre ve yol farklıdır.",
    "g.1.3": "Süre geçerse takip kesinleşebilir.",
    "g.2.t": "İşten çıkarıldıysanız",
    "g.2.0": "Fesih bildirimini yazılı isteyin.",
    "g.2.1": "Anlamadığınız ibraname veya istifa metnini imzalamayın.",
    "g.2.2": "İşe iade için 1 ay içinde arabulucuya başvurun.",
    "g.2.3": "Bordro, mesaj ve tanık bilgilerini saklayın.",
    "g.3.t": "Kira uyuşmazlığında",
    "g.3.0": "Sözleşmeyi ve ödeme dekontlarını saklayın.",
    "g.3.1": "İhtarları yazılı ve ispatlanabilir yolla yapın.",
    "g.3.2": "Kira davalarından önce arabuluculuk zorunludur.",
    "g.3.3": "Anahtar teslimini tutanakla yapın.",
    "g.title": "İlk Anda Bilmeniz Gerekenler",
    "g.desc": "Genel bilgilendirmedir; somut olayınız için avukata danışın.",
    "w.1.0": "Ceza soruşturma ve kovuşturmaları",
    "w.1.1": "Bilişim suçları",
    "w.1.2": "Ticari uyuşmazlıklar",
    "w.2.0": "Boşanma ve velayet",
    "w.2.1": "Miras paylaşımı",
    "w.2.2": "İşçilik alacakları",
    "w.3.0": "Kira ve tapu davaları",
    "w.3.1": "Ticari sözleşmeler",
    "w.3.2": "KVKK uyumu",
    "team.note": "Görseller temsilidir.",
    "nav.guide": "Rehber",
    "team.age": "Yaş",
    "tr.title": "Dosyanız Nasıl Takip Edilir?",
    "tr.0.t": "Dava dosyası takibi",
    "tr.0.d": "Her dosyanın mahkemesi, esas numarası, aşaması ve sıradaki işlemi tek yerde kayıtlı tutulur.",
    "tr.1.t": "İcra dosyası takibi",
    "tr.1.d": "Ödeme emri, itiraz, haciz ve tahsilat adımları tarihleriyle izlenir.",
    "tr.2.t": "Duruşma ve süre ajandası",
    "tr.2.d": "Duruşma günleri ve hak düşürücü süreler sorumlu avukata atanır ve önceden hatırlatılır.",
    "tr.3.t": "Evrak düzeni",
    "tr.3.d": "Dilekçe, tebligat ve deliller dosya bazında saklanır; gelen ve giden evrak kayda alınır.",
    "tr.4.t": "Masraf ve hesap dökümü",
    "tr.4.d": "Harç, gider avansı ve vekâlet ücreti kalemleri ayrı ayrı gösterilir.",
    "tr.5.t": "Müvekkil bilgilendirme",
    "tr.5.d": "Dosyadaki gelişmeler yazılı olarak aktarılır ve sorularınız sorumlu avukata iletilir.",
    "hero.tap": "Vurmak için dokunun",
    "dl.title": "Kaçırılmaması Gereken Süreler",
    "dl.desc": "Genel kurallardır. Özel kanunlarda farklı süre olabilir; dosyanız için avukata danışın.",
    "cnt.map": "Haritada aç",
    "form.gmail": "Gmail ile gönder",
    "form.mailApp": "E-posta uygulamasıyla gönder",
    "dl.0.a": "İşe iade: arabulucuya başvuru",
    "dl.0.b": "Fesih bildiriminden itibaren 1 ay",
    "dl.1.a": "İşe iade: anlaşma olmazsa dava",
    "dl.1.b": "Son tutanaktan itibaren 2 hafta",
    "dl.2.a": "Kıdem ve ihbar tazminatı zamanaşımı",
    "dl.2.b": "5 yıl",
    "dl.3.a": "İlamsız icrada ödeme emrine itiraz",
    "dl.3.b": "Tebliğden itibaren 7 gün",
    "dl.4.a": "Hukuk davalarında istinaf",
    "dl.4.b": "Gerekçeli kararın tebliğinden itibaren 2 hafta",
    "dl.5.a": "İdari dava açma süresi",
    "dl.5.b": "Kural olarak 60 gün (vergi mahkemesinde 30 gün)",
    pageTitle: "Timsah Hukuk Bürosu | Ümraniye, İstanbul",
    pageDesc: "Timsah Hukuk Bürosu: İstanbul Ümraniye merkezli hukuki danışmanlık ve dava takibi.",
    skip: "İçeriğe geç",
    "brand.sub": "Hukuk Bürosu",
    "nav.about": "Kurumsal",
    "nav.practice": "Çalışma Alanları",
    "nav.team": "Ekibimiz",
    "nav.pubs": "İçtihatlar",
    "nav.calc": "Hesaplayıcı",
    "nav.faq": "SSS",
    "nav.contact": "İletişim",
    "nav.cta": "Randevu",
    "hero.eyebrow": "ÜMRANİYE · İSTANBUL · AVUKATLIK VE DANIŞMANLIK",
    "hero.title": "Hukukta Kesinlik,<br><span class=\"accent\">İlkeli ve Disiplinli</span> Temsil",
    "hero.lead": "Timsah Hukuk Bürosu; bireysel ve kurumsal uyuşmazlıklarda mevzuat hâkimiyeti, sır saklama yükümlülüğü ve şeffaf süreç yönetimi ile hukuki temsil ve danışmanlık hizmeti sunar.",
    "hero.cta1": "Ön Görüşme Talep Et",
    "hero.cta2": "Çalışma Alanlarını İncele",
    "hero.crestTitle": "Timsah Hukuk Bürosu",
    "hero.meta1Label": "Merkez",
    "hero.meta2Label": "Çalışma Şekli",
    "hero.meta2Val": "Randevu ile",
    "strip.1": "Mesleki Gizlilik Esası",
    "strip.2": "Şeffaf Süreç Takibi",
    "strip.3": "7/24 Acil Hukuki Destek",
    "strip.4": "İstanbul Barosu Kayıtlı",
    "about.eyebrow": "01 · KURUMSAL YAKLAŞIM",
    "about.title": "Sözleşmeden Yargılamaya, Ölçülü ve Tutarlı Hukuki Disiplin",
    "about.p1": "Timsah Hukuk Bürosu, İstanbul Ümraniye merkezli ofisinde Avukatlık Kanunu ve Türkiye Barolar Birliği Meslek Kuralları çerçevesinde faaliyet göstermektedir. Önleyici hukuk danışmanlığından yüksek yargı kanun yollarına kadar her dosya kendi delil ve mevzuat bütünlüğü içinde ele alınır.",
    "about.p2": "Reklam niteliği taşımayan, ölçülü ve sonuç odaklı bir mesleki anlayışla; müvekkillerimize yargılama risklerini, yasal süreleri ve masraf kalemlerini her aşamada açık biçimde aktarırız.",
    "law.1": "Avukatlık Kanunu",
    "law.2": "İş Kanunu",
    "law.3": "KVKK",
    "pr.1.t": "Mesleki Gizlilik ve Etik",
    "pr.1.d": "Görüşme içerikleri, evraklar ve ticari sırlar Avukatlık Kanunu md. 36 ve KVKK kapsamında mutlak gizlilikle muhafaza edilir.",
    "pr.2.t": "Şeffaf Süreç Yönetimi",
    "pr.2.d": "Her duruşma, dilekçe, süre ve masraf kalemi yazılı olarak paylaşılır; belirsizliğe yer bırakmayan bir dosya takibi yürütülür.",
    "pr.3.t": "7/24 Acil Hukuki Destek",
    "pr.3.d": "Gözaltı, acil ifade alma ve hak düşürücü süre riski taşıyan durumlarda doğrudan ulaşılabilir iletişim hattı sunulur.",
    "practice.eyebrow": "02 · FAALİYET ALANLARI",
    "practice.title": "Çalışma Alanlarımız",
    "practice.desc": "Bireysel ve kurumsal müvekkillerimize dava takibi, arabuluculuk ve önleyici danışmanlık sunduğumuz temel hukuk disiplinleri.",
    "pc.1.t": "Ceza Hukuku",
    "pc.1.d": "Soruşturma ve kovuşturma aşamalarında müdafilik ve katılan vekilliği, ifade süreçleri, itiraz, istinaf ve temyiz başvuruları.",
    "pc.2.t": "Aile Hukuku",
    "pc.2.d": "Anlaşmalı ve çekişmeli boşanma davaları, velayet, nafaka, tazminat ve mal rejimi tasfiyesi süreçlerinde gizlilik esaslı temsil.",
    "pc.3.t": "Şirketler & Ticaret Hukuku",
    "pc.3.d": "Ticari sözleşmelerin hazırlanması ve incelenmesi, şirket kuruluşu, ortaklar arası uyuşmazlıklar ve kurumsal danışmanlık.",
    "pc.4.t": "İş ve Sosyal Güvenlik Hukuku",
    "pc.4.d": "Kıdem, ihbar ve fazla mesai alacakları, işe iade davaları, iş sözleşmesi revizyonu ve zorunlu arabuluculuk süreçleri.",
    "pc.5.t": "Bilişim & KVKK Hukuku",
    "pc.5.d": "Kişisel verilerin korunması uyum süreçleri, VERBİS yükümlülükleri, erişim engelleme başvuruları ve bilişim suçları.",
    "pc.6.t": "Gayrimenkul & Kira Hukuku",
    "pc.6.d": "Tapu iptali ve tescil, kira tespit ve tahliye davaları, kat karşılığı inşaat sözleşmeleri ve ortaklığın giderilmesi.",
    "proc.eyebrow": "03 · DOSYA YÖNETİMİ",
    "proc.title": "Çalışma Metodolojimiz",
    "proc.1.t": "Ön İnceleme ve Tespit",
    "proc.1.d": "Mevcut belgeler, süreler ve uyuşmazlığın hukuki niteliği ilk görüşmede sistematik olarak incelenir.",
    "proc.2.t": "Strateji ve Yol Haritası",
    "proc.2.d": "Dava, icra veya arabuluculuk seçenekleri risk ve maliyet dengesi gözetilerek yazılı biçimde sunulur.",
    "proc.3.t": "Takip ve Raporlama",
    "proc.3.d": "Dilekçe, duruşma ve ara karar safhaları eksiksiz yürütülerek düzenli bilgi akışı sağlanır.",
    "proc.4.t": "İcra ve Sonuçlandırma",
    "proc.4.d": "Kesinleşme ve kanun yolu süreçleri dâhil kararların fiilen infazı son aşamaya kadar takip edilir.",
    "team.eyebrow": "04 · AVUKAT KADROMUZ",
    "team.title": "Ekibimiz",
    "team.desc": "İstanbul Barosu'na kayıtlı avukat kadromuz, meslek etiği ve dosya odaklı iş bölümüyle görev yapmaktadır.",
    "team.bar": "İstanbul Barosu",
    "tm.1.r": "Kurucu Avukat",
    "tm.1.b": "Ceza yargılaması, bilişim suçları ve ticari uyuşmazlıkların çözümünde savunma ve temsil faaliyetlerini yürütmektedir.",
    "tm.1.tag2": "Bilişim Hukuku",
    "tm.2.r": "Avukat",
    "tm.2.b": "Aile hukuku, miras paylaşımı, işçi-işveren alacakları ve zorunlu arabuluculuk süreçlerine odaklanmaktadır.",
    "tm.2.tag2": "İş Hukuku",
    "tm.3.r": "Avukat",
    "tm.3.b": "Gayrimenkul, kira uyuşmazlıkları, ticari sözleşmeler ve KVKK uyum projeleri alanlarında görev almaktadır.",
    "tm.3.tag1": "Gayrimenkul",
    "tm.3.tag2": "KVKK & Şirketler",
    "pub.eyebrow": "05 · BİLGİ VE İÇTİHAT",
    "pub.title": "Hukuki Yayınlar & Emsal Kararlar",
    "pub.desc": "Yargıtay'ın yerleşik içtihatlarına ilişkin bilgilendirme amaçlı özet değerlendirmeler.",
    "pub.read": "Özeti İncele",
    "pub.like": "Faydalı",
    "pb.1.ch": "Yargıtay 9. Hukuk Dairesi",
    "pb.1.dt": "12 Aralık 2026",
    "pb.1.t": "Fazla Mesai Alacaklarında İspat Yükü ve Hakkaniyet İndirimi",
    "pb.1.d": "Yazılı puantaj ve bordro kayıtlarının bulunmadığı hallerde tanık beyanlarının değerlendirilmesi ve takdiri indirim ölçütleri.",
    "pb.2.ch": "Yargıtay 12. Ceza Dairesi",
    "pb.2.dt": "28 Kasım 2026",
    "pb.2.t": "Dijital Delillerde CMK m. 134 Usul ve İspat Gücü",
    "pb.2.d": "Bilişim sistemlerinden elde edilen verilerin hukuka uygun delil sayılabilmesi için imaj, hash değeri ve karar şartları.",
    "pb.3.ch": "Yargıtay 3. Hukuk Dairesi",
    "pb.3.dt": "10 Kasım 2026",
    "pb.3.t": "Beş Yılı Dolduran Kira Sözleşmelerinde Tespit Kriterleri",
    "pb.3.d": "TÜFE oranı, emsal rayiç bedel araştırması ve eski kiracı lehine hak ve nesafet indiriminin belirlenme ilkeleri.",
    "calc.eyebrow": "06 · BİLGİLENDİRME ARACI",
    "calc.title": "Kıdem ve İhbar Tazminatı Hesaplayıcı",
    "calc.desc": "Çalışma tarihleri ve brüt ücret bilgilerine göre tahmini tazminat kalemlerini görüntüleyin.",
    "calc.start": "İşe giriş tarihi",
    "calc.end": "İşten çıkış tarihi",
    "calc.salary": "Aylık brüt maaş (TL)",
    "calc.salaryPh": "Örn. 50000",
    "calc.extras": "Aylık düzenli ek ödemeler, brüt (TL)",
    "calc.extrasPh": "Yol, yemek, prim vb.",
    "calc.taxBase": "Yıl içi kümülatif gelir vergisi matrahı (TL, isteğe bağlı)",
    "calc.taxBasePh": "Bordronuzda yer alır; boş bırakılırsa 0 kabul edilir",
    "calc.submit": "Tazminatı Hesapla",
    "calc.durationLabel": "Toplam çalışma süreniz:",
    "calc.kTitle": "Kıdem Tazminatı",
    "calc.iTitle": "İhbar Tazminatı",
    "calc.noticeDur": "İhbar Süresi",
    "calc.gross": "Brüt Tutar",
    "calc.tax": "Gelir Vergisi",
    "calc.stamp": "Damga Vergisi (%0,759)",
    "calc.net": "Tahmini Net",
    "calc.iNote": "İhbar süresine uymayan tarafın ödeyeceği tutardır; her fesih türünde doğmaz.",
    "calc.disclaimer": "Bu hesaplama aracı yalnızca bilgilendirme amaçlıdır. Somut olayın fesih nedeni, yan haklar ve bordro detayları neticesinde tutarlar değişebilir; kesin hukuki değerlendirme için danışmanlık alınız.",
    "form.eyebrow": "07 · ÖN DEĞERLENDİRME",
    "form.title": "Randevu Talep Formu",
    "form.desc": "Ümraniye ofisimizde yüz yüze veya çevrim içi görüşme planlamak için aşağıdaki formu doldurabilirsiniz.",
    "form.name": "Ad Soyad",
    "form.namePh": "Adınız ve soyadınız",
    "form.phone": "Telefon Numarası",
    "form.email": "E-posta Adresi",
    "form.emailPh": "ornek@eposta.com",
    "form.topic": "Hukuki Konu",
    "form.select": "Seçiniz",
    "form.other": "Diğer",
    "form.meeting": "Tercih Edilen Görüşme Türü",
    "form.inPerson": "Ofiste Yüz Yüze",
    "form.online": "Online Video Görüşme",
    "form.summary": "Kısa Olay Özeti",
    "form.summaryPh": "Konunun tarihçe ve temel hatlarını kısaca özetleyebilirsiniz.",
    "form.kvkkLink": "KVKK Aydınlatma Metni",
    "form.kvkkRest": "'ni okudum ve anladım.",
    "form.submit": "Talep E-postasını Hazırla",
    "form.okTitle": "E-postanız hazır",
    "form.okText": "Talep henüz iletilmedi. Aşağıdan birini seçin ve açılan e-postada Gönder’e basın.",
    "form.demo": "Demo modu: Form henüz bir sunucu uç noktasına bağlı değildir; bilgileriniz dışarıya iletilmemiştir.",
    "form.newReq": "Yeni Talep Oluştur",
    "faq.eyebrow": "08 · MERAK EDİLENLER",
    "faq.title": "Sıkça Sorulan Sorular",
    "fq.1.q": "Dava açma ve hukuki takip süreci nasıl işler?",
    "fq.1.a": "İlk aşamada olayın özeti ve mevcut belgeler incelenerek görevli-yetkili mahkeme ve hak düşürücü süreler belirlenir. Zorunlu arabuluculuk kapsamındaki uyuşmazlıklarda dava öncesinde arabuluculuk başvurusu yapılır. Ardından dilekçe, harç ve gider avansı aşamaları ile ön inceleme, tahkikat ve karar süreçleri takip edilir. Ceza dosyalarında süreç kural olarak savcılık soruşturmasıyla başlar.",
    "fq.2.q": "Avukatlık ücretleri neye göre belirlenir?",
    "fq.2.a": "Avukatlık ücreti, işin niteliği, kapsamı ve harcanacak emek gözetilerek yazılı avukatlık sözleşmesiyle belirlenir. Türkiye Barolar Birliği tarafından yayımlanan Avukatlık Asgari Ücret Tarifesi'nin altında ücret kararlaştırılamaz. Dava değerine bağlı yüzde anlaşmaları %25 sınırını aşamaz. Mahkeme harçları ve yargılama giderleri ücretten ayrıdır.",
    "fq.3.q": "Arabuluculuk nedir ve hangi uyuşmazlıklarda zorunludur?",
    "fq.3.a": "Tarafların tarafsız bir arabulucu eşliğinde ortak çözüm arayışında bulunduğu alternatif uyuşmazlık çözüm yöntemidir. Birçok işçi-işveren alacağı ve işe iade talebi, ticari alacak davaları, tüketici ve kira uyuşmazlıkları ile ortaklığın giderilmesi davalarında dava açılmadan önce başvuru zorunluluğu bulunmaktadır. Başvurmak zorunlu olmakla birlikte anlaşmak zorunlu değildir.",
    "fq.4.q": "İlk görüşmeye gelirken hangi belgeleri hazırlamalıyım?",
    "fq.4.a": "Tebligatlar, mahkeme veya icra evrakları, sözleşmeler, ihtarnameler, bordro veya banka dekontları ve olay kronolojisini gösteren yazışma kayıtlarının tarih sırasıyla getirilmesi sağlıklı bir ön değerlendirme yapılmasına yardımcı olur.",
    "cnt.eyebrow": "09 · ULAŞIM VE İLETİŞİM",
    "cnt.title": "Ümraniye Merkez Ofis",
    "cnt.addrLabel": "Adres",
    "cnt.phoneLabel": "Telefon & E-posta",
    "cnt.hoursLabel": "Çalışma Saatleri",
    "cnt.hoursVal": "Pazartesi – Cuma: 09.00 – 18.00<br>Cumartesi: Randevu ile<br>Pazar: Kapalı",
    "cnt.copy": "Kopyala",
    "cnt.copyMail": "E-postayı Kopyala",
    "ft.about": "İstanbul Ümraniye merkezli bağımsız avukatlık ve hukuki danışmanlık bürosu.",
    "ft.links": "Bölümler",
    "ft.tools": "Araçlar & Bilgi",
    "ft.contact": "Doğrudan İletişim",
    "ft.rights": "Tüm hakları saklıdır.",
    "ft.tbb": "Bu web sitesi Türkiye Barolar Birliği Reklam Yasağı Yönetmeliği uyarınca yalnızca bilgilendirme amacıyla hazırlanmıştır; reklam, iş sağlama veya hukuki mütalaa niteliği taşımaz.",
    "kvkk.eyebrow": "6698 SAYILI KANUN",
    "kvkk.title": "KVKK Aydınlatma Metni",
    "modal.close": "Kapat",
    "modal.closeOk": "Okudum, Kapat",
    "float.call": "Hemen Ara",
    "float.menu": "İletişim"
  },
  en: {
    "ar.1.0": "Preparation before statements",
    "ar.1.1": "Objection to detention",
    "ar.1.2": "Representation of victims",
    "ar.2.0": "Uncontested divorce protocol",
    "ar.2.1": "Custody and visitation",
    "ar.2.2": "Alimony adjustment",
    "ar.3.0": "Shareholder agreements",
    "ar.3.1": "Commercial debt recovery",
    "ar.3.2": "Annulment of general assembly resolutions",
    "ar.4.0": "Reinstatement",
    "ar.4.1": "Workplace harassment claims",
    "ar.4.2": "Work accident compensation",
    "ar.5.0": "Privacy notices and consent texts",
    "ar.5.1": "Data breach notification",
    "ar.5.2": "Content removal requests",
    "ar.6.0": "Eviction undertakings and notices",
    "ar.6.1": "Rent determination",
    "ar.6.2": "Condominium disputes",
    "ar.more": "Typical matters",
    "g.0.t": "If you are taken into custody",
    "g.0.0": "You have the right to remain silent.",
    "g.0.1": "You may ask for a lawyer before giving a statement.",
    "g.0.2": "You may ask for your relatives to be informed.",
    "g.0.3": "Do not sign a record you have not read.",
    "g.1.t": "If you receive a payment order",
    "g.1.0": "Note the date of service.",
    "g.1.1": "In enforcement without judgment you have 7 days to object.",
    "g.1.2": "Bills and cheques follow a different period and route.",
    "g.1.3": "If the period passes, the proceeding may become final.",
    "g.2.t": "If you are dismissed",
    "g.2.0": "Ask for the termination notice in writing.",
    "g.2.1": "Do not sign a release or resignation you do not understand.",
    "g.2.2": "For reinstatement, apply to a mediator within 1 month.",
    "g.2.3": "Keep payslips, messages and witness details.",
    "g.3.t": "In a lease dispute",
    "g.3.0": "Keep the contract and payment receipts.",
    "g.3.1": "Send notices in writing by a provable method.",
    "g.3.2": "Mediation is required before lease lawsuits.",
    "g.3.3": "Record the key handover in writing.",
    "g.title": "What to Know First",
    "g.desc": "General information; consult a lawyer about your case.",
    "w.1.0": "Criminal investigations and trials",
    "w.1.1": "Cybercrime",
    "w.1.2": "Commercial disputes",
    "w.2.0": "Divorce and custody",
    "w.2.1": "Inheritance",
    "w.2.2": "Employment claims",
    "w.3.0": "Lease and title cases",
    "w.3.1": "Commercial contracts",
    "w.3.2": "Data protection compliance",
    "team.note": "Images are representative.",
    "nav.guide": "Guide",
    "team.age": "Age",
    "tr.title": "How Your File Is Tracked",
    "tr.0.t": "Litigation files",
    "tr.0.d": "Court, file number, stage and next step of every case are recorded in one place.",
    "tr.1.t": "Enforcement files",
    "tr.1.d": "Payment orders, objections, attachments and collections are tracked by date.",
    "tr.2.t": "Hearings and deadlines",
    "tr.2.d": "Hearing dates and strict deadlines are assigned to an attorney with advance reminders.",
    "tr.3.t": "Documents",
    "tr.3.d": "Pleadings, notices and evidence are kept per file; incoming and outgoing papers are logged.",
    "tr.4.t": "Costs and accounts",
    "tr.4.d": "Court fees, expense advances and attorney fees are itemised separately.",
    "tr.5.t": "Client updates",
    "tr.5.d": "Developments are reported in writing and your questions reach the responsible attorney.",
    "hero.tap": "Tap to strike",
    "dl.title": "Deadlines Not to Miss",
    "dl.desc": "General rules. Special statutes may differ; consult a lawyer about your file.",
    "cnt.map": "Open map",
    "form.gmail": "Send with Gmail",
    "form.mailApp": "Send with mail app",
    "dl.0.a": "Reinstatement: apply to mediator",
    "dl.0.b": "1 month from termination notice",
    "dl.1.a": "Reinstatement: lawsuit if no settlement",
    "dl.1.b": "2 weeks from final minutes",
    "dl.2.a": "Limitation for severance and notice pay",
    "dl.2.b": "5 years",
    "dl.3.a": "Objection to payment order",
    "dl.3.b": "7 days from service",
    "dl.4.a": "Appeal in civil cases",
    "dl.4.b": "2 weeks from service of reasoned judgment",
    "dl.5.a": "Administrative lawsuit",
    "dl.5.b": "Generally 60 days (tax court 30 days)",
    pageTitle: "Timsah Law Firm | Ümraniye, Istanbul",
    pageDesc: "Timsah Law Firm: Legal counsel, dispute resolution, and litigation based in Ümraniye, Istanbul.",
    skip: "Skip to content",
    "brand.sub": "Law Firm",
    "nav.about": "Firm",
    "nav.practice": "Practice Areas",
    "nav.team": "Attorneys",
    "nav.pubs": "Precedents",
    "nav.calc": "Calculator",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.cta": "Appointment",
    "hero.eyebrow": "ÜMRANİYE · ISTANBUL · ATTORNEYS AT LAW",
    "hero.title": "Precision in Law,<br><span class=\"accent\">Principled &amp; Disciplined</span> Counsel",
    "hero.lead": "Timsah Law Firm provides legal representation and advisory services in individual and corporate matters, anchored in statutory rigor, confidentiality, and transparent process management.",
    "hero.cta1": "Request Consultation",
    "hero.cta2": "View Practice Areas",
    "hero.crestTitle": "Timsah Law Firm",
    "hero.meta1Label": "Headquarters",
    "hero.meta2Label": "Consultations",
    "hero.meta2Val": "By Appointment",
    "strip.1": "Attorney-Client Confidentiality",
    "strip.2": "Transparent Case Tracking",
    "strip.3": "24/7 Urgent Legal Support",
    "strip.4": "Istanbul Bar Association",
    "about.eyebrow": "01 · INSTITUTIONAL APPROACH",
    "about.title": "Measured Legal Discipline From Contract to Courtroom",
    "about.p1": "Operating from Ümraniye, Istanbul, Timsah Law Firm practices in strict accordance with the Turkish Attorneyship Law and the Union of Turkish Bar Associations (TBB) Professional Rules. From preventive advisory to appellate remedies, every matter is assessed strictly within its factual and statutory framework.",
    "about.p2": "With a restrained, non-promotional professional standard, we communicate procedural risks, statutory deadlines, and litigation costs clearly at every stage.",
    "law.1": "Attorneyship Law",
    "law.2": "Labor Law",
    "law.3": "Data Protection",
    "pr.1.t": "Confidentiality & Ethics",
    "pr.1.d": "All consultations, records, and trade secrets are safeguarded under Article 36 of the Attorneyship Law and data protection statutes.",
    "pr.2.t": "Transparent Case Management",
    "pr.2.d": "Every hearing, filing, statutory deadline, and cost item is reported in writing to eliminate procedural uncertainty.",
    "pr.3.t": "24/7 Urgent Legal Support",
    "pr.3.d": "Direct communication channels remain available for detentions, urgent statements, and time-critical legal interventions.",
    "practice.eyebrow": "02 · AREAS OF PRACTICE",
    "practice.title": "Practice Areas",
    "practice.desc": "Core legal disciplines in which we provide litigation, mediation, and preventive advisory services for individuals and enterprises.",
    "pc.1.t": "Criminal Law",
    "pc.1.d": "Defense and complainant representation across investigations and prosecutions, statement attendance, objections, and appeals.",
    "pc.2.t": "Family Law",
    "pc.2.d": "Confidential representation in uncontested and contested divorces, custody, alimony, compensation, and marital property liquidation.",
    "pc.3.t": "Corporate & Commercial Law",
    "pc.3.d": "Drafting and review of commercial contracts, company formation, shareholder disputes, and ongoing corporate governance.",
    "pc.4.t": "Labor & Social Security Law",
    "pc.4.d": "Severance, notice, and overtime claims, reinstatement actions, employment contract review, and mandatory mediation.",
    "pc.5.t": "IT & Data Protection (KVKK)",
    "pc.5.d": "Personal data compliance programs, VERBİS obligations, content access-blocking applications, and cybercrime matters.",
    "pc.6.t": "Real Estate & Lease Law",
    "pc.6.d": "Title deed cancellation and registration, rent determination and eviction suits, construction agreements, and partition actions.",
    "proc.eyebrow": "03 · CASE METHODOLOGY",
    "proc.title": "How We Work",
    "proc.1.t": "Preliminary Review",
    "proc.1.d": "Documents, statutory limitation periods, and the legal nature of the dispute are reviewed systematically at the outset.",
    "proc.2.t": "Strategy & Roadmap",
    "proc.2.d": "Litigation, enforcement, or mediation options are presented in writing weighing legal risk against expected cost.",
    "proc.3.t": "Execution & Reporting",
    "proc.3.d": "Pleadings, hearings, and interim rulings are tracked diligently with regular written client updates.",
    "proc.4.t": "Enforcement & Closure",
    "proc.4.d": "Through appellate stages and final judgment, practical enforcement is pursued until full file closure.",
    "team.eyebrow": "04 · ATTORNEYS",
    "team.title": "Our Team",
    "team.desc": "Registered with the Istanbul Bar Association, our attorneys collaborate under strict ethical rules and subject-matter division.",
    "team.bar": "Istanbul Bar Association",
    "tm.1.r": "Founding Attorney",
    "tm.1.b": "Focuses on criminal defense, cybercrime proceedings, and the resolution of complex commercial disputes.",
    "tm.1.tag2": "IT Law",
    "tm.2.r": "Attorney at Law",
    "tm.2.b": "Concentrates on family law, inheritance matters, employment claims, and mandatory mediation proceedings.",
    "tm.2.tag2": "Labor Law",
    "tm.3.r": "Attorney at Law",
    "tm.3.b": "Handles real estate, commercial and residential lease disputes, corporate contracts, and KVKK compliance.",
    "tm.3.tag1": "Real Estate",
    "tm.3.tag2": "KVKK & Corporate",
    "pub.eyebrow": "05 · INSIGHTS & CASE LAW",
    "pub.title": "Legal Publications & Precedents",
    "pub.desc": "Informative summary notes examining established jurisprudence of the Turkish Court of Cassation (Yargıtay).",
    "pub.read": "Read Summary",
    "pub.like": "Helpful",
    "pb.1.ch": "9th Civil Chamber · Yargıtay",
    "pb.1.dt": "12 December 2026",
    "pb.1.t": "Burden of Proof and Equity Discount in Overtime Claims",
    "pb.1.d": "Evaluation of witness testimony and discretionary equity deductions where signed timecards or payroll records are absent.",
    "pb.2.ch": "12th Criminal Chamber · Yargıtay",
    "pb.2.dt": "28 November 2026",
    "pb.2.t": "Digital Evidence Procedure Under CPC Art. 134",
    "pb.2.d": "Court order, forensic imaging, and hash-verification prerequisites for lawful admissibility of electronic evidence.",
    "pb.3.ch": "3rd Civil Chamber · Yargıtay",
    "pb.3.dt": "10 November 2026",
    "pb.3.t": "Rent Determination Criteria Beyond Five-Year Leases",
    "pb.3.d": "Interaction of CPI caps, comparable market valuations, and equitable discounts for long-term tenants.",
    "calc.eyebrow": "06 · INFORMATIONAL TOOL",
    "calc.title": "Severance & Notice Pay Calculator",
    "calc.desc": "Estimate Turkish statutory severance and notice pay figures based on service dates and gross monthly earnings.",
    "calc.start": "Start date of employment",
    "calc.end": "Termination date",
    "calc.salary": "Monthly gross salary (TRY)",
    "calc.salaryPh": "e.g. 50000",
    "calc.extras": "Regular monthly gross benefits (TRY)",
    "calc.extrasPh": "Transit, meal allowance, bonuses",
    "calc.taxBase": "Year-to-date cumulative income tax base (TRY, optional)",
    "calc.taxBasePh": "Shown on payslip; defaults to 0 if blank",
    "calc.submit": "Calculate Estimate",
    "calc.durationLabel": "Total length of service:",
    "calc.kTitle": "Severance Pay",
    "calc.iTitle": "Notice Pay",
    "calc.noticeDur": "Notice Period",
    "calc.gross": "Gross Amount",
    "calc.tax": "Income Tax",
    "calc.stamp": "Stamp Duty (0.759%)",
    "calc.net": "Estimated Net",
    "calc.iNote": "Payable by the party terminating without observing the notice period; does not arise in every termination.",
    "calc.disclaimer": "This calculator is provided strictly for informational purposes. Final entitlements depend on termination grounds, benefits, and payroll records; please seek formal legal counsel.",
    "form.eyebrow": "07 · PRELIMINARY ASSESSMENT",
    "form.title": "Appointment Request Form",
    "form.desc": "Complete the form below to schedule an in-person consultation at our Ümraniye office or an online video meeting.",
    "form.name": "Full Name",
    "form.namePh": "Your full name",
    "form.phone": "Phone Number",
    "form.email": "Email Address",
    "form.emailPh": "name@example.com",
    "form.topic": "Legal Matter",
    "form.select": "Select",
    "form.other": "Other",
    "form.meeting": "Preferred Consultation Type",
    "form.inPerson": "In-Person at Office",
    "form.online": "Online Video Meeting",
    "form.summary": "Brief Summary",
    "form.summaryPh": "Briefly outline the timeline and core nature of the matter.",
    "form.kvkkLink": "KVKK Privacy Notice",
    "form.kvkkRest": " — I have read and understood it.",
    "form.submit": "Prepare Request Email",
    "form.okTitle": "Your email is ready",
    "form.okText": "Not sent yet. Choose an option below, then press Send in the email that opens.",
    "form.demo": "Demo mode: The form is not yet connected to a live server endpoint; your information was not transmitted.",
    "form.newReq": "Submit Another Request",
    "faq.eyebrow": "08 · GENERAL INFORMATION",
    "faq.title": "Frequently Asked Questions",
    "fq.1.q": "How does filing a lawsuit and tracking a case work?",
    "fq.1.a": "We first review the facts and documents to identify jurisdiction, venue, and statutory deadlines. Where mandatory mediation applies, it must be initiated before filing suit. Thereafter, pleadings, court fees, preliminary examination, evidentiary hearings, and judgment follow. Criminal matters normally begin with a prosecutor's investigation.",
    "fq.2.q": "How are attorney fees determined?",
    "fq.2.a": "Fees are agreed in a written engagement agreement reflecting complexity, scope, and effort. They cannot fall below the Minimum Attorney Fee Tariff issued annually by the TBB. Contingency arrangements may not exceed 25% of the claim value. Court fees and litigation expenses are separate.",
    "fq.3.q": "What is mediation and when is it mandatory?",
    "fq.3.a": "Mediation is an alternative dispute resolution process assisted by a neutral mediator. Prior application is mandatory in most labor claims, commercial receivables, consumer and lease disputes, and partition suits. Applying is mandatory, though reaching settlement is voluntary.",
    "fq.4.q": "Which documents should I bring to the first meeting?",
    "fq.4.a": "Bringing court notices, enforcement papers, contracts, formal warnings, payslips, bank receipts, and written correspondence organized chronologically enables an accurate initial evaluation.",
    "cnt.eyebrow": "09 · OFFICE & CONTACT",
    "cnt.title": "Ümraniye Headquarters",
    "cnt.addrLabel": "Address",
    "cnt.phoneLabel": "Phone & Email",
    "cnt.hoursLabel": "Office Hours",
    "cnt.hoursVal": "Monday – Friday: 09:00 – 18:00<br>Saturday: By Appointment<br>Sunday: Closed",
    "cnt.copy": "Copy",
    "cnt.copyMail": "Copy Email",
    "ft.about": "Independent law firm providing legal counsel and litigation services from Ümraniye, Istanbul.",
    "ft.links": "Sections",
    "ft.tools": "Tools & Info",
    "ft.contact": "Direct Contact",
    "ft.rights": "All rights reserved.",
    "ft.tbb": "This website is prepared strictly for informational purposes under the Union of Turkish Bar Associations Advertising Ban Regulation and does not constitute legal advice or solicitation.",
    "kvkk.eyebrow": "LAW NO. 6698",
    "kvkk.title": "KVKK Privacy Notice",
    "modal.close": "Close",
    "modal.closeOk": "I Understand, Close",
    "float.call": "Call Now",
    "float.menu": "Contact"
  }
};

const MOTTOS = {
  tr: ["Adalet & Sır Saklama", "Mevzuat & Disiplin", "Şeffaf Temsil"],
  en: ["Justice & Confidentiality", "Statute & Discipline", "Transparent Counsel"]
};

const KVKK_CONTENT = {
  tr: [
    { type: "p", text: "Timsah Hukuk Bürosu olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca kişisel verilerinizin gizliliğine ve güvenliğine azami özen göstermekteyiz." },
    { type: "h4", text: "1. Veri Sorumlusu" },
    { type: "p", text: "Timsah Hukuk Bürosu — Saray Mah. Dr. Adnan Büyükdeniz Cad. No: 14, Kat: 6, 34768 Ümraniye / İstanbul. E-posta: kerpatanali@gmail.com" },
    { type: "h4", text: "2. İşlenen Kişisel Veriler ve Amaçları" },
    { type: "p", text: "Randevu formuyla paylaştığınız ad-soyad, telefon, e-posta, konu kategorisi, görüşme tercihi ve kısa olay özeti; yalnızca iletişim faaliyetlerinin yürütülmesi ve ön değerlendirme randevusunun planlanması amacıyla işlenir. Form bilgileri sitede saklanmaz; sizin e-posta hesabınızdan gönderdiğiniz iletiyle bize ulaşır." },
    { type: "h4", text: "3. Hukuki Sebep ve Aktarım" },
    { type: "p", text: "Verileriniz KVKK md. 5/2-(c) ve md. 5/2-(f) uyarınca işlenmekte olup kanuni zorunluluklar dışında üçüncü kişi veya kurumlarla paylaşılmaz." },
    { type: "h4", text: "4. Haklarınız" },
    { type: "p", text: "KVKK md. 11 kapsamındaki bilgi alma, düzeltme, silme ve itiraz haklarınızı kerpatanali@gmail.com adresine başvurarak kullanabilirsiniz." }
  ],
  en: [
    { type: "p", text: "Pursuant to Turkish Personal Data Protection Law No. 6698 (“KVKK”), Timsah Law Firm places utmost priority on the confidentiality and security of your personal data." },
    { type: "h4", text: "1. Data Controller" },
    { type: "p", text: "Timsah Law Firm — Saray Mah. Dr. Adnan Büyükdeniz Cad. No: 14, Kat: 6, 34768 Ümraniye / Istanbul. Email: kerpatanali@gmail.com" },
    { type: "h4", text: "2. Processed Data and Purposes" },
    { type: "p", text: "Full name, phone number, email address, legal topic, meeting preference, and brief summary submitted through the appointment form are processed solely to coordinate communications and schedule consultations. The site does not store form data; it reaches us only through the email you send from your own account." },
    { type: "h4", text: "3. Legal Basis and Transfer" },
    { type: "p", text: "Personal data is processed under Articles 5/2-(c) and 5/2-(f) of Law No. 6698 and is never shared with third parties except where required by law." },
    { type: "h4", text: "4. Your Rights" },
    { type: "p", text: "You may exercise your rights to access, rectify, or erase your personal data under Article 11 by writing to kerpatanali@gmail.com." }
  ]
};

const PUBLICATIONS = {
  "pub-1": {
    tr: {
      chamber: "Yargıtay 9. Hukuk Dairesi · Yerleşik İçtihat Özeti",
      title: "Fazla Mesai Alacaklarında İspat Yükü ve Hakkaniyet İndirimi",
      date: "12 Aralık 2026 · Bilgilendirme Notu",
      paragraphs: [
        "İş yargılamasında fazla çalışma yaptığını iddia eden işçi bu iddiasını, karşılığının ödendiğini ise işveren ispatlamakla yükümlüdür. İmzalı ve ihtirazi kayıtsız bordrolarda tahakkuk varsa, aksi eşdeğer yazılı delille kanıtlanmalıdır.",
        "Yazılı puantaj kaydı veya imzalı bordronun bulunmadığı hallerde aynı dönemde çalışan tanık beyanları ile işin yoğunluğu birlikte değerlendirilir."
      ],
      heading: "Öne Çıkan İlkeler",
      bullets: [
        "Tanık anlatımları yalnızca fiilen birlikte çalışılan dönem için esas alınır.",
        "Uzun süreli fazla mesai hesabında makul oranda hakkaniyet (takdiri) indirimi uygulanabilir.",
        "Bordroda sembolik tahakkuk yapılması halinde aşan süreler her türlü delille ispatlanabilir."
      ],
      note: "Bu özet genel bilgilendirme amaçlıdır; somut dosyada ayrıca hukuki değerlendirme yapılmalıdır."
    },
    en: {
      chamber: "9th Civil Chamber · Established Jurisprudence",
      title: "Burden of Proof and Equity Discount in Overtime Claims",
      date: "12 December 2026 · Legal Note",
      paragraphs: [
        "In Turkish labor litigation, the employee bears the burden of proving overtime hours worked, while the employer must prove payment. Signed payslips without reservation create strong written proof.",
        "Where written timecards or signed payrolls are unavailable, courts assess witness testimony from overlapping employment periods alongside workplace conditions."
      ],
      heading: "Key Principles",
      bullets: [
        "Witness statements are weighted strictly for periods worked concurrently.",
        "Long-term overtime calculations based on witnesses are commonly subject to a reasonable equity discount.",
        "Symbolic payroll entries do not bar employees from proving excess overtime with other evidence."
      ],
      note: "Prepared strictly for general information; specific disputes require individual legal review."
    }
  },
  "pub-2": {
    tr: {
      chamber: "Yargıtay 12. Ceza Dairesi · Yerleşik İçtihat Özeti",
      title: "Dijital Delillerde CMK m. 134 Usul ve İspat Gücü",
      date: "28 Kasım 2026 · Bilgilendirme Notu",
      paragraphs: [
        "Bilişim sistemleri ve kütüklerinde arama, kopyalama ve elkoyma işlemleri 5271 sayılı CMK m. 134 uyarınca sıkı şekil şartlarına tabidir. Başka suretle delil elde etme imkânının bulunmaması aranır.",
        "Hukuka aykırı biçimde elde edilen veya teknik bütünlüğü doğrulanamayan dijital veriler hükme esas alınamaz."
      ],
      heading: "Savunma ve İnceleme İlkeleri",
      bullets: [
        "İşlem öncesinde hâkim kararı (veya gecikmesinde sakınca bulunan hallerde onaylı savcı kararı) bulunmalıdır.",
        "Kopyalama sırasında bütünlüğü doğrulayan hash değerleri tutanağa kaydedilmelidir.",
        "Bilirkişi incelemelerinde değiştirilmemiş orijinal imaj esas alınır."
      ],
      note: "Bu özet genel bilgilendirme amaçlıdır; somut dosyada ayrıca hukuki değerlendirme yapılmalıdır."
    },
    en: {
      chamber: "12th Criminal Chamber · Established Jurisprudence",
      title: "Digital Evidence Procedure Under CPC Art. 134",
      date: "28 November 2026 · Legal Note",
      paragraphs: [
        "Search, imaging, and seizure of digital devices and computer records are subject to strict procedural safeguards under Article 134 of the Turkish Code of Criminal Procedure.",
        "Unlawfully obtained electronic material or data lacking verified forensic integrity cannot serve as the basis for a conviction."
      ],
      heading: "Procedural Safeguards",
      bullets: [
        "A prior judicial warrant (or authorized prosecutorial order in urgent circumstances) is mandatory.",
        "Cryptographic hash values verifying image integrity must be recorded in the seizure minutes.",
        "Expert examinations must rely on unaltered forensic copies."
      ],
      note: "Prepared strictly for general information; specific disputes require individual legal review."
    }
  },
  "pub-3": {
    tr: {
      chamber: "Yargıtay 3. Hukuk Dairesi · Yerleşik İçtihat Özeti",
      title: "Beş Yılı Dolduran Kira Sözleşmelerinde Tespit Kriterleri",
      date: "10 Kasım 2026 · Bilgilendirme Notu",
      paragraphs: [
        "Türk Borçlar Kanunu m. 344/3 uyarınca beş yıldan uzun süreli veya beş yıl sonunda yenilenen kira sözleşmelerinde yeni dönem bedeli hâkim tarafından hakkaniyete göre belirlenir.",
        "Değerlendirmede yalnızca endeks oranıyla sınırlı kalınmayıp kiralananın durumu ve çevredeki emsal kira sözleşmeleri incelenir."
      ],
      heading: "Uygulamadaki Ölçütler",
      bullets: [
        "TÜFE on iki aylık ortalaması, kiralananın konumu ve güncel emsal kira bedelleri birlikte değerlendirilir.",
        "Eski kiracı lehine hak ve nesafet indirimi uygulanması yerleşik içtihattır.",
        "Dava ve ihtar süreleri (TBK m. 345) kararın hangi dönemden itibaren geçerli olacağını belirler."
      ],
      note: "Bu özet genel bilgilendirme amaçlıdır; somut dosyada ayrıca hukuki değerlendirme yapılmalıdır."
    },
    en: {
      chamber: "3rd Civil Chamber · Established Jurisprudence",
      title: "Rent Determination Criteria Beyond Five-Year Leases",
      date: "10 November 2026 · Legal Note",
      paragraphs: [
        "Under Article 344/3 of the Turkish Code of Obligations, courts determine equitable rent levels for leases extending past five years regardless of standard index caps.",
        "Assessments examine physical condition, location, and verified comparable lease agreements through expert inspection."
      ],
      heading: "Key Criteria",
      bullets: [
        "12-month CPI averages, property condition, and comparable market rents are evaluated jointly.",
        "An equitable tenant discount is consistently applied for long-term occupants.",
        "Statutory notice and filing timelines (Art. 345) govern the effective start date of adjusted rent."
      ],
      note: "Prepared strictly for general information; specific disputes require individual legal review."
    }
  }
};

/* ===== YARDIMCILAR ===== */
const $ = (id) => document.getElementById(id);
const round = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let currentLang = "tr";
try {
  const saved = localStorage.getItem("timsah_lang");
  if (saved === "tr" || saved === "en") currentLang = saved;
} catch { /* ignore */ }

let currentPubId = null;
let lastCalcSnapshot = null;
let mottoIndex = 0;

const money = (n) =>
  n.toLocaleString(currentLang === "en" ? "en-US" : "tr-TR", { style: "currency", currency: "TRY" });

function showAlert(box, message) {
  box.textContent = message;
  box.hidden = !message;
}

/* ===== 10. HATA TİTREMESİ ===== */
function triggerShake(el) {
  if (!el || reducedMotion) return;
  el.classList.remove("shake");
  void el.offsetWidth;
  el.classList.add("shake");
  el.addEventListener("animationend", () => el.classList.remove("shake"), { once: true });
}

/* ===== 17. BİLDİRİM (TOAST) ===== */
function showToast(message, isError = false) {
  const stack = $("toastStack");
  if (!stack) return;
  const toast = document.createElement("div");
  toast.className = `toast${isError ? " toast-error" : ""}`;
  toast.setAttribute("role", isError ? "alert" : "status");
  toast.textContent = message;
  stack.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("toast-out");
    setTimeout(() => toast.remove(), 260);
  }, 3200);
}

/* ===== TOKMAK SESİ VE VURUŞ ===== */
let soundOn = true;
try { soundOn = localStorage.getItem("timsah_sound") !== "off"; } catch { /* ignore */ }
let audioCtx = null;

function playGavel() {
  if (!soundOn) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  audioCtx = audioCtx || new AC();
  if (audioCtx.state === "suspended") audioCtx.resume();
  const t = audioCtx.currentTime;
  // Ahşap gövde: hızla sönen iki alçak ton
  [[190, 0.9, 0.16], [430, 0.35, 0.08]].forEach(([freq, vol, len]) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.6, t + len);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + len);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + len);
  });
  // Çarpma anı: kısa gürültü
  const buf = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * 0.03), audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const noise = audioCtx.createBufferSource();
  const filter = audioCtx.createBiquadFilter();
  const g = audioCtx.createGain();
  filter.type = "bandpass";
  filter.frequency.value = 1800;
  g.gain.value = 0.5;
  noise.buffer = buf;
  noise.connect(filter).connect(g).connect(audioCtx.destination);
  noise.start(t);
}

function restart(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

const gavel = $("gavelCursor");
if (finePointer) {
  document.addEventListener("pointermove", (e) => {
    document.body.classList.add("has-gavel");
    gavel.style.translate = `${e.clientX}px ${e.clientY}px`;
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => document.body.classList.remove("has-gavel"));
}

// Sol tık: tokmak iner, ses vuruş anında gelir
document.addEventListener(finePointer ? "pointerdown" : "click", (e) => {
  if (e.button !== 0 || e.target.closest("#soundBtn")) return;
  if (finePointer) restart(gavel, "hit");
  setTimeout(playGavel, finePointer ? 90 : 0);
  if (e.target.closest("a, button, input, select, textarea, label, .modal")) return;
  const fx = $("strike");
  fx.style.left = `${e.clientX}px`;
  fx.style.top = `${e.clientY}px`;
  restart(fx, "go");
});

const soundBtn = $("soundBtn");
function syncSound() {
  soundBtn.textContent = currentLang === "en" ? (soundOn ? "Sound on" : "Sound off") : (soundOn ? "Ses açık" : "Ses kapalı");
  soundBtn.setAttribute("aria-pressed", String(soundOn));
}
soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  try { localStorage.setItem("timsah_sound", soundOn ? "on" : "off"); } catch { /* ignore */ }
  syncSound();
  playGavel();
});

/* ===== 2. RAKAM GİRİŞİ (Count-up / Rolling Digits) ===== */
function animateValue(el, target, formatter = (v) => String(Math.round(v)), duration = 680) {
  if (reducedMotion || !el) {
    el.textContent = formatter(target);
    return;
  }
  const start = performance.now();
  function frame(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = formatter(target * eased);
    if (t < 1) requestAnimationFrame(frame);
    else el.textContent = formatter(target);
  }
  requestAnimationFrame(frame);
}

/* ===== 3. YAZI DEĞİŞİMİ (Hero Crest Motto Döngüsü) ===== */
const crestMottoEl = $("crestMotto");
if (crestMottoEl && !reducedMotion) {
  setInterval(() => {
    const list = MOTTOS[currentLang] || MOTTOS.tr;
    mottoIndex = (mottoIndex + 1) % list.length;
    crestMottoEl.classList.add("is-swapping");
    setTimeout(() => {
      crestMottoEl.textContent = list[mottoIndex];
      crestMottoEl.classList.remove("is-swapping");
    }, 300);
  }, 3600);
}

/* ===== DİL DEĞİŞTİRİCİ (TR / EN) ===== */
function renderKvkkBody() {
  const body = $("kvkkBody");
  if (!body) return;
  const nodes = (KVKK_CONTENT[currentLang] || KVKK_CONTENT.tr).map((b) => {
    const el = document.createElement(b.type);
    el.textContent = b.text;
    return el;
  });
  body.replaceChildren(...nodes);
}

function renderPublicationModal(pubId, withSkeleton = false) {
  const entry = PUBLICATIONS[pubId];
  if (!entry) return;
  const pub = entry[currentLang] || entry.tr;
  const body = $("pubModalBody");

  $("pubModalChamber").textContent = pub.chamber;
  $("pubModalTitle").textContent = pub.title;
  $("pubModalDate").textContent = pub.date;

  const populate = () => {
    const nodes = pub.paragraphs.map((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      return p;
    });
    const h4 = document.createElement("h4");
    h4.textContent = pub.heading;
    nodes.push(h4);

    const ul = document.createElement("ul");
    pub.bullets.forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      ul.appendChild(li);
    });
    nodes.push(ul);

    const note = document.createElement("p");
    note.className = "hint";
    note.textContent = pub.note;
    nodes.push(note);
    body.replaceChildren(...nodes);
  };

  if (withSkeleton && !reducedMotion) {
    // 12. İskelet Yükleme
    body.innerHTML =
      '<div class="skel-bar w-100"></div><div class="skel-bar w-90"></div><div class="skel-bar w-80"></div><div class="skel-bar w-60"></div><div class="skel-bar w-100"></div>';
    setTimeout(populate, 320);
  } else {
    populate();
  }
}

function applyLanguage(lang, notify = false) {
  currentLang = lang === "en" ? "en" : "tr";
  const dict = I18N[currentLang];

  document.body.classList.remove("lang-switching");
  void document.body.offsetWidth;
  document.body.classList.add("lang-switching");
  setTimeout(() => document.body.classList.remove("lang-switching"), 380);

  document.documentElement.lang = currentLang;
  document.title = dict.pageTitle;
  document.querySelector('meta[name="description"]')?.setAttribute("content", dict.pageDesc);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = dict[el.dataset.i18n];
    if (val !== undefined) el.textContent = val;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const val = dict[el.dataset.i18nHtml];
    if (val !== undefined) el.innerHTML = val;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const val = dict[el.dataset.i18nPh];
    if (val !== undefined) el.setAttribute("placeholder", val);
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  if (crestMottoEl) crestMottoEl.textContent = MOTTOS[currentLang][mottoIndex % MOTTOS[currentLang].length];
  renderKvkkBody();
  if (currentPubId && !$("pubModal").hidden) renderPublicationModal(currentPubId, false);
  if (lastCalcSnapshot && !$("calcResult").hidden) renderCalcResult(lastCalcSnapshot, false);

  try { localStorage.setItem("timsah_lang", currentLang); } catch { /* ignore */ }
  requestAnimationFrame(updateFluidIndicator);

  if (notify) {
    showToast(currentLang === "en" ? "Language switched to English" : "Dil Türkçe olarak değiştirildi");
  }
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang, true);
  });
});

/* ===== 5. SIVI MENÜ & SCROLL SPY ===== */
const navbar = $("navbar");
const navToggle = $("navToggle");
const navMenu = $("navMenu");
const navFluid = $("navFluid");
const navLinks = [...navMenu.querySelectorAll('a:not(.btn)[href^="#"]')];

function moveFluidTo(el) {
  if (!navFluid || !el || window.innerWidth <= 960) return;
  const menuRect = navMenu.getBoundingClientRect();
  const rect = el.getBoundingClientRect();
  navFluid.style.width = `${rect.width}px`;
  navFluid.style.transform = `translateX(${rect.left - menuRect.left}px)`;
  navFluid.style.opacity = "1";
}

function updateFluidIndicator() {
  const active = navMenu.querySelector("a.is-active:not(.btn)");
  if (active) moveFluidTo(active);
  else if (navFluid) navFluid.style.opacity = "0";
}

navLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => moveFluidTo(link));
});
navMenu.addEventListener("mouseleave", updateFluidIndicator);
window.addEventListener("resize", updateFluidIndicator);

function setMenu(open) {
  navbar.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
}

function updateNavbarOnScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 24);
  const probeY = window.scrollY + navbar.offsetHeight + 130;
  let activeId = "";
  for (const link of navLinks) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section && section.offsetTop <= probeY) activeId = section.id;
  }
  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
  });
  updateFluidIndicator();
}

window.addEventListener("scroll", updateNavbarOnScroll, { passive: true });
updateNavbarOnScroll();

navToggle.addEventListener("click", () => setMenu(!navbar.classList.contains("open")));
navMenu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && navbar.classList.contains("open")) setMenu(false); });

/* ===== SCROLL REVEAL + 2. RAKAM GİRİŞİ + 9. KART YELPAZESİ ===== */
(function initObservers() {
  document.querySelectorAll(".practice-grid, .team-grid, .process-grid, .principles").forEach((group) => {
    group.querySelectorAll(".reveal").forEach((el, idx) => {
      el.style.setProperty("--reveal-delay", `${Math.min(idx * 70, 280)}ms`);
    });
  });

  const revealTargets = document.querySelectorAll(".reveal:not(.active)");
  const digitTargets = document.querySelectorAll(".digit-roll");
  const pubFan = $("pubFan");

  if (!("IntersectionObserver" in window) || reducedMotion) {
    revealTargets.forEach((el) => el.classList.add("active"));
    pubFan?.classList.add("fanned");
    return;
  }

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -28px 0px" });
  revealTargets.forEach((el) => revealObs.observe(el));

  const digitObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = Number(el.dataset.target);
        if (Number.isFinite(target)) animateValue(el, target, (v) => String(Math.round(v)), 750);
        digitObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  digitTargets.forEach((el) => digitObs.observe(el));

  if (pubFan) {
    const fanObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          pubFan.classList.add("fanned");
          fanObs.unobserve(pubFan);
        }
      });
    }, { threshold: 0.25 });
    fanObs.observe(pubFan);
  }
})();

/* ===== 18. BEĞENİ DÜĞMESİ (Local Storage) ===== */
let likedMap = {};
try { likedMap = JSON.parse(localStorage.getItem("timsah_likes") || "{}"); } catch { likedMap = {}; }

document.querySelectorAll("[data-like]").forEach((btn) => {
  const id = btn.dataset.like;
  const countEl = btn.querySelector(".like-count");
  const sync = () => {
    const isLiked = Boolean(likedMap[id]);
    btn.classList.toggle("liked", isLiked);
    btn.setAttribute("aria-pressed", String(isLiked));
    if (countEl) countEl.textContent = isLiked ? "1" : "0";
  };
  sync();

  btn.addEventListener("click", () => {
    likedMap[id] = !likedMap[id];
    try { localStorage.setItem("timsah_likes", JSON.stringify(likedMap)); } catch { /* ignore */ }
    sync();
    showToast(
      likedMap[id]
        ? (currentLang === "en" ? "Marked as helpful" : "Faydalı olarak işaretlendi")
        : (currentLang === "en" ? "Removed from helpful" : "İşaret kaldırıldı")
    );
  });
});

/* ===== 6. SİMGE DEĞİŞİMİ: KOPYALAMA BUTONLARI + TOAST ===== */
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(val);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = val;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    btn.classList.add("copied");
    showToast(currentLang === "en" ? "Copied to clipboard" : "Panoya kopyalandı");
    setTimeout(() => btn.classList.remove("copied"), 1800);
  });
});

/* ===== 16. DÜĞMEDEN MENÜ (FAB Toggle) ===== */
const fabMenu = $("fabMenu");
const fabToggle = $("fabToggle");
if (fabMenu && fabToggle) {
  const setFab = (open) => {
    fabMenu.classList.toggle("open", open);
    fabToggle.setAttribute("aria-expanded", String(open));
  };
  fabToggle.addEventListener("click", () => setFab(!fabMenu.classList.contains("open")));
  fabMenu.querySelectorAll(".fab-item").forEach((item) => {
    item.addEventListener("click", () => setFab(false));
  });
  document.addEventListener("click", (e) => {
    if (!fabMenu.contains(e.target) && fabMenu.classList.contains("open")) setFab(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && fabMenu.classList.contains("open")) setFab(false);
  });
}

/* ===== MODALLAR ===== */
let activeModal = null;
let lastFocusedEl = null;

function openModal(modalEl, triggerEl = null) {
  if (!modalEl) return;
  if (activeModal && activeModal !== modalEl) closeActiveModal(false);
  lastFocusedEl = triggerEl || document.activeElement;
  activeModal = modalEl;
  modalEl.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    modalEl.classList.add("open");
    modalEl.querySelector("[data-close-modal]")?.focus();
  });
}

function closeActiveModal(restoreFocus = true) {
  if (!activeModal) return;
  const el = activeModal;
  activeModal = null;
  el.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(() => { if (!el.classList.contains("open")) el.hidden = true; }, reducedMotion ? 0 : 250);
  if (restoreFocus && lastFocusedEl?.focus) lastFocusedEl.focus();
}

document.querySelectorAll(".modal").forEach((m) => {
  m.addEventListener("click", (e) => {
    if (e.target === m || e.target.closest("[data-close-modal]")) closeActiveModal();
  });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && activeModal) closeActiveModal(); });

const kvkkLink = $("kvkkLink");
const footerKvkkBtn = $("footerKvkkBtn");
const kvkkModal = $("kvkkModal");
if (kvkkLink && kvkkModal) {
  kvkkLink.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    openModal(kvkkModal, kvkkLink);
  });
}
if (footerKvkkBtn && kvkkModal) {
  footerKvkkBtn.addEventListener("click", () => openModal(kvkkModal, footerKvkkBtn));
}

document.querySelectorAll("[data-pub]").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentPubId = btn.dataset.pub;
    renderPublicationModal(currentPubId, true);
    openModal($("pubModal"), btn);
  });
});

/* ===== KIDEM & İHBAR TAZMİNATI HESAPLAYICI ===== */
function addMonths(date, months) {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + months;
  const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(date.getUTCDate(), lastDay)));
}
function workDuration(start, end) {
  const stop = new Date(end.getTime() + 86400000);
  let total = (stop.getUTCFullYear() - start.getUTCFullYear()) * 12 + stop.getUTCMonth() - start.getUTCMonth();
  if (addMonths(start, total) > stop) total--;
  const days = Math.round((stop - addMonths(start, total)) / 86400000);
  return { years: Math.floor(total / 12), months: total % 12, days, totalMonths: total };
}
function noticeWeeks({ totalMonths, days }) {
  if (totalMonths < 6) return 2;
  if (totalMonths < 18) return 4;
  if (totalMonths < 36 || (totalMonths === 36 && days === 0)) return 6;
  return 8;
}
function incomeTax(base, year) {
  let tax = 0, lower = 0;
  for (const [upper, rate] of TAX_TABLES[taxYearFor(year)]) {
    if (base <= lower) break;
    tax += (Math.min(base, upper) - lower) * rate;
    lower = upper;
  }
  return tax;
}

function renderCalcResult(snap, roll = true) {
  const isEn = currentLang === "en";
  $("duration").textContent = isEn
    ? `${snap.duration.years} yrs, ${snap.duration.months} mos, ${snap.duration.days} days`
    : `${snap.duration.years} yıl, ${snap.duration.months} ay, ${snap.duration.days} gün`;

  if (roll) {
    animateValue($("kGross"), snap.kGross, money);
    animateValue($("kStamp"), snap.kStamp, (v) => (v > 0 ? `- ${money(v)}` : money(0)));
    animateValue($("kNet"), snap.kGross - snap.kStamp, money);
    animateValue($("iGross"), snap.iGross, money);
    animateValue($("iTax"), snap.iTax, (v) => (v > 0 ? `- ${money(v)}` : money(0)));
    animateValue($("iStamp"), snap.iStamp, (v) => (v > 0 ? `- ${money(v)}` : money(0)));
    animateValue($("iNet"), snap.iGross - snap.iTax - snap.iStamp, money);
  } else {
    $("kGross").textContent = money(snap.kGross);
    $("kStamp").textContent = snap.kStamp > 0 ? `- ${money(snap.kStamp)}` : money(0);
    $("kNet").textContent = money(snap.kGross - snap.kStamp);
    $("iGross").textContent = money(snap.iGross);
    $("iTax").textContent = snap.iTax > 0 ? `- ${money(snap.iTax)}` : money(0);
    $("iStamp").textContent = snap.iStamp > 0 ? `- ${money(snap.iStamp)}` : money(0);
    $("iNet").textContent = money(snap.iGross - snap.iTax - snap.iStamp);
  }

  $("iWeeks").textContent = isEn ? `${snap.weeks} weeks` : `${snap.weeks} hafta`;
  $("kNote").textContent = !snap.eligible
    ? (isEn ? "At least 1 full year of service is required for severance pay." : "Kıdem tazminatına hak kazanmak için en az 1 tam yıllık çalışma gerekir.")
    : snap.wage > snap.ceiling
      ? (isEn ? `Because gross pay exceeds the statutory cap, ${money(snap.ceiling)} was applied.` : `Giydirilmiş brüt ücret tavanı aştığı için ${money(snap.ceiling)} tavanı esas alındı.`)
      : (isEn ? "Entitlement depends on the legal grounds for termination." : "Hak kazanma, iş sözleşmesinin sona erme nedenine bağlıdır.");

  const warnings = [];
  if (snap.eligible && snap.endValue > CEILING_VALID_UNTIL && snap.wage > snap.ceiling) {
    warnings.push(
      isEn
        ? "The 2027 severance ceiling is not entered yet; the July–December 2026 cap was used, so the real amount may be higher."
        : "2027 kıdem tavanı henüz sisteme girilmedi; Temmuz–Aralık 2026 tavanı kullanıldı. Gerçek tutar daha yüksek olabilir."
    );
  }
  if (snap.endYear !== taxYearFor(snap.endYear)) {
    warnings.push(
      isEn
        ? `Notice pay income tax used ${taxYearFor(snap.endYear)} brackets; results may differ for other years.`
        : `İhbar gelir vergisi ${taxYearFor(snap.endYear)} yılı dilimleriyle hesaplandı; farklı yıllarda net tutar değişebilir.`
    );
  }
  $("calcWarnings").replaceChildren(...warnings.map((t) => {
    const li = document.createElement("li");
    li.textContent = t;
    return li;
  }));
}

const calcForm = $("calcForm");
const calcResult = $("calcResult");
const calcSkeleton = $("calcSkeleton");
const calcAlert = $("calcAlert");

calcForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const isEn = currentLang === "en";
  const fail = (msg, id) => {
    showAlert(calcAlert, msg);
    calcResult.hidden = true;
    calcSkeleton.hidden = true;
    const f = $(id);
    f?.classList.add("invalid");
    triggerShake(f);
    triggerShake(calcAlert);
    showToast(msg, true);
    f?.focus();
  };

  calcForm.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));

  const startValue = $("startDate").value;
  const endValue = $("endDate").value;
  const salaryRaw = $("salary").value.trim();
  const extrasRaw = $("extras").value.trim();
  const taxBaseRaw = $("taxBase").value.trim();

  const salary = Number(salaryRaw);
  const extras = extrasRaw === "" ? 0 : Number(extrasRaw);
  const taxBase = taxBaseRaw === "" ? 0 : Number(taxBaseRaw);

  if (!startValue) return fail(isEn ? "Please enter the employment start date." : "Lütfen işe giriş tarihini girin.", "startDate");
  if (!endValue) return fail(isEn ? "Please enter the termination date." : "Lütfen işten çıkış tarihini girin.", "endDate");
  if (startValue < "1950-01-01") return fail(isEn ? "Please check the start date." : "İşe giriş tarihini kontrol edin.", "startDate");
  if (endValue < startValue) return fail(isEn ? "Termination date cannot precede start date." : "İşten çıkış tarihi, işe giriş tarihinden önce olamaz.", "endDate");
  if (endValue < CEILINGS[CEILINGS.length - 1][0]) return fail(isEn ? "Dates before 2015 are not supported." : "Bu araç 2015 öncesi çıkış tarihlerini hesaplamaz.", "endDate");
  if (endValue > "2100-12-31") return fail(isEn ? "Please check the termination date." : "İşten çıkış tarihini kontrol edin.", "endDate");
  if (!salaryRaw || !Number.isFinite(salary) || salary <= 0) return fail(isEn ? "Enter a valid gross salary greater than zero." : "Lütfen sıfırdan büyük geçerli bir brüt maaş girin.", "salary");
  if (!Number.isFinite(extras) || extras < 0) return fail(isEn ? "Benefits cannot be negative." : "Ek ödeme tutarı negatif olamaz.", "extras");
  if (!Number.isFinite(taxBase) || taxBase < 0) return fail(isEn ? "Tax base cannot be negative." : "Vergi matrahı negatif olamaz.", "taxBase");

  showAlert(calcAlert, "");

  const start = new Date(`${startValue}T00:00:00Z`);
  const end = new Date(`${endValue}T00:00:00Z`);
  const duration = workDuration(start, end);
  const wage = salary + extras;
  const ceiling = (CEILINGS.find(([from]) => endValue >= from) || CEILINGS[0])[1];
  const eligible = duration.years >= 1;
  const base = Math.min(wage, ceiling);
  const kGross = eligible ? round(base * (duration.years + duration.months / 12 + duration.days / 365)) : 0;
  const kStamp = round(kGross * STAMP_RATE);
  const weeks = noticeWeeks(duration);
  const iGross = round((wage / 30) * weeks * 7);
  const iTax = round(incomeTax(taxBase + iGross, end.getUTCFullYear()) - incomeTax(taxBase, end.getUTCFullYear()));
  const iStamp = round(iGross * STAMP_RATE);

  lastCalcSnapshot = {
    duration, wage, ceiling, eligible, kGross, kStamp, weeks, iGross, iTax, iStamp,
    endValue, endYear: end.getUTCFullYear()
  };

  // 12. İskelet Yükleme → 2. Rakam Girişi
  calcResult.hidden = true;
  if (!reducedMotion) {
    calcSkeleton.hidden = false;
    calcSkeleton.scrollIntoView({ behavior: "smooth", block: "nearest" });
    setTimeout(() => {
      calcSkeleton.hidden = true;
      calcResult.hidden = false;
      renderCalcResult(lastCalcSnapshot, true);
    }, 420);
  } else {
    calcResult.hidden = false;
    renderCalcResult(lastCalcSnapshot, false);
  }
});

calcForm.addEventListener("input", (e) => {
  e.target.classList.remove("invalid");
  calcResult.hidden = true;
  calcSkeleton.hidden = true;
  showAlert(calcAlert, "");
});

/* ===== RANDEVU FORMU (4. Konfeti + 7. Onay İşareti + 10. Hata Titremesi) ===== */
const form = $("appointmentForm");
const formAlert = $("formAlert");
const formSuccess = $("formSuccess");

form.addEventListener("input", (e) => {
  if (e.target.name) form.querySelectorAll(`[name="${e.target.name}"]`).forEach((el) => el.classList.remove("invalid"));
  if (!form.querySelector(".invalid")) showAlert(formAlert, "");
});
form.addEventListener("change", (e) => {
  if (e.target.name) form.querySelectorAll(`[name="${e.target.name}"]`).forEach((el) => el.classList.remove("invalid"));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const isEn = currentLang === "en";
  const data = new FormData(form);
  const labels = isEn
    ? { name: "Full Name", phone: "Phone", email: "Email", topic: "Legal Matter", meeting: "Meeting Type", summary: "Summary", kvkk: "KVKK Privacy Notice" }
    : { name: "Ad Soyad", phone: "Telefon", email: "E-posta", topic: "Hukuki Konu", meeting: "Görüşme Türü", summary: "Olay Özeti", kvkk: "KVKK onayı" };

  form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
  const missing = Object.keys(labels).filter((key) => !String(data.get(key) || "").trim());
  const errors = [];

  if (missing.length) {
    errors.push(
      isEn
        ? `Please complete: ${missing.map((k) => labels[k]).join(", ")}.`
        : `Lütfen şu alanları doldurun: ${missing.map((k) => labels[k]).join(", ")}.`
    );
  }

  const rawPhone = String(data.get("phone") || "").replace(/[\s()-]/g, "");
  if (!missing.includes("phone") && !/^(\+90|0)?[1-9]\d{9}$/.test(rawPhone) && !/^\+(?!90)\d{8,15}$/.test(rawPhone)) {
    errors.push(isEn ? "Enter a valid phone number." : "Geçerli bir telefon numarası girin (örn. 05xx xxx xx xx).");
    missing.push("phone");
  }

  const emailValue = String(data.get("email") || "").trim();
  if (!missing.includes("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailValue)) {
    errors.push(isEn ? "Enter a valid email address." : "Geçerli bir e-posta adresi girin.");
    missing.push("email");
  }

  const summaryValue = String(data.get("summary") || "").trim();
  if (!missing.includes("summary") && summaryValue.length < 10) {
    errors.push(isEn ? "Please summarize the matter in at least 10 characters." : "Lütfen konuyu en az 10 karakter ile kısaca özetleyin.");
    missing.push("summary");
  }

  if (errors.length) {
    missing.forEach((key) => {
      form.querySelectorAll(`[name="${key}"]`).forEach((el) => {
        el.classList.add("invalid");
        triggerShake(el.closest(".custom-check-label") || el);
      });
    });
    const message = errors.join(" ");
    showAlert(formAlert, message);
    triggerShake(formAlert);
    showToast(isEn ? "Please check the highlighted fields" : "Lütfen işaretli alanları kontrol edin", true);
    form.querySelector(".invalid")?.focus();
    return;
  }

  showAlert(formAlert, "");
  const subject = `${isEn ? "Appointment request" : "Randevu talebi"}: ${data.get("topic")} - ${data.get("name")}`;
  const body = ["name", "phone", "email", "topic", "meeting", "summary"]
    .map((k) => `${labels[k]}: ${data.get(k)}`)
    .join("\n");
  const q = encodeURIComponent;
  $("gmailLink").href = `https://mail.google.com/mail/?view=cm&fs=1&to=${OFFICE_EMAIL}&su=${q(subject)}&body=${q(body)}`;
  $("mailLink").href = `mailto:${OFFICE_EMAIL}?subject=${q(subject)}&body=${q(body)}`;
  form.reset();
  form.hidden = true;
  formSuccess.hidden = false;
  formSuccess.focus();
});

$("newRequest").addEventListener("click", () => {
  formSuccess.hidden = true;
  form.hidden = false;
  form.querySelector('[name="name"]')?.focus();
});

/* ===== SSS ACCORDION (19. Açılan Ok) ===== */
$("accordion").addEventListener("click", (event) => {
  const button = event.target.closest("h3 button");
  if (!button) return;
  const current = button.closest(".item");
  const willOpen = !current.classList.contains("active");
  document.querySelectorAll("#accordion .item").forEach((item) => {
    const open = item === current && willOpen;
    item.classList.toggle("active", open);
    item.querySelector("button").setAttribute("aria-expanded", String(open));
  });
});

/* ===== BAŞLAT ===== */
$("year").textContent = String(new Date().getFullYear());
applyLanguage(currentLang, false);
