export type Cinsiyet = 'kiz' | 'erkek';

export type EvreGrupId = '0-3-ay' | '4-6-ay' | '7-12-ay' | '1-2-yas' | '3-5-yas' | '6-10-yas';

export interface DonemMadde {
  id: string;
  metin: string;
}

export interface GelisimDonemi {
  id: string;
  grup: EvreGrupId;
  kisaAd: string;
  baslik: string;
  yasAraligi: string;
  ayOrta: number;
  minAy: number;
  maxAy: number;
  ozet: string;
  uykuToplam: string;
  gunduzUyku: string;
  uyaniklikPenceresi: string;
  beslenmeOzet: string;
  motorGelisim: string[];
  dilBilissel: string[];
  sosyalDuygusal: string[];
  neYapmali: string[];
  oyunOnerileri: string[];
  kontrolListesi: DonemMadde[];
  buyumeAtakNotu?: string;
  dikkatEt: string[];
}

export interface PersentilAralik {
  p3: number;
  p50: number;
  p97: number;
}

export interface BuyumeNoktasi {
  ay: number;
  etiket: string;
  kiz: {
    kilo: PersentilAralik;
    boy: PersentilAralik;
    basCevresi?: PersentilAralik;
  };
  erkek: {
    kilo: PersentilAralik;
    boy: PersentilAralik;
    basCevresi?: PersentilAralik;
  };
}

export interface PersentilSonuc {
  bant: 'alt' | 'dusuk-normal' | 'orta' | 'ust-normal' | 'ust';
  etiket: string;
  yuzdeKonum: number; // 0..100 görsel ibre konumu
  aciklama: string;
}

export interface UykuEvresi {
  id: string;
  yasEtiket: string;
  minAy: number;
  maxAy: number;
  toplamSaatMin: number;
  toplamSaatMax: number;
  geceSaat: string;
  gunduzSaat: string;
  gunduzUykuSayisi: string;
  uyaniklikDakikaMin: number;
  uyaniklikDakikaMax: number;
  gunduzUykulariDakika: number[];
  uyaniklikPenceresiDk: number[];
  ipuclari: string[];
}

export interface BeslenmeEvresi {
  id: string;
  yasEtiket: string;
  baslik: string;
  ogunSikligi: string;
  sutMiktari: string;
  kivam: string;
  suOnerisi: string;
  ornekBesinler: string[];
  ipuclari: string[];
  yasakVeDikkat: string[];
}

export interface AglamaTipi {
  id: string;
  kategori: 'aclik' | 'gaz' | 'uyku' | 'rahatsizlik' | 'kolik' | 'dis' | 'hastalik' | 'temas';
  baslik: string;
  kisaIpucu: string;
  sesOzelligi: string;
  vucutDili: string[];
  neAnlamaGelir: string;
  neYapmali: string[];
  neZamanDoktor?: string;
}

export interface GazPozisyonu {
  id: string;
  ad: string;
  neZamanUygun: string;
  adimlar: string[];
  ipucu: string;
}

export interface DisBilgisi {
  id: string;
  ad: string;
  cene: 'ust' | 'alt';
  taraf: 'sol' | 'sag';
  sira: number; // 1 (orta kesici) .. 5 (ikinci azı)
  cikisAyi: string;
  dusmeYasi: string;
  aciklama: string;
}

export interface AsiKaydi {
  id: string;
  donem: string;
  aySirasi: number;
  asilar: string[];
  not: string;
}

export interface CocukProfili {
  ad: string;
  cinsiyet: Cinsiyet;
  dogumTarihi: string; // YYYY-MM-DD veya boş
  seciliDonemId: string;
}
