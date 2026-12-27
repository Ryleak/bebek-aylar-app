/**
 * Rakip lider uygulamalardan (Huckleberry, Solid Starts, Wonder Weeks, CDC)
 * ve güncel klinik kılavuzlardan (AAP, WHO, CDC 2022–2026) derlenen yüksek değerli ek veri modülü.
 */

export interface AnneSutuSaklama {
  ortam: string;
  sicaklik: string;
  tazeSut: string;
  cozulmusSut: string;
  not: string;
}

/** AAP & CDC 4–4–6 Anne Sütü Saklama Kuralları */
export const ANNE_SUTU_SAKLAMA: AnneSutuSaklama[] = [
  {
    ortam: 'Oda Sıcaklığı',
    sicaklik: '25°C ve altı',
    tazeSut: 'En fazla 4 saat',
    cozulmusSut: '1–2 saat',
    not: 'Yaz sıcağında süre kısalır; temiz ve kapalı kapta tutun.',
  },
  {
    ortam: 'Buzdolabı',
    sicaklik: '+4°C (arka raf)',
    tazeSut: 'En fazla 4 gün',
    cozulmusSut: 'En fazla 24 saat',
    not: 'Kapağa değil en soğuk arka rafa koyun; çözülmüş süt tekrar dondurulmaz!',
  },
  {
    ortam: 'Buzluk / Derin Dondurucu',
    sicaklik: '-18°C ve altı',
    tazeSut: '6 ay ideal (derin dondurucu 12 ay)',
    cozulmusSut: 'Tekrar dondurulmaz',
    not: 'Üzerine tarih ve miktar (ml) yazın; küçük porsiyonlar (60–120 ml) israfı önler.',
  },
  {
    ortam: 'Bebeğin İçtiği Biberon',
    sicaklik: 'Besleme sonrası',
    tazeSut: '2 saat içinde tüketin',
    cozulmusSut: '2 saat içinde tüketin',
    not: 'Ağız bakterileri bulaştığı için 2 saat sonra kalan süt dökülmelidir.',
  },
];

export interface GuvenliGidaSunum {
  id: string;
  ad: string;
  baslangic: string;
  altiSekizAy: string;
  dokuzOnikiAy: string;
  alerjenMi?: boolean;
}

/** Solid Starts yaklaşımına uygun güvenli kesim & sunum rehberi */
export const GUVENLI_GIDA_SUNUM: GuvenliGidaSunum[] = [
  {
    id: 'avokado',
    ad: 'Avokado',
    baslangic: '6. ay',
    altiSekizAy: 'Çatalla ezilmiş veya kaymaması için 2 parmak kalınlığında uzun şerit (kabuğu yarı soyulmuş)',
    dokuzOnikiAy: 'Kıskaç tutuşu için yumuşak küçük küpler',
  },
  {
    id: 'yumurta',
    ad: 'Yumurta (İyi Pişmiş)',
    baslangic: '6. ay',
    altiSekizAy: 'İyi pişmiş haşlama ezmesi veya 2 parmak genişliğinde şerit omlet (rafadan/çiğ yasak!)',
    dokuzOnikiAy: 'Küçük yumuşak omlet veya haşlama lokmaları',
    alerjenMi: true,
  },
  {
    id: 'uzum',
    ad: 'Üzüm / Kiraz Domates',
    baslangic: '6. ay (sadece kesilmiş!)',
    altiSekizAy: 'Daima uzunlamasına 4’e bölünmüş ve çekirdeksiz (bütün veya yuvarlak halka ASLA!)',
    dokuzOnikiAy: '4–5 yaşa kadar uzunlamasına 4’e bölerek sunmaya devam edin',
  },
  {
    id: 'havuc',
    ad: 'Havuç / Elma',
    baslangic: '6. ay (çiğ yasak!)',
    altiSekizAy: 'Parmakla kolayca ezilebilecek kadar buharda yumuşatılmış veya ince rendelenmiş',
    dokuzOnikiAy: 'Buharda yumuşak küpler (çiğ sert havuç ve elma 3–4 yaşa kadar boğulma risklidir!)',
  },
  {
    id: 'fistik',
    ad: 'Fıstık / Kuruyemiş Ezmesi',
    baslangic: '6. ay (inceltilmiş)',
    altiSekizAy: 'Şekersiz fıstık ezmesini anne sütü, su veya yoğurtla iyice incelterek 1/4 çay kaşığı tadım (kaşık dolusu topak ASLA!)',
    dokuzOnikiAy: 'Ekmeğe çok ince sürülmüş veya yulafa karıştırılmış (bütün kuruyemiş 4–5 yaşa dek yasak)',
    alerjenMi: true,
  },
  {
    id: 'balik',
    ad: 'Balık (Somon, Hamsi, Levrek)',
    baslangic: '6. ay',
    altiSekizAy: 'Kılçığı parmakla tek tek kontrol edilmiş, buharda/fırında yumuşak pullanmış parçalar',
    dokuzOnikiAy: 'Haftada 2 kez kılçıksız küçük lokmalar veya balık köftesi',
    alerjenMi: true,
  },
];

