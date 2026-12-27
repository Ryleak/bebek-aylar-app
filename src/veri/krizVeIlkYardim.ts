/**
 * Dünya çapında kanıta dayalı pediatri ve çocuk gelişimi kaynaklarından derlenen ileri rehber verileri:
 * - Dr. Ronald Barr / Period of PURPLE Crying (Normal Bebek Ağlama Eğrisi)
 * - NHS Start for Life & AAP (Erken / Orta / Geç Açlık İşaretleri)
 * - Dr. Dan Siegel & Tina Payne Bryson ("Önce Bağ Kur, Sonra Yönlendir" & Yaş Krizleri)
 * - ERC / Amerikan Kızılhaçı / AHA (0–1 Yaş ve 1+ Yaş Boğulma İlk Yardımı)
 * - Harvard Center on the Developing Child ("Servis ve Karşılık" — 5 Adım)
 * - Ellyn Satter Enstitüsü ("Beslenmede İş Bölümü")
 */

export interface AglamaDonemEgri {
  donem: string;
  gunlukSure: string;
  saatOrta: number; // Grafik için 0..4.5 arası
  neAnlamaGelir: string;
}

export const AGLAMA_EGRISI: AglamaDonemEgri[] = [
  {
    donem: '0–2 Hafta',
    gunlukSure: '1–1,5 saat / gün',
    saatOrta: 1.2,
    neAnlamaGelir: 'Temel ihtiyaçlar: açlık, sıcaklık, bez ve anne teni / güven arayışı.',
  },
  {
    donem: '3–5 Hafta',
    gunlukSure: '2–2,5 saat / gün',
    saatOrta: 2.3,
    neAnlamaGelir: 'Ağlama haftadan haftaya artar; özellikle akşam 18:00–23:00 arası yoğunlaşır.',
  },
  {
    donem: '6–8 Hafta (Zirve)',
    gunlukSure: '2,5–4 saat / gün',
    saatOrta: 3.5,
    neAnlamaGelir:
      'PURPLE Crying zirvesi! Sağlıklı bebeklerde sinir sistemi olgunlaşması nedeniyle sebepsiz ve yatışmayan akşam nöbetleri zirve yapar.',
  },
  {
    donem: '3. Ay',
    gunlukSure: '1–1,5 saat / gün',
    saatOrta: 1.3,
    neAnlamaGelir: 'Belirgin düşüş başlar; gaz/kolik hafifler, uyku ve uyaran fazlalığı öne çıkar.',
  },
  {
    donem: '4–6 Ay',
    gunlukSure: '30–60 dk / gün',
    saatOrta: 0.7,
    neAnlamaGelir: 'Ağlama çok daha tahmin edilebilirdir: yorgunluk, sıkılma, diş kaşınması ve 4. ay uyku geçişi.',
  },
  {
    donem: '7–12 Ay',
    gunlukSure: 'Kısa ve amaçlı',
    saatOrta: 0.6,
    neAnlamaGelir: 'Ayrılık kaygısı, yabancı çekingenliği, diş çıkarma ve istediği nesneye ulaşamama itirazı.',
  },
  {
    donem: '1–3 Yaş',
    gunlukSure: 'Duygu taşmaları',
    saatOrta: 0.8,
    neAnlamaGelir: 'Kelime hazinesi duygu yoğunluğuna yetişemediği için öfke krizi ve sınır testi ağlamaları.',
  },
  {
    donem: '4–10 Yaş',
    gunlukSure: 'Durumsal',
    saatOrta: 0.4,
    neAnlamaGelir: 'Aşırı yorgunluk, okul/arkadaş stresi, adaletsizlik hissi ve duygusal olarak anlaşılma ihtiyacı.',
  },
];

