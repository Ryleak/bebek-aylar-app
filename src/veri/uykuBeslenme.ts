import type { BeslenmeEvresi, UykuEvresi } from './tipler';

export const UYKU_EVRELERI: UykuEvresi[] = [
  {
    id: '0-2-ay',
    yasEtiket: '0–2 Ay (Yenidoğan)',
    minAy: 0,
    maxAy: 2,
    toplamSaatMin: 14,
    toplamSaatMax: 17,
    geceSaat: '8–9 saat (sık beslenme uyanmalarıyla)',
    gunduzSaat: '6–8 saat',
    gunduzUykuSayisi: '4–5+ kısa uyku',
    uyaniklikDakikaMin: 45,
    uyaniklikDakikaMax: 75,
    gunduzUykulariDakika: [60, 90, 75, 60, 45],
    uyaniklikPenceresiDk: [60, 60, 65, 65, 70, 75],
    ipuclari: [
      'Gece-gündüz biyolojik saati (sirkadiyen ritim) henüz oluşmamıştır; gündüz aydınlık, gece loş ve sessiz ortam ritmi hızlandırır.',
      '45–75 dakikayı aşan uyanıklık yenidoğanda aşırı yorgunluk ve ağlama krizine yol açar.',
      'Her zaman sırt üstü, sert ve düz yatakta, yastıksız/battaniyesiz yatırılmalıdır.',
    ],
  },
  {
    id: '3-ay',
    yasEtiket: '3. Ay',
    minAy: 3,
    maxAy: 3,
    toplamSaatMin: 14,
    toplamSaatMax: 16,
    geceSaat: '9–10 saat (1–3 beslenme)',
    gunduzSaat: '4,5–5,5 saat',
    gunduzUykuSayisi: '4 gündüz uykusu',
    uyaniklikDakikaMin: 75,
    uyaniklikDakikaMax: 105,
    gunduzUykulariDakika: [60, 90, 60, 45],
    uyaniklikPenceresiDk: [75, 90, 90, 95, 105],
    ipuclari: [
      '3. ayda melatonin hormonu salgılanmaya başlar; akşam 19:30–21:00 arası uyku rutini oluşturmak için harika zamandır.',
      'Dönme belirtileri başladıysa kundaklama bırakılıp uyku tulumuna geçilmelidir.',
      'İlk uzun gece uykusu 4–6 saate uzamaya başlayabilir.',
    ],
  },
  {
    id: '4-5-ay',
    yasEtiket: '4–5 Ay',
    minAy: 4,
    maxAy: 5,
    toplamSaatMin: 12,
    toplamSaatMax: 16,
    geceSaat: '10–11 saat (1–2 beslenme)',
    gunduzSaat: '3,5–4,5 saat',
    gunduzUykuSayisi: '3–4 gündüz uykusu',
    uyaniklikDakikaMin: 105,
    uyaniklikDakikaMax: 150,
    gunduzUykulariDakika: [75, 90, 45],
    uyaniklikPenceresiDk: [105, 120, 130, 145],
    ipuclari: [
      '4. Ay Uyku Gerilemesi: Bebek uyku döngüleri yetişkin tipine (hafif-derin döngüler) geçer; sık uyanmalar geçicidir.',
      'Gündüz uykuları bazen 30–45 dakikada bitebilir (kısa şekerleme dönemi); karanlık oda ve beyaz gürültü döngü bağlamaya yardımcı olur.',
    ],
  },
  {
    id: '6-8-ay',
    yasEtiket: '6–8 Ay',
    minAy: 6,
    maxAy: 8,
    toplamSaatMin: 12,
    toplamSaatMax: 15,
    geceSaat: '10,5–11,5 saat',
    gunduzSaat: '3–3,5 saat',
    gunduzUykuSayisi: '2–3 gündüz uykusu (7–8. ayda 2’ye geçiş)',
    uyaniklikDakikaMin: 135,
    uyaniklikDakikaMax: 195,
    gunduzUykulariDakika: [75, 90, 30],
    uyaniklikPenceresiDk: [135, 150, 165, 180],
    ipuclari: [
      '7–8. ayda 3. kısa ikindi uykusu reddedilmeye başlar ve düzenli 2 uyku rutinine geçilir.',
      'Emekleme ve ayrılık kaygısı nedeniyle 8. ay civarında geçici gece uyanmaları görülebilir.',
    ],
  },
  {
    id: '9-12-ay',
    yasEtiket: '9–12 Ay (10. Ay Dahil)',
    minAy: 9,
    maxAy: 12,
    toplamSaatMin: 12,
    toplamSaatMax: 14,
    geceSaat: '10,5–11,5 saat',
    gunduzSaat: '2,5–3 saat',
    gunduzUykuSayisi: '2 düzenli gündüz uykusu',
    uyaniklikDakikaMin: 180,
    uyaniklikDakikaMax: 240,
    gunduzUykulariDakika: [75, 90],
    uyaniklikPenceresiDk: [180, 210, 240],
    ipuclari: [
      'Altın 3–3,5–4 kuralı (sabah 3 saat, öğle 3,5 saat, akşam 4 saat uyanıklık) 9–11. aylarda çok dengeli çalışır.',
      '10. ayda ayakta durma/sıralama heyecanıyla yatakta ayağa kalkıp uyumaya direnme normaldir; gündüz bolca oturma-kalkma pratiği yaptırın.',
      'İkinci uykunun 16:00–16:30’dan geçe sarkmaması akşam yatışını rahatlatır.',
    ],
  },
  {
    id: '13-18-ay',
    yasEtiket: '13–18 Ay',
    minAy: 13,
    maxAy: 18,
    toplamSaatMin: 11,
    toplamSaatMax: 14,
    geceSaat: '11 saat',
    gunduzSaat: '2–2,5 saat',
    gunduzUykuSayisi: '2 uykudan 1 uykuya geçiş (genellikle 14–16. ay)',
    uyaniklikDakikaMin: 240,
    uyaniklikDakikaMax: 330,
    gunduzUykulariDakika: [120],
    uyaniklikPenceresiDk: [300, 330],
    ipuclari: [
      'Sabah uykusunu 1–2 hafta boyunca sürekli reddediyorsa tek öğle uykusuna (12:00–14:00) geçiş zamanı gelmiştir.',
      'Tek uykuya geçişin ilk 2 haftasında akşam yatış saatini 30–45 dakika erkene çekmek aşırı yorgunluğu önler.',
    ],
  },
  {
    id: '19-35-ay',
    yasEtiket: '1,5–3 Yaş',
    minAy: 19,
    maxAy: 35,
    toplamSaatMin: 11,
    toplamSaatMax: 14,
    geceSaat: '10,5–11,5 saat',
    gunduzSaat: '1,5–2 saat',
    gunduzUykuSayisi: '1 öğle uykusu',
    uyaniklikDakikaMin: 300,
    uyaniklikDakikaMax: 390,
    gunduzUykulariDakika: [90],
    uyaniklikPenceresiDk: [330, 360],
    ipuclari: [
      '2 yaş civarında bağımsızlık isteğiyle “uyumak istemiyorum” direnci artabilir; 2 seçenekli rutin (hangi pijama / hangi kitap?) işbirliğini artırır.',
      'Karanlık korkusu başlarsa sıcak sarı/kırmızı tonlu çok loş gece lambası kullanılabilir (mavi ışıktan kaçının).',
    ],
  },
  {
    id: '3-5-yas',
    yasEtiket: '3–5 Yaş (Okul Öncesi)',
    minAy: 36,
    maxAy: 60,
    toplamSaatMin: 10,
    toplamSaatMax: 13,
    geceSaat: '10–11,5 saat',
    gunduzSaat: '0–1 saat (3,5–4 yaşta bırakılır)',
    gunduzUykuSayisi: '0–1 uyku veya “sessiz dinlenme saati”',
    uyaniklikDakikaMin: 660,
    uyaniklikDakikaMax: 780,
    gunduzUykulariDakika: [45],
    uyaniklikPenceresiDk: [360, 420],
    ipuclari: [
      'Gündüz uykusu akşam yatışını 21:30 sonrasına itiyorsa öğle uykusunu kısaltma veya “kitapla sessiz dinlenme”ye geçme zamanıdır.',
      'Diş fırçala → Pijama → 10 dk Kitap → Uyku sabit sırası uykuya geçiş süresini yarıya indirir.',
    ],
  },
  {
    id: '6-10-yas',
    yasEtiket: '6–10 Yaş (İlkokul Çağı)',
    minAy: 61,
    maxAy: 120,
    toplamSaatMin: 9,
    toplamSaatMax: 12,
    geceSaat: '9,5–11 saat kesintisiz',
    gunduzSaat: 'Gündüz uykusu yok',
    gunduzUykuSayisi: '0 (gece uykusu esastır)',
    uyaniklikDakikaMin: 780,
    uyaniklikDakikaMax: 900,
    gunduzUykulariDakika: [],
    uyaniklikPenceresiDk: [810],
    ipuclari: [
      'Okul başarısı, dikkat süresi ve duygu regülasyonu doğrudan gece uykusuna bağlıdır; 6–8 yaşta 20:30, 9–10 yaşta 21:00–21:30 idealdir.',
      'Yatmadan en az 60 dakika önce tablet, telefon ve TV kapatılmalı; çocuk odasında ekran bulunmamalıdır.',
      'Hafta sonu uyanma saati hafta içinden 1 saatten fazla sapmamalıdır.',
    ],
  },
];

