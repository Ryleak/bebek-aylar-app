import type { BuyumeNoktasi, Cinsiyet, PersentilAralik, PersentilSonuc } from './tipler';

/**
 * WHO Child Growth Standards (0–5 yaş) ve WHO Growth Reference (5–10 yaş)
 * 3., 50. (medyan) ve 97. persentil referans değerleri.
 * Not: 0–24 ay boy yatay uzunluk, 2 yaş ve sonrası ayakta boy ölçümüdür.
 */
export const WHO_BUYUME_TABLOSU: BuyumeNoktasi[] = [
  {
    ay: 0,
    etiket: 'Doğum',
    kiz: {
      kilo: { p3: 2.4, p50: 3.2, p97: 4.2 },
      boy: { p3: 45.4, p50: 49.1, p97: 52.9 },
      basCevresi: { p3: 31.7, p50: 33.9, p97: 36.1 },
    },
    erkek: {
      kilo: { p3: 2.5, p50: 3.3, p97: 4.3 },
      boy: { p3: 46.1, p50: 49.9, p97: 53.7 },
      basCevresi: { p3: 32.1, p50: 34.5, p97: 36.9 },
    },
  },
  {
    ay: 1,
    etiket: '1. Ay',
    kiz: {
      kilo: { p3: 3.2, p50: 4.2, p97: 5.4 },
      boy: { p3: 50.0, p50: 53.7, p97: 57.4 },
      basCevresi: { p3: 34.3, p50: 36.5, p97: 38.8 },
    },
    erkek: {
      kilo: { p3: 3.4, p50: 4.5, p97: 5.7 },
      boy: { p3: 51.1, p50: 54.7, p97: 58.4 },
      basCevresi: { p3: 35.1, p50: 37.3, p97: 39.5 },
    },
  },
  {
    ay: 2,
    etiket: '2. Ay',
    kiz: {
      kilo: { p3: 4.0, p50: 5.1, p97: 6.5 },
      boy: { p3: 53.2, p50: 57.1, p97: 60.9 },
      basCevresi: { p3: 36.0, p50: 38.3, p97: 40.5 },
    },
    erkek: {
      kilo: { p3: 4.4, p50: 5.6, p97: 7.0 },
      boy: { p3: 54.7, p50: 58.4, p97: 62.2 },
      basCevresi: { p3: 36.9, p50: 39.1, p97: 41.3 },
    },
  },
  {
    ay: 3,
    etiket: '3. Ay',
    kiz: {
      kilo: { p3: 4.6, p50: 5.8, p97: 7.4 },
      boy: { p3: 55.8, p50: 59.8, p97: 63.8 },
      basCevresi: { p3: 37.2, p50: 39.5, p97: 41.9 },
    },
    erkek: {
      kilo: { p3: 5.1, p50: 6.4, p97: 7.9 },
      boy: { p3: 57.6, p50: 61.4, p97: 65.3 },
      basCevresi: { p3: 38.3, p50: 40.5, p97: 42.7 },
    },
  },
  {
    ay: 4,
    etiket: '4. Ay',
    kiz: {
      kilo: { p3: 5.1, p50: 6.4, p97: 8.1 },
      boy: { p3: 58.0, p50: 62.1, p97: 66.2 },
      basCevresi: { p3: 38.2, p50: 40.6, p97: 43.0 },
    },
    erkek: {
      kilo: { p3: 5.6, p50: 7.0, p97: 8.6 },
      boy: { p3: 60.0, p50: 63.9, p97: 67.8 },
      basCevresi: { p3: 39.4, p50: 41.6, p97: 43.9 },
    },
  },
  {
    ay: 5,
    etiket: '5. Ay',
    kiz: {
      kilo: { p3: 5.5, p50: 6.9, p97: 8.7 },
      boy: { p3: 59.9, p50: 64.0, p97: 68.2 },
      basCevresi: { p3: 39.1, p50: 41.5, p97: 43.9 },
    },
    erkek: {
      kilo: { p3: 6.1, p50: 7.5, p97: 9.2 },
      boy: { p3: 61.9, p50: 65.9, p97: 69.9 },
      basCevresi: { p3: 40.3, p50: 42.6, p97: 44.8 },
    },
  },
  {
    ay: 6,
    etiket: '6. Ay',
    kiz: {
      kilo: { p3: 5.8, p50: 7.3, p97: 9.2 },
      boy: { p3: 61.5, p50: 65.7, p97: 70.0 },
      basCevresi: { p3: 39.8, p50: 42.2, p97: 44.6 },
    },
    erkek: {
      kilo: { p3: 6.4, p50: 7.9, p97: 9.7 },
      boy: { p3: 63.6, p50: 67.6, p97: 71.6 },
      basCevresi: { p3: 41.0, p50: 43.3, p97: 45.6 },
    },
  },
  {
    ay: 7,
    etiket: '7. Ay',
    kiz: {
      kilo: { p3: 6.1, p50: 7.6, p97: 9.6 },
      boy: { p3: 62.9, p50: 67.3, p97: 71.6 },
      basCevresi: { p3: 40.4, p50: 42.8, p97: 45.3 },
    },
    erkek: {
      kilo: { p3: 6.7, p50: 8.3, p97: 10.2 },
      boy: { p3: 65.1, p50: 69.2, p97: 73.2 },
      basCevresi: { p3: 41.7, p50: 44.0, p97: 46.3 },
    },
  },
  {
    ay: 8,
    etiket: '8. Ay',
    kiz: {
      kilo: { p3: 6.3, p50: 7.9, p97: 10.0 },
      boy: { p3: 64.3, p50: 68.7, p97: 73.2 },
      basCevresi: { p3: 40.9, p50: 43.4, p97: 45.8 },
    },
    erkek: {
      kilo: { p3: 7.0, p50: 8.6, p97: 10.5 },
      boy: { p3: 66.5, p50: 70.6, p97: 74.7 },
      basCevresi: { p3: 42.2, p50: 44.5, p97: 46.9 },
    },
  },
  {
    ay: 9,
    etiket: '9. Ay',
    kiz: {
      kilo: { p3: 6.6, p50: 8.2, p97: 10.4 },
      boy: { p3: 65.6, p50: 70.1, p97: 74.7 },
      basCevresi: { p3: 41.3, p50: 43.8, p97: 46.3 },
    },
    erkek: {
      kilo: { p3: 7.2, p50: 8.9, p97: 10.9 },
      boy: { p3: 67.7, p50: 72.0, p97: 76.2 },
      basCevresi: { p3: 42.6, p50: 45.0, p97: 47.4 },
    },
  },
  {
    ay: 10,
    etiket: '10. Ay',
    kiz: {
      kilo: { p3: 6.8, p50: 8.5, p97: 10.7 },
      boy: { p3: 66.8, p50: 71.5, p97: 76.1 },
      basCevresi: { p3: 41.7, p50: 44.2, p97: 46.7 },
    },
    erkek: {
      kilo: { p3: 7.5, p50: 9.2, p97: 11.2 },
      boy: { p3: 69.0, p50: 73.3, p97: 77.6 },
      basCevresi: { p3: 43.0, p50: 45.4, p97: 47.8 },
    },
  },
  {
    ay: 11,
    etiket: '11. Ay',
    kiz: {
      kilo: { p3: 7.0, p50: 8.7, p97: 11.0 },
      boy: { p3: 68.0, p50: 72.8, p97: 77.5 },
      basCevresi: { p3: 42.0, p50: 44.6, p97: 47.1 },
    },
    erkek: {
      kilo: { p3: 7.7, p50: 9.4, p97: 11.5 },
      boy: { p3: 70.2, p50: 74.5, p97: 78.9 },
      basCevresi: { p3: 43.4, p50: 45.8, p97: 48.2 },
    },
  },
  {
    ay: 12,
    etiket: '1 Yaş (12 Ay)',
    kiz: {
      kilo: { p3: 7.1, p50: 8.9, p97: 11.3 },
      boy: { p3: 68.9, p50: 74.0, p97: 78.6 },
      basCevresi: { p3: 42.3, p50: 44.9, p97: 47.5 },
    },
    erkek: {
      kilo: { p3: 7.7, p50: 9.6, p97: 12.0 },
      boy: { p3: 71.0, p50: 75.7, p97: 80.5 },
      basCevresi: { p3: 43.6, p50: 46.1, p97: 48.5 },
    },
  },
  {
    ay: 15,
    etiket: '15. Ay',
    kiz: {
      kilo: { p3: 7.7, p50: 9.6, p97: 12.1 },
      boy: { p3: 72.4, p50: 77.5, p97: 82.7 },
      basCevresi: { p3: 43.1, p50: 45.7, p97: 48.3 },
    },
    erkek: {
      kilo: { p3: 8.4, p50: 10.3, p97: 12.7 },
      boy: { p3: 74.4, p50: 79.1, p97: 83.9 },
      basCevresi: { p3: 44.4, p50: 46.8, p97: 49.3 },
    },
  },
  {
    ay: 18,
    etiket: '18. Ay',
    kiz: {
      kilo: { p3: 8.2, p50: 10.2, p97: 13.0 },
      boy: { p3: 75.2, p50: 80.7, p97: 86.2 },
      basCevresi: { p3: 43.7, p50: 46.2, p97: 48.8 },
    },
    erkek: {
      kilo: { p3: 8.9, p50: 10.9, p97: 13.5 },
      boy: { p3: 77.2, p50: 82.3, p97: 87.3 },
      basCevresi: { p3: 44.9, p50: 47.4, p97: 49.9 },
    },
  },
  {
    ay: 24,
    etiket: '2 Yaş',
    kiz: {
      kilo: { p3: 9.5, p50: 11.5, p97: 14.4 },
      boy: { p3: 81.1, p50: 86.4, p97: 91.4 },
      basCevresi: { p3: 44.6, p50: 47.2, p97: 49.8 },
    },
    erkek: {
      kilo: { p3: 10.1, p50: 12.1, p97: 15.0 },
      boy: { p3: 82.5, p50: 87.8, p97: 92.9 },
      basCevresi: { p3: 45.7, p50: 48.3, p97: 50.8 },
    },
  },
  {
    ay: 36,
    etiket: '3 Yaş',
    kiz: {
      kilo: { p3: 11.3, p50: 13.8, p97: 17.4 },
      boy: { p3: 89.5, p50: 95.0, p97: 100.8 },
    },
    erkek: {
      kilo: { p3: 11.9, p50: 14.3, p97: 17.9 },
      boy: { p3: 91.1, p50: 96.1, p97: 101.8 },
    },
  },
  {
    ay: 48,
    etiket: '4 Yaş',
    kiz: {
      kilo: { p3: 13.0, p50: 16.1, p97: 20.4 },
      boy: { p3: 96.4, p50: 102.7, p97: 108.9 },
    },
    erkek: {
      kilo: { p3: 13.7, p50: 16.3, p97: 20.6 },
      boy: { p3: 97.9, p50: 103.3, p97: 109.2 },
    },
  },
  {
    ay: 60,
    etiket: '5 Yaş',
    kiz: {
      kilo: { p3: 14.7, p50: 18.2, p97: 23.4 },
      boy: { p3: 103.1, p50: 109.4, p97: 116.0 },
    },
    erkek: {
      kilo: { p3: 15.3, p50: 18.3, p97: 23.2 },
      boy: { p3: 104.0, p50: 110.0, p97: 116.0 },
    },
  },
  {
    ay: 72,
    etiket: '6 Yaş',
    kiz: {
      kilo: { p3: 16.4, p50: 20.2, p97: 26.3 },
      boy: { p3: 108.7, p50: 115.1, p97: 122.0 },
    },
    erkek: {
      kilo: { p3: 17.0, p50: 20.5, p97: 26.2 },
      boy: { p3: 109.6, p50: 116.0, p97: 122.5 },
    },
  },
  {
    ay: 84,
    etiket: '7 Yaş',
    kiz: {
      kilo: { p3: 18.1, p50: 22.4, p97: 29.7 },
      boy: { p3: 114.1, p50: 120.8, p97: 127.9 },
    },
    erkek: {
      kilo: { p3: 18.8, p50: 22.9, p97: 29.6 },
      boy: { p3: 115.0, p50: 121.7, p97: 128.7 },
    },
  },
  {
    ay: 96,
    etiket: '8 Yaş',
    kiz: {
      kilo: { p3: 20.0, p50: 25.0, p97: 33.7 },
      boy: { p3: 119.5, p50: 126.6, p97: 134.0 },
    },
    erkek: {
      kilo: { p3: 20.7, p50: 25.4, p97: 33.4 },
      boy: { p3: 120.3, p50: 127.3, p97: 134.8 },
    },
  },
  {
    ay: 108,
    etiket: '9 Yaş',
    kiz: {
      kilo: { p3: 22.1, p50: 28.2, p97: 38.5 },
      boy: { p3: 125.0, p50: 132.5, p97: 140.3 },
    },
    erkek: {
      kilo: { p3: 22.8, p50: 28.1, p97: 37.7 },
      boy: { p3: 125.4, p50: 132.6, p97: 140.8 },
    },
  },
  {
    ay: 120,
    etiket: '10 Yaş',
    kiz: {
      kilo: { p3: 24.5, p50: 31.9, p97: 44.0 },
      boy: { p3: 130.5, p50: 138.6, p97: 147.1 },
    },
    erkek: {
      kilo: { p3: 25.0, p50: 31.2, p97: 42.5 },
      boy: { p3: 130.5, p50: 137.8, p97: 146.8 },
    },
  },
];

