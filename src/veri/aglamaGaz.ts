import type { AglamaTipi, GazPozisyonu } from './tipler';

export const AGLAMA_COZUCU: AglamaTipi[] = [
  {
    id: 'aclik',
    kategori: 'aclik',
    baslik: 'Açlık Ağlaması',
    kisaIpucu: '“Neh” sesi · Dudak şapırdatma · Elini emme',
    sesOzelligi: 'Kısa, ritmik, alçak tonlu ve tekrarlayan “neh / nah” benzeri emme refleksi sesi.',
    vucutDili: [
      'Kafasını memeye/yanına çevirme (arama refleksi)',
      'Ellerini ağzına götürme, yumruklarını sıkma',
      'Dudaklarını yalama veya şapırdatma',
      'Gecikirse ses giderek yükselir ve kesintisiz hale gelir',
    ],
    neAnlamaGelir:
      'Ağlama aslında geç bir açlık işaretidir. Erken işaretleri (arama, el emme) fark edip beslemek hem bebeği sakinleştirir hem de hava yutmasını (gazı) azaltır.',
    neYapmali: [
      'Önce kısa bir tensel temasla sakinleştirip sonra meme veya biberon verin (çok ağlayan bebek memeyi kavramakta zorlanabilir).',
      'Besleme sonunda mutlaka gazını çıkarın.',
      '0–3 ayda büyüme ataklarında saat başı emmek istemesi normaldir; sütünüzün yetmediği anlamına gelmez.',
    ],
  },
  {
    id: 'gaz',
    kategori: 'gaz',
    baslik: 'Gaz / Karın Sancısı Ağlaması',
    kisaIpucu: '“Eairh” ıkınma · Bacakları karnına çekme · Yüz kızarması',
    sesOzelligi:
      'Kesik kesik, zorlanan, ıkınma benzeri gergin ve derin “eairh / ıııh” sesleri; aniden tizleşebilir.',
    vucutDili: [
      'Bacakları hızla karnına çekip geri itme',
      'Yüzün kızarması, karında sertlik ve şişlik hissi',
      'Sırtı yay gibi geriye atma',
      'Özellikle beslenmeden 15–45 dakika sonra huzursuzluk',
    ],
    neAnlamaGelir:
      'Beslenme sırasında yutulan hava veya henüz olgunlaşmamış sindirim sisteminde biriken bağırsak gazı sancı yapar. İlk 3–4 ayda çok yaygındır.',
    neYapmali: [
      'Bebeği dik tutup omuzda veya yüzüstü kolda (kaplan tutuşu) hafifçe sırtını sıvazlayın.',
      'Sırt üstü yatırıp nazikçe bisiklet çevirme hareketi ve saat yönünde ILU karın masajı yapın.',
      'Ilık bir banyo veya karnına ılık (yakmayan) havlu koymak bağırsak kaslarını gevşetir.',
      'Biberon kullanıyorsanız antikolik akışlı uç seçin ve beslerken biberonu yatay tutmayın.',
    ],
    neZamanDoktor:
      'Karında aşırı sertlik, fışkırır tarzda kusma, kanlı/mukuslu dışkı veya kilo alımında duraklama varsa çocuk doktoruna başvurun.',
  },
  {
    id: 'uyku',
    kategori: 'uyku',
    baslik: 'Uykusuzluk / Aşırı Yorgunluk',
    kisaIpucu: '“Owh” esneme sesi · Göz ovuşturma · Boş bakış',
    sesOzelligi:
      'Ağız yuvarlaklaşarak çıkan esneme tonlu “owh” mızmızlanması; uykusu kaçarsa kesintisiz ve yüksek tonda ağlamaya döner.',
    vucutDili: [
      'Gözlerini ovuşturma, kulak veya saç çekiştirme',
      'Kaşlarda hafif kızarma, bir noktaya dalıp kalma',
      'Esneme, başı omzunuza gömme',
      'Oyuncaklara ve yüzlere ilgisini kaybetme',
    ],
    neAnlamaGelir:
      'Uyanıklık penceresi dolmuştur. Bebek aşırı yorulduğunda stres hormonu (kortizol) salgılar ve uykuya dalması daha da zorlaşır.',
    neYapmali: [
      'Işıkları loşlaştırın, televizyon/telefon ve kalabalık uyaranları azaltın.',
      'Kısa bir uyku rutini başlatın (bez değişimi + uyku tulumu + ninni/beyaz gürültü).',
      '0–3 ayda kundaklama (kalçası serbest) ve ritmik pışpışlama uykuya geçişi kolaylaştırır.',
    ],
  },
  {
    id: 'rahatsizlik',
    kategori: 'rahatsizlik',
    baslik: 'Fiziksel Rahatsızlık (Bez / Sıcaklık / Kıyafet)',
    kisaIpucu: '“Heh” mızmızlanma · Kıvranma · Terli ense',
    sesOzelligi: 'Hafif nefesli, huzursuz “heh” şeklinde sızlanma; sorun çözülünce hızla kesilir.',
    vucutDili: [
      'Kıvranma, huzursuz tekmeleme',
      'Ensede terleme (çok sıcak) veya göğüste serinlik (üşüme)',
      'Bez bölgesinde kızarıklık veya dolgun bez',
    ],
    neAnlamaGelir:
      'Islak/kirli bez, oda sıcaklığının uygun olmaması (ideal: 20–22°C), sıkı lastik, kıyafet etiketi veya el/ayak parmağına dolanmış saç teli rahatsız ediyor olabilir.',
    neYapmali: [
      'Bezi kontrol edin; pişik varsa havalandırıp çinko oksitli bariyer krem sürün.',
      'El ve ayak yerine ense/göğüs sıcaklığını kontrol edin (el-ayak yenidoğanda doğal olarak serin olabilir).',
      'Kıyafet etiketlerini ve çorap içinde parmaklara saç teli dolanıp dolanmadığını mutlaka kontrol edin.',
    ],
  },
  {
    id: 'kolik',
    kategori: 'kolik',
    baslik: 'Kolik / Akşam Huzursuzluğu (Cadı Saati)',
    kisaIpucu: 'Akşam 18:00–23:00 arası · Durdurulamayan nöbetler',
    sesOzelligi:
      'Yüksek sesli, yoğun, tizleşen ve besleme/bez değişimiyle hemen durmayan ağlama atakları.',
    vucutDili: [
      'Genellikle 2–3. haftada başlar, 6. haftada zirve yapar, 3–4. ayda kendiliğinden azalır',
      'Yumruklar sıkılı, yüz kızarık, bacaklar gergin',
      'Günün diğer saatlerinde bebek sağlıklı, neşeli ve iyi kilo alıyordur',
    ],
    neAnlamaGelir:
      '3’ler Kuralı: Sağlıklı bir bebekte günde >3 saat, haftada >3 gün, >3 hafta süren açıklanamayan ağlama nöbetleridir. Sizin kötü ebeveyn olduğunuz anlamına GELMEZ; sinir sistemi olgunlaşmasıyla geçer.',
    neYapmali: [
      '5S yöntemini sırayla deneyin: Kundaklama, Yan/Karın tutuşu (uykuda değil kucakta), Şşş/Beyaz gürültü, Hafif ritmik sallama, Emme.',
      'Loş, sakin bir odaya geçin veya bebek arabasıyla kısa bir yürüyüş yapın.',
      'Çok bunaldığınızda bebeği güvenli beşiğine sırt üstü bırakıp 5 dakika nefes alın veya eşinizden devralmasını isteyin. Bebeği asla sarsmayın.',
    ],
    neZamanDoktor:
      'Ağlama şekli aniden değiştiyse, ateş, kusma, beslenme reddi veya kilo alamama eşlik ediyorsa doktor kontrolü gerekir.',
  },
  {
    id: 'dis',
    kategori: 'dis',
    baslik: 'Diş Çıkarma Huzursuzluğu (4–24 Ay)',
    kisaIpucu: 'Bol salya · Her şeyi ısırma · Yanak/kulak ovuşturma',
    sesOzelligi: 'İnişli çıkışlı mızmızlanma; özellikle akşam ve gece yatınca artabilir.',
    vucutDili: [
      'Aşırı salya akışı ve çenede salya kızarıklığı',
      'Ellerini ve sert nesneleri sürekli diş etine bastırma',
      'Diş etinde kızarıklık, şişlik veya beyaz nokta',
      'Yanak veya kulak bölgesini ovuşturma',
    ],
    neAnlamaGelir:
      'Dişin diş etini yarmadan önceki baskı dönemi (genellikle çıkmadan 3–5 gün önce) en hassas süreçtir.',
    neYapmali: [
      'Buzdolabında soğutulmuş (dondurulmamış!) silikon diş kaşıyıcı veya temiz soğuk bez verin.',
      'Temiz parmağınızla diş etine hafif dairesel baskıyla masaj yapın.',
      'Salya pişiğini önlemek için çeneyi nazikçe kurulayıp ince nemlendirici sürün.',
    ],
    neZamanDoktor:
      '38,5°C üzeri ateş, şiddetli ishal veya kulak enfeksiyonu şüphesi dişten kaynaklanmaz; doktor muayenesi gerekir.',
  },
  {
    id: 'temas',
    kategori: 'temas',
    baslik: 'Kucak, Güven & Aşırı Uyarılma İhtiyacı',
    kisaIpucu: 'Kucağa alınca susma · Kalabalık sonrası ağlama',
    sesOzelligi: 'İlgi ve temas arayan, kucağa alınıp konuşulduğunda hızla yumuşayan ağlama.',
    vucutDili: [
      'Kucağa alınınca sakinleşme, bırakılınca tekrar ağlama',
      'Kalabalık, yüksek ses veya misafirlik sonrası huzursuzluk',
      '8–10. aylarda ayrılık kaygısıyla anne-babayı göremeyince ağlama',
    ],
    neAnlamaGelir:
      'Bebekler ilk aylarda kucağa alışıp “şımarmaz”; fiziksel temas, kalp atışınızı duymak ve sesiniz onların sinir sistemini düzenler (ko-regülasyon).',
    neYapmali: [
      'Ten tene temas (kanguru bakımı) yapın, sakin ve alçak sesle konuşun.',
      'Uyaranı azaltıp sessiz bir odaya geçin.',
      '8. aydan itibaren odadan çıkarken gizlice kaçmak yerine “şimdi geliyorum” diyerek güven verin.',
    ],
  },
  {
    id: 'hastalik',
    kategori: 'hastalik',
    baslik: 'Ağrı / Hastalık Şüphesi (Dikkat!)',
    kisaIpucu: 'Alışılmadık tiz ağlama · İnleme · Halsizlik',
    sesOzelligi:
      'Normal ağlamasından belirgin şekilde farklı, çok tiz, zayıf/iniltili veya saatlerce hiçbir şeyle yatışmayan ağlama.',
    vucutDili: [
      'Ateş (özellikle 0–3 ayda 38°C ve üzeri acildir!)',
      'Beslenmeyi tamamen reddetme, 6–8 saat kuru bez',
      'Nefes alırken kaburga aralarının çekilmesi, hızlı solunum',
      'Aşırı uyku hali, göz teması kurmama veya döküntü',
    ],
    neAnlamaGelir:
      'Enfeksiyon (kulak, idrar yolu, solunum), bağırsak düğümlenmesi veya başka bir tıbbi durumun işareti olabilir.',
    neYapmali: [
      'Ateşini dijital termometre ile ölçün.',
      'Nefes hızını, dudak rengini ve bez ıslaklığını kontrol edin.',
      'Beklemeden çocuk doktorunuzla iletişime geçin veya acil servise başvurun.',
    ],
    neZamanDoktor:
      '0–3 aylık bebekte 38°C+ ateş, nefes güçlüğü, morarma, fışkırır kusma veya basmakla solmayan döküntüde ACİL değerlendirme şarttır.',
  },
];