export interface RutinAdimi {
  saat: string;
  baslik: string;
  detay: string;
  tur: 'uyanma' | 'uyku' | 'gece';
}

export function dakikayiSaateCevir(toplamDakika: number): string {
  const norm = ((toplamDakika % 1440) + 1440) % 1440;
  const saat = Math.floor(norm / 60);
  const dk = norm % 60;
  return `${String(saat).padStart(2, '0')}:${String(dk).padStart(2, '0')}`;
}

export function gunlukUykuCizelgesiOlustur(
  evreId: string,
  uyanisSaatMetni: string,
): RutinAdimi[] {
  const evre = UYKU_EVRELERI.find((e) => e.id === evreId) ?? UYKU_EVRELERI[1]!;
  const parcalar = uyanisSaatMetni.split(':');
  const basSaat = Number(parcalar[0]);
  const basDk = Number(parcalar[1]);
  const baslangic =
    Number.isFinite(basSaat) && Number.isFinite(basDk) ? basSaat * 60 + basDk : 7 * 60;

  const adimlar: RutinAdimi[] = [
    {
      saat: dakikayiSaateCevir(baslangic),
      baslik: 'Sabah Uyanışı',
      detay: 'Gün ışığı alma, beslenme / kahvaltı ve aktif oyun zamanı',
      tur: 'uyanma',
    },
  ];

  let suAn = baslangic;
  const uykuSayisi = evre.gunduzUykulariDakika.length;

  for (let i = 0; i < uykuSayisi; i++) {
    const uyaniklik = evre.uyaniklikPenceresiDk[i] ?? 120;
    const uykuSuresi = evre.gunduzUykulariDakika[i] ?? 60;
    const uykuBas = suAn + uyaniklik;
    const uykuBit = uykuBas + uykuSuresi;
    adimlar.push({
      saat: `${dakikayiSaateCevir(uykuBas)} – ${dakikayiSaateCevir(uykuBit)}`,
      baslik: uykuSayisi === 1 ? 'Öğle Uykusu' : `${i + 1}. Gündüz Uykusu`,
      detay: `~${uykuSuresi} dk (${Math.floor(uyaniklik / 60)} sa ${uyaniklik % 60 ? `${uyaniklik % 60} dk ` : ''}uyanıklık sonrası)`,
      tur: 'uyku',
    });
    suAn = uykuBit;
  }

  const sonUyaniklik =
    evre.uyaniklikPenceresiDk[uykuSayisi] ??
    evre.uyaniklikPenceresiDk[evre.uyaniklikPenceresiDk.length - 1] ??
    180;
  const geceYatis = suAn + sonUyaniklik;
  adimlar.push({
    saat: dakikayiSaateCevir(geceYatis),
    baslik: 'Gece Uykusuna Geçiş',
    detay: `Yatıştan 30 dk önce sakin rutin (banyo/kitap/beslenme). Hedef: ${evre.geceSaat}.`,
    tur: 'gece',
  });

  return adimlar;
}