function lineer(a: number, b: number, t: number): number {
  return Number((a + (b - a) * t).toFixed(1));
}

function aralikEnterpole(x: PersentilAralik, y: PersentilAralik, t: number): PersentilAralik {
  return {
    p3: lineer(x.p3, y.p3, t),
    p50: lineer(x.p50, y.p50, t),
    p97: lineer(x.p97, y.p97, t),
  };
}

/** Verilen ay (0..120) için WHO referans değerlerini tam veya lineer enterpolasyonla döndürür. */
export function whoReferansGetir(
  ay: number,
  cinsiyet: Cinsiyet,
): {
  kilo: PersentilAralik;
  boy: PersentilAralik;
  basCevresi?: PersentilAralik;
} {
  const sinirliAy = Math.max(0, Math.min(120, ay));
  const tam = WHO_BUYUME_TABLOSU.find((n) => n.ay === sinirliAy);
  if (tam) return tam[cinsiyet];

  let alt = WHO_BUYUME_TABLOSU[0]!;
  let ust = WHO_BUYUME_TABLOSU[WHO_BUYUME_TABLOSU.length - 1]!;
  for (let i = 0; i < WHO_BUYUME_TABLOSU.length - 1; i++) {
    const a = WHO_BUYUME_TABLOSU[i]!;
    const b = WHO_BUYUME_TABLOSU[i + 1]!;
    if (sinirliAy >= a.ay && sinirliAy <= b.ay) {
      alt = a;
      ust = b;
      break;
    }
  }
  const t = ust.ay === alt.ay ? 0 : (sinirliAy - alt.ay) / (ust.ay - alt.ay);
  const vAlt = alt[cinsiyet];
  const vUst = ust[cinsiyet];
  const sonuc: {
    kilo: PersentilAralik;
    boy: PersentilAralik;
    basCevresi?: PersentilAralik;
  } = {
    kilo: aralikEnterpole(vAlt.kilo, vUst.kilo, t),
    boy: aralikEnterpole(vAlt.boy, vUst.boy, t),
  };
  if (vAlt.basCevresi && vUst.basCevresi) {
    sonuc.basCevresi = aralikEnterpole(vAlt.basCevresi, vUst.basCevresi, t);
  }
  return sonuc;
}