export const ACLIK_ISARETLERI = [
  {
    asama: 'Erken İşaretler',
    etiket: 'En İdeal Besleme Anı',
    ton: 'basari' as const,
    belirtiler: [
      'Dudaklarını yalama veya şapırdatma',
      'Ağzını açıp kapatma, dilini hafifçe çıkarma',
      'Kafasını sağa sola çevirip meme arama (arama refleksi)',
    ],
    ipucu: 'Bu aşamada beslemek hem bebeği sakin tutar hem de hava yutmayı (gazı) en aza indirir.',
  },
  {
    asama: 'Orta İşaretler',
    etiket: 'Şimdi Besleyin',
    ton: 'sicak' as const,
    belirtiler: [
      'Ellerini veya yumruğunu ağzına götürüp emme',
      'Huzursuzca gerinme, kol-bacak hareketlerinin artması',
      'Hafif mızmızlanma ve hızlı nefes alma',
    ],
    ipucu: 'Hemen sakin bir yere geçip beslemeye başlayın; birkaç dakika içinde ağlamaya dönebilir.',
  },
  {
    asama: 'Geç İşaretler',
    etiket: 'Önce Sakinleştir, Sonra Besle',
    ton: 'uyari' as const,
    belirtiler: [
      'Yüksek sesli, kesintisiz ağlama ve yüzün kızarması',
      'Başını çılgınca sağa sola çevirme, memeyi itme',
      'Vücudun gerginleşmesi ve aşırı ajitasyon',
    ],
    ipucu:
      'Çok ağlayan bebek memeyi veya biberonu kavramakta zorlanır. Önce 1–2 dakika kucakta ten temasıyla sakinleştirip sonra besleyin.',
  },
] as const;

export const SESLERE_GORE_AGLAMA = [
  { ses: '“Neh”', anlam: 'Açlık', aciklama: 'Emme refleksiyle dil damağa vurur; kısa ve ritmiktir.' },
  { ses: '“Owh”', anlam: 'Uykusuzluk', aciklama: 'Esneme refleksiyle ağız oval açılır; uzayan mızmızlanma.' },
  { ses: '“Heh”', anlam: 'Rahatsızlık', aciklama: 'Islak bez, sıcak/soğuk veya kıyafet baskısı; nefesli sızlanma.' },
  { ses: '“Eairh”', anlam: 'Alt Gaz Sancısı', aciklama: 'Karın kasılırken çıkan derin, zorlanan ıkınma benzeri ses.' },
  { ses: '“Eh”', anlam: 'Üst Gaz (Geğirme)', aciklama: 'Göğüste sıkışan hava kabarcığı için kısa, kesik kesik ses.' },
] as const;

export interface YasKrizi {
  id: string;
  kisaAd: string;
  baslik: string;
  neYapar: string[];
  nedenOlur: string;
  dogruTepki: string[];
  yapmayin: string[];
}