export const GUVENLI_UYKU_KURALLARI = [
  'Her zaman SIRT ÜSTÜ yatırın (gündüz uykuları dahil, ilk 1 yıl boyunca).',
  'Yatak sert, düz ve çarşafı gergin olsun; beşik içinde yastık, yorgan, kenar koruyucu, peluş oyuncak bulunmasın.',
  'İlk 6 ay (tercihen 1 yaşa kadar) aynı odada ama AYRI yatakta (anne yanı beşik) uyutun.',
  'Oda sıcaklığı 20–22°C olsun; battaniye yerine mevsime uygun uyku tulumu kullanın.',
  'Bebeğin uyuduğu evde ve yanında kesinlikle sigara dumanı olmamalıdır.',
] as const;

export const BESLENME_EVRELERI: BeslenmeEvresi[] = [
  {
    id: '0-6-ay',
    yasEtiket: '0–6 Ay',
    baslik: 'Sadece Anne Sütü (veya Doktor Önerisiyle Formül Mama)',
    ogunSikligi: '0–2 ay: günde 8–12 kez (2–3 saatte bir) · 3–6 ay: günde 6–8 kez (3–4 saatte bir)',
    sutMiktari: 'İsteğe bağlı emzirme · Formülde günde yaklaşık 150 ml/kg (doktor takibiyle)',
    kivam: 'Tamamen sıvı (ek gıda yok)',
    suOnerisi: 'İlk 6 ay anne sütünün %88’i sudur; doktor önermedikçe ek su verilmez.',
    ornekBesinler: [
      'Anne sütü (ilk 6 ay tüm besin ve sıvı ihtiyacını tek başına karşılar)',
      'Gerekliyse 1 numara bebek formül maması',
      'Sağlık Bakanlığı önerisiyle günde 400 IU D vitamini (doğumdan itibaren) ve 4. aydan itibaren demir desteği (doktor reçetesiyle)',
    ],
    ipuclari: [
      'Doyduğunu anlamanın en güvenilir yolu: günde en az 5–6 ağır ıslak bez + aylık düzenli kilo alımı.',
      'Emzirirken bebeğin sadece meme ucunu değil kahverengi halkanın (areola) büyük kısmını kavraması ağrıyı ve gazı önler.',
      'Göğüslerin yumuşak olması sütün azaldığı anlamına gelmez; 6–8. haftadan sonra arz-talep dengelenir.',
    ],
    yasakVeDikkat: [
      'İlk 6 ayda su, şekerli su, rezene/bitki çayı, inek sütü, yoğurt veya bal KESİNLİKLE verilmez.',
    ],
  },
  {
    id: '6-ay',
    yasEtiket: '6. Ay (Tadım & Ek Gıdaya Geçiş)',
    baslik: 'İlk Tadımlar: Püre & BLW Başlangıcı',
    ogunSikligi: 'Günde 1 öğün tadım (1–3 tatlı kaşığı → yarım çay bardağı) + ana besin anne sütü/mama',
    sutMiktari: 'Günlük enerjinin %75–85’i hâlâ anne sütü veya formül mamadan gelir.',
    kivam: 'Pürüzsüz ezilmiş / çatalla ezilmiş yumuşak kıvam (blender yerine çatal tercih edin)',
    suOnerisi: 'Ek gıdaya geçişle birlikte öğünlerde yudum yudum kaynatılıp soğutulmuş içme suyu (günde 60–120 ml).',
    ornekBesinler: [
      'Haşlanmış kabak, havuç, tatlı patates, brokoli, balkabağı',
      'Avokado, muz, buharda yumuşatılmış armut veya elma',
      'Ev yapımı yoğurt, lor peyniri (tuzsuz)',
      'Demir zengini: iyi pişmiş yumurta sarısı (1/4 ile başlayıp artırarak), kırmızı mercimek, iyice pişmiş kıyma',
    ],
    ipuclari: [
      'Hazır olma 3 işareti: Destekle dik oturabilme, dil itme refleksinin azalması, yemeklere uzanıp ağız açma.',
      'Yeni gıdaları sabah/öğle saatlerinde ve 3 gün kuralıyla (özellikle alerjenlerde: yumurta, süt ürünü, fıstık ezmesi inceltilmiş) deneyin.',
      'Önce anne sütü/mama, 45–60 dk sonra ek gıda vermek süt üretimini korur.',
    ],
    yasakVeDikkat: [
      '1 yaş altı BAL kesinlikle yasaktır (bebek botulizmi riski).',
      'Tuz, şeker, inek sütü (içecek olarak), sakatat, midye, çay/bitki çayı ve boğulma riskli sert taneler verilmez.',
    ],
  },
  {
    id: '7-9-ay',
    yasEtiket: '7–9 Ay',
    baslik: 'Kıvam Artışı & Parmak Gıdalara Geçiş',
    ogunSikligi: 'Günde 2 ana öğün (kahvaltı + öğle/akşam) + düzenli anne sütü/mama',
    sutMiktari: 'Günde 5–6 emzirme veya 600–750 ml formül mama',
    kivam: 'Çatalla ezilmiş pütürlü gıdalar ve 8–9. ayda başparmak-işaret parmağı (kıskaç) ile tutulabilen yumuşak parmak gıdalar',
    suOnerisi: 'Günde yaklaşık 120–180 ml su (açık bardak veya pipetli alıştırma bardağıyla).',
    ornekBesinler: [
      'Kıymalı sebze yemekleri, tarhana, yayla veya mercimek çorbası (salçasız/tuzsuz)',
      'Haşlanmış yumurta, tuzsuz peynir, yulaf lapası, zeytinyağlı ezme sebzeler',
      'Parmak gıda: buharda yumuşacık brokoli çiçeği, olgun avokado dilimi, yumuşak köfte şeritleri',
    ],
    ipuclari: [
      '8–9. ayda pütürlü kıvama geçmek çok önemlidir; 10. aydan sonraya bırakmak çiğneme reddini artırabilir.',
      'Öğürme (gagging) refleksi boğulma DEĞİLDİR; bebeğin güvenli çiğnemeyi öğrenme mekanizmasıdır. Sakin kalın ve parmakla ağzından çıkarmaya çalışmayın.',
    ],
    yasakVeDikkat: [
      'Üzüm, kiraz domates, yaban mersini gibi yuvarlak gıdalar asla bütün verilmez (uzunlamasına 4’e bölünmelidir).',
      'Yemek yerken bebek mutlaka mama sandalyesinde dik oturmalıdır; yürürken veya yatarken yemek verilmez.',
    ],
  },
  {
    id: '10-12-ay',
    yasEtiket: '10–12 Ay (10. Ay Kritik Geçiş)',
    baslik: '3 Ana Öğün & Kendi Kendine Yeme Pratiği',
    ogunSikligi: 'Günde 3 ana öğün + 1 ara öğün + günde 3–4 kez anne sütü/mama',
    sutMiktari: 'Günde ~500 ml süt/mama; katı gıdalar artık günlük beslenmenin yarısına yaklaşır.',
    kivam: 'Küçük yumuşak küpler, iyice pişmiş ev yemekleri (tuzsuz ayrılmış), kaşık tutma denemeleri',
    suOnerisi: 'Günde 180–240 ml su; biberondan açık/pipetli bardağa geçiş desteklenir.',
    ornekBesinler: [
      'Aile yemeğinin tuzsuz/baharatsız ayrılmış hali (sebze güveç, sulu köfte, balık haftada 2 kez kılçıksız)',
      'Kefir, yoğurt, tam tahıllı ekmek içi/kraker, meyve dilimleri',
      'İnce sürülmüş şekersiz fıstık/badem ezmesi (topak halinde değil!)',
    ],
    ipuclari: [
      '10. ayda kıskaç tutuşu mükemmelleşir; önüne birkaç küçük parça koyup kendi yemesine izin verin, kirlenmesine fırsat tanıyın.',
      'Bir besini sevmesi için 10–15 kez farklı günlerde baskısız sunulması gerekebilir.',
    ],
    yasakVeDikkat: [
      '12. ay dolana kadar bal ve içecek olarak inek sütü bekletilir. Kuruyemişler bütün halde 4–5 yaşa kadar boğulma riski taşır (ezme/un halinde verilebilir).',
    ],
  },
  {
    id: '1-3-yas',
    yasEtiket: '1–3 Yaş',
    baslik: 'Aile Sofrası & Seçici Yeme Yönetimi',
    ogunSikligi: '3 ana öğün + 2 sağlıklı ara öğün (her 2,5–3 saatte bir)',
    sutMiktari: 'Anne sütüne 2 yaş ve ötesine kadar devam edilebilir; inek sütü/süt ürünleri toplamda günde 350–450 ml’yi aşmamalı (fazlası demir eksikliği yapar!).',
    kivam: 'Aile sofrasındaki yemekler (boğulma riskli gıdalar hâlâ uygun kesilerek)',
    suOnerisi: 'Günde yaklaşık 800–1000 ml su (süt veya meyve suyu suyun yerini tutmaz).',
    ornekBesinler: [
      'Dengeli tabak: 1/4 protein (yumurta/et/baklagil/balık) + 1/4 tam tahıl + 1/2 sebze & meyve',
      'Ara öğün: meyve + yoğurt, peynirli tost, humus + yumuşak sebze çubukları',
    ],
    ipuclari: [
      '15–24 ay arasında büyüme hızı yavaşladığı için iştah azalması ÇOK normaldir.',
      'Altın kural (İş Bölümü): Ne, ne zaman ve nerede yeneceğine ebeveyn karar verir; ne kadar yiyeceğine çocuk karar verir. Ekran karşısında ve peşinden koşarak yedirmeyin.',
    ],
    yasakVeDikkat: [
      '2 yaş altı ilave şeker, paketli atıştırmalık ve meyve suları önerilmez.',
      '4–5 yaşa kadar patlamış mısır, bütün kuruyemiş, sert şeker, bütün üzüm ve yuvarlak sosis dilimleri boğulma risklidir.',
    ],
  },
  {
    id: '4-10-yas',
    yasEtiket: '4–10 Yaş (Okul Öncesi & İlkokul)',
    baslik: 'Okul Enerjisi, Dengeli Tabak & Sağlıklı Alışkanlıklar',
    ogunSikligi: '3 düzenli ana öğün (özellikle proteinli kahvaltı!) + 1–2 ara öğün',
    sutMiktari: 'Günde 2–3 porsiyon süt/yoğurt/kefir/peynir (kemik ve diş gelişimi için kalsiyum)',
    kivam: 'Tam aile beslenmesi; mutfak hazırlığına çocuk da katılır',
    suOnerisi: '4–6 yaş: ~1–1,2 litre · 7–10 yaş: ~1,3–1,6 litre su (okul matarası şart!)',
    ornekBesinler: [
      'Okul kahvaltısı: yumurta + peynir + tam buğday ekmek + domates/salatalık/ceviz',
      'Beslenme çantası: ev yapımı sandviç, mevsim meyvesi, çiğ kuruyemiş (5+ yaş), ayran veya kefir',
      'Haftada 2 gün omega-3 zengini balık (somon, hamsi, sardalya, uskumru)',
    ],
    ipuclari: [
      'Yemeği ödül veya ceza aracı yapmayın (“tabağını bitirirsen tatlı var” yaklaşımı sebzeye ilgiyi azaltır).',
      'Ailece ekransız akşam yemeği yemek çocuklarda hem beslenme kalitesini hem akademik/duygusal sağlığı güçlendirir.',
    ],
    yasakVeDikkat: [
      'Kafeinli/enerji içecekleri, gazlı şekerli içecekler ve aşırı işlenmiş abur cubur günlük rutin haline gelmemelidir.',
    ],
  },
];