export const TEMEL_ALERJENLER = [
  { id: 'al-yumurta', ad: 'Yumurta', ipucu: '6+ ay · İyi pişmiş sarı/beyaz' },
  { id: 'al-sut', ad: 'Süt Ürünü (Yoğurt/Peynir)', ipucu: '6+ ay · İçecek süt 12+ ay' },
  { id: 'al-bugday', ad: 'Buğday / Gluten', ipucu: '6+ ay · İrmik, tam tahıl yulaf/ekmek' },
  { id: 'al-fistik', ad: 'Yer Fıstığı (İnceltilmiş)', ipucu: '6+ ay · Yoğurt/su ile inceltilmiş' },
  { id: 'al-kuruyemis', ad: 'Ağaç Yemişi (Ceviz/Badem unu)', ipucu: '6+ ay · İnce toz/ezme halinde' },
  { id: 'al-susam', ad: 'Susam / Tahin', ipucu: '6+ ay · Yoğurda birkaç damla' },
  { id: 'al-balik', ad: 'Balık', ipucu: '6+ ay · Kılçıksız somon/levrek' },
  { id: 'al-baklagil', ad: 'Baklagil / Mercimek', ipucu: '6+ ay · İyice pişmiş, kabuksuz' },
] as const;

export interface KakaRengi {
  id: string;
  renkAdi: string;
  renkKodu: string;
  durum: 'normal' | 'izle' | 'acil';
  durumEtiket: string;
  aciklama: string;
}