export const YAS_KRIZLERI: YasKrizi[] = [
  {
    id: 'kriz-6-hafta',
    kisaAd: '6–8. Hafta',
    baslik: '6–8. Hafta · PURPLE Crying & Akşam Ağlama Zirvesi',
    neYapar: [
      'Akşam 18:00–23:00 arası görünür bir sebep olmadan saatlerce ağlar.',
      'Yüzü acı çekiyormuş gibi kızarır, bacaklarını gerer ve kucakta bile hemen susmaz.',
    ],
    nedenOlur:
      'Beyin ve sinir sistemi gün boyu aldığı uyaranları henüz filtreleyemez; akşam saatlerinde yorgunluk ve olgunlaşma zirve yapar. 3–4. ayda kendiliğinden geçer.',
    dogruTepki: [
      '5S yöntemini (kundaklama, yan tutuş, şşş/beyaz gürültü, hafif salınım, emme) sırayla ve sabırla deneyin.',
      'Işıkları ve sesleri azaltın, sakin bir odada ten teması kurun.',
      'Tükendiğinizi hissettiğinizde bebeği güvenli beşiğine sırt üstü koyup 5–10 dk başka odada nefes alın (Güvenli Mola Kuralı).',
    ],
    yapmayin: [
      'Bebeği ASLA sarsmayın (Sarsılmış Bebek Sendromu hayati tehlikedir).',
      '“Sütüm yaramıyor” veya “kötü ebeveynim” diye suçluluk duymayın — bu evrensel biyolojik bir eğridir.',
    ],
  },
  {
    id: 'kriz-3-4-ay',
    kisaAd: '3–4. Ay',
    baslik: '3–4. Ay · Emzirme Grevi & 4. Ay Uyku Gerilemesi',
    neYapar: [
      'Gündüz emerken 2 dakikada bir memeyi bırakıp etrafa bakar veya memeyi ağlayarak reddeder.',
      'Daha önce uzun uyurken geceleri 45–90 dakikada bir uyanmaya başlar.',
    ],
    nedenOlur:
      'Çevre farkındalığı patlar ve bebek uyku döngüleri kalıcı olarak yetişkin tipine (hafif–derin geçişlere) olgunlaşır.',
    dogruTepki: [
      'Gündüz emzirmelerini sakin, loş ve dikkati dağıtmayan bir odada (veya uykudan uyanır uyanmaz) yapın.',
      'Sabit bir akşam uyku rutini kurun; her uyanmada panikle yeni uyku alışkanlığı eklemek yerine sakinleştirici tutarlılığı koruyun.',
    ],
    yapmayin: [
      'Memeyi reddettiğinde zorla bastırmayın (meme reddini kalıcılaştırabilir).',
      'Göğüsleriniz yumuşadı diye sütünüzün bittiğini sanıp gereksiz panik yapmayın; ıslak bez ve kilo alımına bakın.',
    ],
  },
  {
    id: 'kriz-8-10-ay',
    kisaAd: '8–10. Ay',
    baslik: '8–10. Ay · Ayrılık Kaygısı & Yatakta Ayağa Kalkma Krizi',
    neYapar: [
      'Tuvalete bile gitseniz arkanızdan yoğun şekilde ağlar, yabancılardan çekinir.',
      'Uyku saatinde beşiğinde sürekli ayağa kalkıp inemediği için ağlayarak sizi çağırır.',
    ],
    nedenOlur:
      'Nesne sürekliliği gelişmiştir: Sizin gözden kaybolunca hâlâ var olduğunuzu bilir ama geri döneceğinizden henüz emin olamaz. Motor heyecan da uykuyu böler.',
    dogruTepki: [
      'Odadan çıkarken gizlice kaçmak yerine “Mutfağa gidip hemen geliyorum” deyin ve kısa süre sonra neşeyle geri dönün.',
      'Gündüz oyun sırasında ayaktayken diz büküp popo üstü oturma pratiğini bolca yaptırın.',
      '“Ce-ee” ve saklambaç oyunlarıyla gidip dönme güvenini pekiştirin.',
    ],
    yapmayin: [
      'Çocuğun dikkati dağınıkken haber vermeden evden/odadan sıvışmayın (kaygıyı iki kat artırır).',
      '“Yabancılardan korkma, şımarma” diyerek zorla başkalarının kucağına vermeyin.',
    ],
  },
  {
    id: 'kriz-18-ay',
    kisaAd: '18. Ay',
    baslik: '18. Ay · “Hayır!” ve İlk Bağımsızlık Patlaması',
    neYapar: [
      'Her şeye “Hayır!” der, kendi kaşığını/ayakkabısını tutmak ister, beceremeyince ağlayıp yere oturur.',
      'Öfkelendiğinde hafif vurma veya ısırma denemeleri yapabilir.',
    ],
    nedenOlur:
      'Ayrı bir birey olduğunu keşfetmiştir ama dil becerisi ve dürtü kontrolü henüz çok hamdır.',
    dogruTepki: [
      'Sakin ve kısa cümleyle sınır koyun: “Vurmak yok, eller nazik. Öfkelendin çünkü oyuncak düşmüş.”',
      'Bolca güvenli “evet” alanı tanıyın; 2 basit seçenek sunun (“Mavi bardak mı, sarı bardak mı?”).',
    ],
    yapmayin: [
      'Uzun mantıklı açıklamalar ve öğütler vermeyin (18 aylık beyin kriz anında uzun cümle işleyemez).',
      'Vurduğunda karşılık olarak eline vurmayın veya bağırıp korkutmayın.',
    ],
  },
  {
    id: 'kriz-2-yas',
    kisaAd: '2 Yaş Krizi',
    baslik: '2 Yaş Krizi (Terrible Twos) · Öfke Nöbetleri & Yere Atma',
    neYapar: [
      'Muzu soyduğunuz için, yanlış renk kase verdiğiniz için veya parktan ayrılırken kendini yere atıp çığlık atar.',
      'Aynı anda hem kucak ister hem sizi iter.',
    ],
    nedenOlur:
      'Beynin duygu/panik merkezi (amigdala — alt beyin) hızla ateşlenir, ancak mantık ve fren merkezi (prefrontal korteks — üst beyin) henüz gelişim aşamasındadır. Bu şımarıklık değil nörolojik taşmadır.',
    dogruTepki: [
      'Önce Bağ Kur (Siegel): Göz hizasına inin, sakin sesle duygusunu adlandırın: “Parktan ayrılmak istemiyorsun, çok öfkelendin. Yanındayım.”',
      'Fırtına geçerken güvenliğini sağlayın (kendine/etrafa zarar vermesini nazikçe engelleyin) ve sizin sakinliğinizle düzenlenmesini bekleyin.',
      'Geçişleri önceden haber verin: “5 dakika sonra son kez kayıp eve gidiyoruz.”',
      'Sakinleştikten SONRA yönlendirin: “Öfkelendiğinde yere atmak yerine ‘biraz daha’ diyebilirsin.”',
    ],
    yapmayin: [
      'Krizin ortasında bağırarak yarışmayın (iki alt beyin çarpışınca kriz 3 kat uzar).',
      'Ağlaması dursun diye koyduğunuz net sınırı bozmayın (ağlama = istediğini alma döngüsü kurar) ama cezalandırıp yalnız da bırakmayın.',
    ],
  },
  {
    id: 'kriz-3-yas',
    kisaAd: '3 Yaş',
    baslik: '3 Yaş · İnatlaşma, Pazarlık & Hayali Korkular',
    neYapar: [
      'Her kuralda pazarlık yapar, “Ben yapacağım!” diye ısrar eder ve karanlıktan/gölgelerden korkmaya başlayabilir.',
      'Küçük hayal kırıklıklarında ağlayıp “Seni sevmiyorum!” gibi sert cümleler kurabilir.',
    ],
    nedenOlur:
      'Hayal gücü ve dil patlamıştır; kontrol hissi arar ama gerçek ile hayal arasındaki sınır henüz net değildir.',
    dogruTepki: [
      'Güç savaşına girmeden işbirliği kurun: “Önce pijamanı kendin mi giyersin, yoksa yarış mı yapalım?”',
      '“Seni sevmiyorum” dediğinde alınmayın: “Şu an bana çok kızgınsın, anlıyorum. Ben seni her zaman seviyorum.”',
      'Korkularını küçümsemeyip sıcak loş gece lambası ve güvence verin.',
    ],
    yapmayin: [
      '“Kocaman çocuk oldun, bebek gibi korkulur mu?” diyerek utandırmayın.',
      'Her küçük konuda inatlaşma savaşına girmeyin; gerçekten önemli 3–4 temel kuralda kararlı olun.',
    ],
  },
  {
    id: 'kriz-4-yas',
    kisaAd: '4 Yaş',
    baslik: '4 Yaş (Fournado) · Duygu Fırtınaları & Sınır Zorlama',
    neYapar: [
      'Yüksek sesle itiraz eder, kuralları test eder, bazen tuvalet kelimeleri veya abartılı hikâyelerle tepkinizi ölçer.',
      'Kaybetmeye (oyunda yenilmeye) tahammülü çok düşüktür.',
    ],
    nedenOlur:
      'Özerklik ve sosyal kimlik büyür; hem “büyük çocuk” olmak ister hem de zorlandığında küçük çocuk gibi desteğe ihtiyaç duyar.',
    dogruTepki: [
      'Net, sakin ve tutarlı sınır koyun: “Bağırmana izin vermiyorum; sakin sesinle söylediğinde seni dinleyeceğim.”',
      'Kriz dışındaki sakin zamanlarda birlikte “sakinleşme araçları” (balon üfler gibi derin nefes, yumuşak yastığa sarılma) pratik edin.',
      'Oyunlarda yenilgiyle baş etmesini modelleyin: “Ben de yenilince biraz üzüldüm ama oynamak çok keyifliydi!”',
    ],
    yapmayin: [
      'Tehdit (“Seni burada bırakırım!”) veya küsmek gibi bağ koparan yöntemler kullanmayın.',
    ],
  },
  {
    id: 'kriz-6-yas',
    kisaAd: '6 Yaş Okul',
    baslik: '6 Yaş · Okul Sonrası Boşalma Krizi (Restraint Collapse)',
    neYapar: [
      'Öğretmeni “Okulda harika, çok uyumlu” derken eve adım attığı anda en ufak şeye ağlar, bağırır veya kapıyı çarpar.',
    ],
    nedenOlur:
      'Tüm gün okulda kurallara uymak, sessiz oturmak ve odaklanmak için tüm öz kontrol pilini tüketmiştir; en güvendiği yer olan evde (sizin yanınızda) biriken stres boşalır.',
    dogruTepki: [
      'Okul çıkışında hemen “Ödevin ne, yemekte ne yedin, kaç aldın?” diye sorgulamayın.',
      'İlk 30–45 dakikayı sessiz toparlanma, su/sağlıklı atıştırmalık ve serbest oyuna ayırın.',
      '“Bugün okulda çok yorulmuşsun, biraz dinlenelim sonra sohbet ederiz” diyerek alan tanıyın.',
    ],
    yapmayin: [
      'Eve girer girmez ödev masasına oturtmayın veya “Okulda uslusun da bana mı böyle yapıyorsun?” diye suçlamayın.',
    ],
  },
  {
    id: 'kriz-8-10-yas',
    kisaAd: '8–10 Yaş',
    baslik: '8–10 Yaş · Ön Ergenlik Dalgalanmaları & “Bana Karışma!”',
    neYapar: [
      'Göz devirme, odasına kapanma, arkadaş görüşlerini sizinkinden üstün tutma ve ani alınganlıklar başlar.',
      'Kendi görünüşü veya performansı hakkında sert öz eleştiri yapabilir.',
    ],
    nedenOlur:
      'Ön ergenlik hormonları (adrenarş) ve sosyal kabul ihtiyacı devreye girer; kimlik ve mahremiyet inşa eder.',
    dogruTepki: [
      'Ders verir gibi değil, merakla dinleyin: “Bu konuda senin fikrin ne? Nasıl çözmek istersin?”',
      'Kuralları (ekran, ödev, uyku) birlikte konuşarak ortak sözleşme gibi belirleyin.',
      'Özel alanına saygı gösterin (odasına kapıyı çalarak girin) ama her gün 10 dk yargısız sohbet bağını koruyun.',
    ],
    yapmayin: [
      'Arkadaşlarının yanında eleştirmeyin, kardeşiyle kıyaslamayın veya duygusunu “Abartıyorsun” diye geçiştirmeyin.',
    ],
  },
];