export const GAZ_POZISYONLARI: GazPozisyonu[] = [
  {
    id: 'omuz',
    ad: '1. Omuzda Dik Tutuş (Klasik & Etkili)',
    neZamanUygun: '0–6 ay · Her emzirme/biberon ortası ve sonrası',
    adimlar: [
      'Omzunuza temiz bir ağız bezi serin.',
      'Bebeğin çenesini omzunuzun biraz üzerine gelecek şekilde yaslayın; karnı göğsünüze hafifçe temas etsin.',
      'Bir elinizle poposunu desteklerken diğer elinizle sırtına aşağıdan yukarıya doğru hafif dairesel sıvazlama ve nazik vuruşlar yapın.',
      '5–10 dakika deneyin; gaz çıkmasa da dik kalması reflüyü azaltır.',
    ],
    ipucu: 'Sırtına sert vurmak gerekmez; avucunuzu hafif çukurlaştırıp nazik ritmik dokunuşlar yapmanız yeterlidir.',
  },
  {
    id: 'kucak-oturma',
    ad: '2. Kucakta Öne Eğik Oturuş',
    neZamanUygun: '1–6 ay · Omuzda gazı çıkmayan bebeklerde',
    adimlar: [
      'Bebeği dizinize yan oturacak şekilde yerleştirin.',
      'Bir elinizin avuç içiyle bebeğin göğsünü, parmaklarınızla çenesini (boğazına baskı yapmadan!) nazikçe destekleyin.',
      'Bebeği hafifçe öne doğru eğin; bu açı midedeki hava kabarcığını yukarı yönlendirir.',
      'Diğer elinizle sırtını aşağıdan yukarıya sıvazlayın.',
    ],
    ipucu: 'Baş kontrolü tam olmayan yenidoğanlarda çene ve göğüs desteğini sağlam tutun.',
  },
  {
    id: 'kaplan',
    ad: '3. Kolda Yüzüstü Tutuş (Kaplan / Kolik Tutuşu)',
    neZamanUygun: '0–4 ay · Bağırsak gazı ve kolik sancısında',
    adimlar: [
      'Bebeği yüzüstü şekilde ön kolunuzun üzerine yatırın; başı dirsek içinizde yan dönük, yüzü tamamen açık olsun.',
      'Eliniz bebeğin bacaklarının arasından karnını güvenle desteklesin.',
      'Diğer elinizle sırtını sıvazlayarak odada yavaşça yürüyün.',
    ],
    ipucu: 'Ön kolun karına uyguladığı nazik ve ılık baskı sıkışmış bağırsak gazını hızla rahatlatır.',
  },
];