/** AAP / Pediatri Bebek Kaka Renk Rehberi (0–12 Ay) */
export const KAKA_RENK_REHBERI: KakaRengi[] = [
  {
    id: 'mekonyum',
    renkAdi: 'Siyah / Koyu Katran Yeşili',
    renkKodu: '#1f2924',
    durum: 'normal',
    durumEtiket: 'İlk 2–3 Gün Normal',
    aciklama:
      'Yenidoğanın ilk dışkısıdır (mekonyum). 4–5. günden sonra açılmıyorsa veya 1. haftadan sonra tekrar simsiyah olursa doktor görmelidir.',
  },
  {
    id: 'hardal',
    renkAdi: 'Hardal Sarısı / Pütürlü',
    renkKodu: '#d49a1a',
    durum: 'normal',
    durumEtiket: 'Tamamen Normal (Anne Sütü)',
    aciklama:
      'Anne sütü alan bebeklerin klasik dışkısıdır; cıvık ve küçük beyaz-sarı tanecikli görünmesi sağlıklıdır (ishal değildir!).',
  },
  {
    id: 'kahve',
    renkAdi: 'Sarı-Kahverengi / Bej',
    renkKodu: '#8c6239',
    durum: 'normal',
    durumEtiket: 'Normal (Mama / Ek Gıda)',
    aciklama:
      'Formül mama ile beslenen veya ek gıdaya geçmiş bebeklerde fıstık ezmesi kıvamında kahverengi-sarı dışkı normaldir.',
  },
  {
    id: 'yesil',
    renkAdi: 'Yeşil / Haki Tonları',
    renkKodu: '#4d7c4f',
    durum: 'izle',
    durumEtiket: 'Genellikle Normal',
    aciklama:
      'Geçiş kakası, demir damlası, yeşil sebzeler veya ön süt fazlalığında görülür. Bebek neşeliyse endişelenmeyin; sürekli köpüklü/mukusluysa doktora danışın.',
  },
  {
    id: 'beyaz',
    renkAdi: 'Beyaz / Kil / Açık Gri',
    renkKodu: '#e2e5e8',
    durum: 'acil',
    durumEtiket: 'HEMEN DOKTORA',
    aciklama:
      'Safra bağırsağa ulaşmıyor olabilir (biliyer atrezi / karaciğer değerlendirmesi). Fotoğrafını çekip vakit kaybetmeden çocuk doktoruna başvurun!',
  },
  {
    id: 'kirmizi',
    renkAdi: 'Parlak Kırmızı Kan / Çilek Jölesi',
    renkKodu: '#c82829',
    durum: 'acil',
    durumEtiket: 'DOKTOR DEĞERLENDİRMESİ',
    aciklama:
      'Pancar/kırmızı meyve yenmediyse kan işareti olabilir (makat çatlağı, süt proteini alerjisi veya enfeksiyon). Mutlaka doktora bildirin.',
  },
];

/** Wonder Weeks tarzı 0–14 Ay Zihinsel & Büyüme Atak Takvimi */
export const BUYUME_ATAK_TAKVIMI = [
  { hafta: '5. Hafta', ay: '~1. Ay', baslik: 'Duyuların Uyanışı', ipucu: 'Daha uzun odaklanır, akşam ağlamaları artabilir.' },
  { hafta: '8. Hafta', ay: '~2. Ay', baslik: 'Desenler & Eller', ipucu: 'Gülümseme artar, ellerini keşfeder.' },
  { hafta: '12. Hafta', ay: '~3. Ay', baslik: 'Yumuşak Geçişler', ipucu: 'Kahkaha, baş kontrolü; emerken etrafa bakınma!' },
  { hafta: '19. Hafta', ay: '~4,5. Ay', baslik: 'Olaylar & Uyku Değişimi', ipucu: '4. ay uyku gerilemesi, uzanma ve dönme provaları.' },
  { hafta: '26. Hafta', ay: '~6. Ay', baslik: 'Mesafe & İlişkiler', ipucu: 'Odadan çıkınca ağlama (ayrılık farkındalığı) başlar.' },
  { hafta: '37. Hafta', ay: '~8,5. Ay', baslik: 'Kategoriler', ipucu: 'Emekleme, yabancı çekingenliği, nesne sürekliliği.' },
  { hafta: '46. Hafta', ay: '~10,5. Ay', baslik: 'Sıralama & İşaret Etme', ipucu: 'Tutunup sıralama, yatakta ayağa kalkıp uyku direnci.' },
  { hafta: '55. Hafta', ay: '~12,5. Ay', baslik: 'Programlar & İlk Adım', ipucu: 'Kendi iradesi güçlenir, ilk adımlar ve kelimeler.' },
] as const;