export const SIEGEL_BAG_KUR_ADIMLARI = [
  {
    adim: '1. Önce Kendi Sakinliğini Koru',
    aciklama:
      'Çocuğun fırtınasına bağırmak yangına körükle gitmektir. 3 saniye derin nefes alın; sizin sakin sinir sisteminiz çocuğun çapasıdır (ko-regülasyon).',
  },
  {
    adim: '2. Önce Bağ Kur (Sağ Beyin)',
    aciklama:
      'Göz hizasına inin, yumuşak tonla duygusunu aynalayın: “Kule yıkıldığı için çok sinirlendin, görüyorum.” Anlaşıldığını hisseden beyin savunmadan çıkar.',
  },
  {
    adim: '3. Sakinleşince Yönlendir (Sol Beyin)',
    aciklama:
      'Nefesi normale döndüğünde kısa ve net çözüm sunun: “Şimdi tekrar kuralım mı yoksa biraz su içip dinlenelim mi?” Öğrenme ancak sakin beyinde olur.',
  },
] as const;

/** ERC / Amerikan Kızılhaçı / AHA Boğulma İlk Yardım Kuralları */
export const BOGULMA_ILK_YARDIM = {
  ogurmeVsBogulma: [
    'Öğürme (Gagging — Güvenli Refleks): Bebek gürültülü öksürür, öğürür, yüzü kızarabilir — hava yolu AÇIKTIR. Sakin kalın, sırtına vurmayın ve parmağınızla ağzına müdahale etmeyin!',
    'Gerçek Boğulma (Choking — ACİL!): Ses çıkmaz (sessiz öksürük), nefes alamaz, tiz hırıltı çıkarır veya dudak/yüz morarır — HEMEN 112 aratıp müdahale edin!',
  ],
  birYasAlti: [
    '1. 5 Sırt Vuruşu: Bebeği ön kolunuzun veya uyluğunuzun üzerine YÜZÜSTÜ yatırın; başı gövdesinden AŞAĞIDA olsun, çenesini parmaklarınızla destekleyin. İki kürek kemiği arasına avuç topuğuyla 5 kontrollü sert vuruş yapın.',
    '2. 5 Göğüs Basısı: Cisim çıkmadıysa bebeği diğer kolunuza SIRT ÜSTÜ çevirin (baş yine aşağıda). Göğüs ortasına (meme uçları çizgisinin hemen altına) 2 parmakla 5 hızlı göğüs basısı uygulayın.',
    '3. Tekrarlayın: Cisim çıkana veya bebek ağlayıp nefes alana dek 5 sırt vuruşu + 5 göğüs basısı döngüsünü sürdürün.',
    'ASLA KARIN BASISI (Heimlich) YAPMAYIN: 1 yaş altında iç organlar çok hassastır! Bilinç kapanırsa hemen sert zeminde bebek CPR’ına başlayın.',
  ],
  birYasUstu: [
    '1. Öksürmeye Teşvik Edin: Çocuk güçlü öksürebiliyorsa müdahale etmeden öksürmesini destekleyin.',
    '2. 5 Sırt Vuruşu: Nefes alamıyorsa arkasına geçip gövdesini öne eğin ve iki kürek kemiği arasına avuç topuğuyla 5 sert vuruş yapın.',
    '3. 5 Karın Basısı (Heimlich): Çocuğun arkasından beline sarılın; bir elinizi yumruk yapıp göbek deliğinin hemen ÜSTÜNE (göğüs kemiğinin altına) yerleştirin, diğer elinizle kavrayıp 5 kez İÇE ve YUKARI doğru keskin çekiş yapın.',
    '4. Tekrarlayın ve 112: Cisim çıkana kadar 5 sırt + 5 karın basısını sürdürün; bilinç kapanırsa hemen sert zeminde çocuk CPR’ına geçin. Körlemesine parmakla ağız içi karıştırılmaz!',
  ],
} as const;