export const ILU_MASAJ_ADIMLARI = [
  {
    harf: 'I',
    baslik: '“I” Harfi (Sol Karın Aşağı)',
    aciklama:
      'Bebeğin sol tarafında (size göre sağda) kaburga altından kasığa doğru 3–5 kez nazikçe aşağı sıvazlayın.',
  },
  {
    harf: 'L',
    baslik: 'Ters “L” Harfi (Sağdan Sola ve Aşağı)',
    aciklama:
      'Bebeğin sağ üst karnından sola doğru yatay geçip aşağı inerek 3–5 kez tekrarlayın (kalın bağırsağın yönü).',
  },
  {
    harf: 'U',
    baslik: 'Ters “U” Harfi (Tam Bağırsak Yolu)',
    aciklama:
      'Bebeğin sağ alt karnından yukarı çıkıp göbek üstünden sola, oradan sol aşağıya doğru saat yönünde dairesel masaj yapın.',
  },
  {
    harf: '↻',
    baslik: 'Bisiklet & Dizleri Karna Çekme',
    aciklama:
      'Bacakları nazikçe pedal çevirir gibi hareket ettirin, ardından iki dizi birlikte karnına hafifçe yaklaştırıp 5 saniye bekleyin.',
  },
] as const;

export const BES_S_YONTEMI = [
  {
    s: '1. Kundaklama (Swaddle)',
    detay:
      '0–3 ay (dönmeye başlamadan önce!) anne karnındaki güven hissini taklit eder. Bacaklar kurbağa pozisyonunda mutlaka serbest kalmalıdır.',
  },
  {
    s: '2. Yan / Karın Tutuşu (Side/Stomach)',
    detay:
      'Sadece kucakta sakinleştirirken etkilidir! Bebek uyuduğunda güvenli uyku için mutlaka sırt üstü yatırılmalıdır.',
  },
  {
    s: '3. Şşş / Beyaz Gürültü (Shush)',
    detay:
      'Anne karnındaki kan akışı sesine benzer. Sürekli elektrik süpürgesi, yağmur veya nazik “şşş” sesi (50 dB altı, bebekten en az 2 metre uzakta).',
  },
  {
    s: '4. Hafif Ritmik Sallama (Swing)',
    detay:
      'Baş ve boynu tam destekleyerek küçük, yumuşak salınımlar (asla sert veya hızlı sarsma değil!).',
  },
  {
    s: '5. Emme (Suck)',
    detay:
      'Emme refleksi bebekte doğrudan sakinleştirici etki yaratır. Emzirme oturduktan sonra (genellikle 3–4. haftadan sonra) emzik destek olabilir.',
  },
] as const;

export const GAZ_NE_ANLAMA_GELIR = [
  {
    baslik: 'Geğirme (Üst Gaz)',
    ozet: 'Emzirme veya biberon sırasında yutulan havanın mideden çıkmasıdır. Her bebek her beslenme sonrası mutlaka geğirmeyebilir; özellikle sakin emen anne sütü bebekleri daha az hava yutar.',
  },
  {
    baslik: 'Alttan Gaz Çıkarma (Bağırsak Gazı)',
    ozet: 'Sindirim sisteminin çalıştığını gösterir ve son derece doğaldır! Bebek gaz çıkarırken yüzünü buruşturup hafif ıkınabilir (bebek diskezisi) — kakası yumuşaksa bu kabızlık değildir.',
  },
  {
    baslik: 'Gaz Neden 2–12. Haftada Artar?',
    ozet: 'Bağırsak florası yeni oluşur, kas koordinasyonu henüz gelişmektedir ve bebek henüz çok hareket etmediği için gazı tek başına ittirmekte zorlanır. 3–4. ayda hareketlenme ile hızla azalır.',
  },
] as const;