/** Gece 03:00 En Çok Sorulan Gerçek Ebeveyn Soruları (Forum & Klinik Teyitli) */
export const GECE_SSS = [
  {
    soru: 'Yenidoğan bebeğim uyurken hırlıyor, ıkınıyor ve sıçrıyor — normal mi?',
    cevap:
      'Evet, çok yaygındır! Yenidoğanlar aktif (REM) uykuda sık hırlama, ıkınma ve Moro refleksiyle sıçrama yapar. Nefes alırken kaburga araları çekilmiyor, dudakları morarmıyor ve ateşi yoksa bu olgunlaşmamış sinir/sindirim sisteminin doğal halidir.',
  },
  {
    soru: '3. ayda bebeğim memeyi reddediyor veya 3 dk emip bırakıyor, sütüm mü bitti?',
    cevap:
      'Hayır! 3. ay “emzirme krizi / grevi” çok meşhurdur: Bebeğin emme gücü arttığı için memeyi çok hızlı boşaltır, çevreye ilgisi patlar ve anne göğüsleri arz-talep dengesine oturduğu için artık eskisi gibi şiş/sert hissetmez. Islak bez (5–6+/gün) ve kilo iyiyse sütünüz yeterlidir; loş sessiz odada veya uykuluyken emzirmek sorunu hızla çözer.',
  },
  {
    soru: 'Bebeğimin burnu tıkalı, geceleri rahat nefes alamıyor — ne yapmalıyım?',
    cevap:
      '0–12 ayda serum fizyolojik (izotonik tuzlu su damlası/spreyi) ile burnu yumuşatıp gerekirse nazikçe aspire etmek en güvenli yöntemdir. Odayı 20–22°C ve %45–55 nemde tutun; doktor önermeden bebeklere burun açıcı ilaç/damla veya mentollü krem KULLANMAYIN.',
  },
  {
    soru: '5–10 yaş arası çocuğum geceleri “bacaklarım ağrıyor” diye uyanıyor — büyüme ağrısı mı?',
    cevap:
      'Genellikle 3–10 yaş arası aktif çocuklarda akşam/gece iki bacakta (baldır/uylukta) görülen, sabah tamamen geçen ve şişlik/kızarıklık/topallama YAPMAYAN ağrılar büyüme ağrısıdır. Hafif masaj ve ılık kompres rahatlatır. Tek eklemde şişlik, kızarıklık, ateş veya sabah topallama varsa mutlaka doktora görünün.',
  },
  {
    soru: 'Çok yorgun ve bunalmış hissediyorum, bazen ağlamak istiyorum — bu normal mi?',
    cevap:
      'Kesinlikle yalnız değilsiniz! İlk haftalardaki “annelik hüznü” (baby blues) %80 ebeveynde görülür. Ancak yoğun çaresizlik, sürekli kaygı, uyuyamama veya bebeğe bağlanmakta zorluk 2 haftadan uzun sürüyorsa lohusa depresyonu/anksiyetesi tedavi edilebilir bir sağlık durumudur — lütfen eşinizle ve bir hekimle paylaşın.',
  },
] as const;

export const BILIMSEL_KAYNAKLAR = [
  'WHO Child Growth Standards (0–5 Yaş) & WHO Growth Reference (5–19 Yaş)',
  'CDC & AAP “Learn the Signs. Act Early.” Güncel Gelişim Basamakları (2022–2026)',
  'T.C. Sağlık Bakanlığı Güncel Çocukluk Dönemi Bağışıklama (Aşı) Takvimi & ESPGHAN',
  'NHS Start for Life, NICE, Raising Children Network & The Lullaby Trust (TOG & Güvenli Uyku)',
  'ERC (Avrupa Resüsitasyon Konseyi) & Kızılhaç Bebek/Çocuk Boğulma İlk Yardım Kılavuzu',
  'Harvard Center on the Developing Child (Serve & Return), Dr. Ronald Barr (PURPLE Crying), Dr. Dan Siegel (Bütün Beyinli Çocuk), Ellyn Satter Enstitüsü & Dr. Harvey Karp (5S)',
] as const;

