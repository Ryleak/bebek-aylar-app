import { GELISIM_DONEMLERI } from '../veri/donemler';
import { AGLAMA_COZUCU, GAZ_NE_ANLAMA_GELIR } from '../veri/aglamaGaz';
import { BESLENME_EVRELERI, UYKU_EVRELERI } from '../veri/uykuBeslenme';
import { ASI_TAKVIMI, EK_REHBERLER } from '../veri/disSaglik';
import type { GelisimDonemi } from '../veri/tipler';

export type SekmeId = 'donemler' | 'uyku-beslenme' | 'aglama-gaz' | 'dis-saglik' | 'buyume';

export interface AramaSonucu {
  id: string;
  baslik: string;
  ozet: string;
  etiket: string;
  sekme: SekmeId;
  donemId?: string;
}

/** YYYY-MM-DD doğum tarihinden bugüne kadar geçen tam ay sayısını (0..120) hesaplar. */
export function dogumTarihindenAy(dogumTarihi: string, bugun: Date = new Date()): number | null {
  if (!dogumTarihi) return null;
  const parcalar = dogumTarihi.split('-').map(Number);
  if (parcalar.length !== 3 || parcalar.some((n) => !Number.isFinite(n))) return null;
  const [yil, ay, gun] = parcalar as [number, number, number];
  const dogum = new Date(yil, ay - 1, gun);
  if (Number.isNaN(dogum.getTime())) return null;

  let toplamAy = (bugun.getFullYear() - dogum.getFullYear()) * 12 + (bugun.getMonth() - dogum.getMonth());
  if (bugun.getDate() < dogum.getDate()) {
    toplamAy -= 1;
  }
  if (toplamAy < 0) return 0;
  return Math.min(120, toplamAy);
}

/** Ay sayısını okunaklı Türkçe yaş metnine çevirir (örn: "10 aylık", "2 yaş 3 aylık"). */
export function ayiMetneCevir(ay: number): string {
  const temiz = Math.max(0, Math.min(120, Math.round(ay)));
  if (temiz === 0) return 'Yenidoğan (0 aylık)';
  if (temiz < 24) return `${temiz} aylık`;
  const yil = Math.floor(temiz / 12);
  const kalanAy = temiz % 12;
  if (kalanAy === 0) return `${yil} yaşında`;
  return `${yil} yaş ${kalanAy} aylık`;
}

/** Verilen ay sayısına en uygun gelişim dönemini bulur. */
export function ayaGoreDonemBul(ay: number): GelisimDonemi {
  const sinirli = Math.max(0, Math.min(120, ay));
  const eslesen = GELISIM_DONEMLERI.find((d) => sinirli >= d.minAy && sinirli <= d.maxAy);
  return eslesen ?? GELISIM_DONEMLERI[GELISIM_DONEMLERI.length - 1]!;
}

/** Verilen ay sayısına en uygun uyku evresini döndürür. */
export function ayaGoreUykuEvresiId(ay: number): string {
  const sinirli = Math.max(0, Math.min(120, ay));
  const eslesen = UYKU_EVRELERI.find((u) => sinirli >= u.minAy && sinirli <= u.maxAy);
  return eslesen?.id ?? '3-ay';
}

function normalizeTr(metin: string): string {
  return metin
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ş', 's')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c');
}

/** Tüm rehber modüllerinde anlık Türkçe arama yapar. */
export function rehberdeAra(sorgu: string): AramaSonucu[] {
  const temiz = normalizeTr(sorgu.trim());
  if (temiz.length < 2) return [];

  const sonuclar: AramaSonucu[] = [];

  for (const d of GELISIM_DONEMLERI) {
    const havuz = normalizeTr(
      [
        d.kisaAd,
        d.baslik,
        d.ozet,
        d.uykuToplam,
        d.beslenmeOzet,
        ...d.motorGelisim,
        ...d.dilBilissel,
        ...d.neYapmali,
        d.buyumeAtakNotu ?? '',
      ].join(' '),
    );
    if (havuz.includes(temiz)) {
      sonuclar.push({
        id: `d-${d.id}`,
        baslik: d.baslik,
        ozet: d.ozet,
        etiket: 'Dönem',
        sekme: 'donemler',
        donemId: d.id,
      });
    }
  }

  for (const a of AGLAMA_COZUCU) {
    const havuz = normalizeTr(
      [a.baslik, a.kisaIpucu, a.sesOzelligi, a.neAnlamaGelir, ...a.vucutDili, ...a.neYapmali].join(
        ' ',
      ),
    );
    if (havuz.includes(temiz)) {
      sonuclar.push({
        id: `a-${a.id}`,
        baslik: a.baslik,
        ozet: a.kisaIpucu,
        etiket: 'Ağlama & Gaz',
        sekme: 'aglama-gaz',
      });
    }
  }

  for (const g of GAZ_NE_ANLAMA_GELIR) {
    if (normalizeTr(`${g.baslik} ${g.ozet}`).includes(temiz)) {
      sonuclar.push({
        id: `g-${g.baslik}`,
        baslik: g.baslik,
        ozet: g.ozet,
        etiket: 'Gaz Rehberi',
        sekme: 'aglama-gaz',
      });
    }
  }

  for (const b of BESLENME_EVRELERI) {
    const havuz = normalizeTr(
      [b.yasEtiket, b.baslik, b.kivam, ...b.ornekBesinler, ...b.yasakVeDikkat].join(' '),
    );
    if (havuz.includes(temiz)) {
      sonuclar.push({
        id: `b-${b.id}`,
        baslik: `${b.yasEtiket} · ${b.baslik}`,
        ozet: b.ogunSikligi,
        etiket: 'Beslenme',
        sekme: 'uyku-beslenme',
      });
    }
  }

  for (const asi of ASI_TAKVIMI) {
    const havuz = normalizeTr([asi.donem, ...asi.asilar, asi.not].join(' '));
    if (havuz.includes(temiz)) {
      sonuclar.push({
        id: `asi-${asi.id}`,
        baslik: `Aşı · ${asi.donem}`,
        ozet: asi.asilar.join(', '),
        etiket: 'Diş & Sağlık',
        sekme: 'dis-saglik',
      });
    }
  }

  for (const ek of EK_REHBERLER) {
    if (normalizeTr(`${ek.baslik} ${ek.maddeler.join(' ')}`).includes(temiz)) {
      sonuclar.push({
        id: `ek-${ek.baslik}`,
        baslik: ek.baslik,
        ozet: ek.maddeler[0] ?? '',
        etiket: 'Büyüme & Araçlar',
        sekme: 'buyume',
      });
    }
  }

  return sonuclar.slice(0, 12);
}