/** Girilen değerin WHO P3–P50–P97 aralığındaki yaklaşık persentil bandını hesaplar. */
export function persentilDegerlendir(deger: number, aralik: PersentilAralik): PersentilSonuc {
  const { p3, p50, p97 } = aralik;

  if (deger < p3) {
    const oran = Math.max(0, 1 - (p3 - deger) / Math.max(0.5, p50 - p3));
    return {
      bant: 'alt',
      etiket: '3. persentilin altı (<P3)',
      yuzdeKonum: Math.round(4 + oran * 8),
      aciklama:
        'WHO alt sınırının altında görünüyor. Tek ölçümden çok büyüme eğrisi önemlidir; çocuk doktoru değerlendirmesi önerilir.',
    };
  }

  if (deger > p97) {
    const asim = Math.min(1, (deger - p97) / Math.max(0.5, p97 - p50));
    return {
      bant: 'ust',
      etiket: '97. persentilin üstü (>P97)',
      yuzdeKonum: Math.round(88 + asim * 9),
      aciklama:
        'WHO üst sınırının üzerinde. Aile genetik yapısı da etkili olabilir; boy-kilo oranı ve eğri takibi için doktorunuzla paylaşın.',
    };
  }

  if (deger <= p50) {
    const t = (deger - p3) / Math.max(0.1, p50 - p3); // 0..1
    const konum = Math.round(14 + t * 36); // 14..50
    if (t < 0.35) {
      return {
        bant: 'dusuk-normal',
        etiket: 'Normal aralık (P3–P25)',
        yuzdeKonum: konum,
        aciklama:
          'Sağlıklı normal aralıkta, alt-orta bantta. Çocuk kendi büyüme eğrisini düzenli takip ediyorsa genellikle normaldir.',
      };
    }
    return {
      bant: 'orta',
      etiket: 'Ortalama bant (P25–P50)',
      yuzdeKonum: konum,
      aciklama: 'WHO ortalamasına (50. persentil) oldukça yakın, dengeli ve sağlıklı büyüme bandı.',
    };
  }

  const t = (deger - p50) / Math.max(0.1, p97 - p50); // 0..1
  const konum = Math.round(50 + t * 36); // 50..86
  if (t < 0.65) {
    return {
      bant: 'orta',
      etiket: 'Ortalama bant (P50–P75)',
      yuzdeKonum: konum,
      aciklama: 'WHO ortalamasına yakın, sağlıklı ve dengeli büyüme aralığı.',
    };
  }
  return {
    bant: 'ust-normal',
    etiket: 'Normal aralık (P75–P97)',
    yuzdeKonum: konum,
    aciklama:
      'Sağlıklı normal aralığın üst bandında. Boy ile kilonun birbiriyle orantılı ilerlemesi önemlidir.',
  };
}