/** Oda sıcaklığına göre TOG uyku tulumu & giydirme rehberi (AAP & NHS) */
export const TOG_GIYDIRME_REHBERI = [
  {
    sicaklik: '16–19°C',
    durum: 'Serin Oda',
    tog: '2.5 TOG',
    giyim: 'Uzun kollu zıbın + uzun kollu pamuklu tulum + 2.5 TOG uyku tulumu.',
  },
  {
    sicaklik: '20–22°C',
    durum: 'İdeal Oda',
    tog: '1.0 TOG',
    giyim: 'Uzun kollu pamuklu zıbın (veya ince pijama) + 1.0 TOG uyku tulumu.',
  },
  {
    sicaklik: '23–24°C',
    durum: 'Ilık Oda',
    tog: '0.5 TOG',
    giyim: 'Kısa kollu ince zıbın + 0.5 TOG hafif pamuklu uyku tulumu.',
  },
  {
    sicaklik: '25°C ve üzeri',
    durum: 'Sıcak Oda',
    tog: '0.2 TOG / Tek Kat',
    giyim: 'Sadece kısa kollu ince pamuklu zıbın veya bez + çok ince müslin tulum.',
  },
] as const;

/** Yenidoğan mide kapasitesi & günlük süt hacmi (AAP / HealthyChildren) */
export const YENIDOGAN_MIDE_BOYUTU = [
  {
    donem: '1–2. Gün',
    benzetme: 'Kiraz',
    capPx: 18,
    miktar: '5–7 ml / öğün',
    not: 'İlk günlerde birkaç damla kolostrum (ağız sütü) bebeğin midesini tamamen doldurur!',
  },
  {
    donem: '3–4. Gün',
    benzetme: 'Ceviz',
    capPx: 26,
    miktar: '22–30 ml / öğün',
    not: 'Anne sütü artmaya başlar; günde 8–12 kez sık emzirme idealdir.',
  },
  {
    donem: '1. Hafta',
    benzetme: 'Kayısı',
    capPx: 34,
    miktar: '45–60 ml / öğün',
    not: 'Günde 6+ ıslak bez ve düzenli sarı dışkı doyduğunun en net işaretidir.',
  },
  {
    donem: '1. Ay',
    benzetme: 'Büyük Yumurta',
    capPx: 44,
    miktar: '90–120 ml / öğün',
    not: '2–4. aylarda öğün başına ortalama 120–150 ml’ye çıkar (emzirmede süre/bez takibi esastır).',
  },
] as const;

/** İlk hafta ıslak & kirli bez merdiveni (AAP) */
export const BEZ_MERDIVENI = [
  { gun: '1. Gün', islak: 'En az 1 ıslak bez', kaka: '1+ siyah-yeşil (mekonyum)' },
  { gun: '2. Gün', islak: 'En az 2 ıslak bez', kaka: '1–2 koyu geçiş kakası' },
  { gun: '3–4. Gün', islak: '3–5 ıslak bez', kaka: 'Yeşilimsi-kahverengi geçiş' },
  { gun: '5. Gün ve sonrası', islak: '6+ ağır ıslak bez / gün', kaka: '3–4+ hardal sarısı (anne sütü)' },
] as const;

/** Yaşa göre ateş eşikleri & güvenli yaklaşım (AAP) */
export const ATES_REHBERI = [
  {
    yas: '0–3 Ay',
    esik: '38,0°C ve üzeri',
    seviye: 'acil' as const,
    neYapmali: 'Belirti olmasa bile HEMEN çocuk acil / doktor değerlendirmesi gerekir. İlaç vermeden başvurun.',
  },
  {
    yas: '3–6 Ay',
    esik: '38,3°C ve üzeri',
    seviye: 'uyari' as const,
    neYapmali: 'Doktorunuzu arayın; bebeğin beslenmesi, uyanıklığı ve nefes hızı yakından izlenir.',
  },
  {
    yas: '6 Ay – 10 Yaş',
    esik: '39,4°C+ veya 3 günden uzun',
    seviye: 'normal' as const,
    neYapmali: 'Ateş sayısından çok çocuğun genel hali önemlidir. İnce giydirin, bol sıvı verin; ateş düşürücü dozu (parasetamol 2+ ay, ibuprofen 6+ ay) kiloya göre ve doktor önerisiyle verilir. Aspirin ASLA kullanılmaz!',
  },
] as const;