/** Harvard Center on the Developing Child — 5 Adımda "Servis ve Karşılık" */
export const HARVARD_SERVE_RETURN = [
  '1. Servisi Fark Et: Çocuğun baktığı, işaret ettiği, ses çıkardığı veya merak ettiği şeye odaklanın (ortak dikkat).',
  '2. Sıcak Karşılık Ver: Gülümseme, kucak, ses tonu veya merakını destekleyen bir hareketle “Seni görüyorum ve duyuyorum” mesajı verin.',
  '3. Adını Koy: Baktığı nesneyi, yaptığı eylemi veya yaşadığı duyguyu net kelimelerle adlandırın (“Evet, büyük kahverengi bir köpek!” / “Oyuncak düşünce üzüldün”).',
  '4. Sırayla Devam Et: Cevap verdikten sonra susup bekleyin — ona tepki vermesi için 5 saniye alan tanımak dil ve öz kontrol devrelerini güçlendirir.',
  '5. Bitiş ve Geçişlere Saygı Duy: Başını çevirdiğinde veya ilgisi dağıldığında zorlamadan yeni oyuna geçmesine izin verin.',
] as const;

/** Ellyn Satter Enstitüsü — Beslenmede İş Bölümü */
export const ELLYN_SATTER_BESLENME = [
  'Ebeveynin Görevi (Ne, Ne Zaman, Nerede): Masada hangi sağlıklı yemeklerin olacağına, öğün saatlerine ve yemek ortamına (ekransız sofra) ebeveyn karar verir.',
  'Çocuğun Görevi (Ne Kadar, Yiyip Yememek): Önüne konulan seçeneklerden hangisinden ne kadar yiyeceğine çocuk kendi açlık-tokluk sinyaliyle karar verir.',
  'Altın Sonuç: “Bir kaşık daha”, “Tabağını bitirirsen tatlı var” veya ekranla yedirme baskısı kalktığında seçici yeme ve sofra savaşları hızla azalır.',
] as const;