export const KIZ_ERKEK_FARKLARI: Array<{
  donem: string;
  ozet: string;
}> = [
  {
    donem: '0–12 Ay (İlk Yıl)',
    ozet: 'Erkek bebekler doğumda ve ilk yılda ortalama 0,1–0,7 kg daha ağır ve 1–1,7 cm daha uzundur; ancak gelişim basamakları (oturma, emekleme, yürüme) ikisinde de aynı pencerede ilerler.',
  },
  {
    donem: '1–5 Yaş (Erken Çocukluk)',
    ozet: 'Boy ve kilo farkı oldukça daralır. Kız çocuklarında ilk kelimeler ve ince motor beceriler ortalama birkaç ay erken görülebilir; erkek çocuklarda kaba motor enerji sık gözlenir ancak bireysel fark cinsiyet farkından büyüktür.',
  },
  {
    donem: '6–8 Yaş (İlkokul İlk Yıllar)',
    ozet: 'Kız ve erkek çocuklar neredeyse aynı boy ve kilo hızıyla büyür (yılda ~5–6 cm boy, ~2–3 kg kilo). Süt dişleri dökülmeye, 6 yaş kalıcı azı dişleri çıkmaya başlar.',
  },
  {
    donem: '9–10 Yaş (Ön Ergenlik)',
    ozet: 'Kız çocukları ergenlik büyüme atağına erkeklerden ortalama 1–2 yıl daha erken girdiği için 9–10 yaş civarında WHO ortalamasında erkekleri yakalayıp hafifçe geçebilirler.',
  },
];
