import { describe, expect, it } from 'vitest';
import {
  ayaGoreDonemBul,
  ayaGoreUykuEvresiId,
  ayiMetneCevir,
  dogumTarihindenAy,
  rehberdeAra,
} from './yardimcilar';
import { persentilDegerlendir, whoReferansGetir } from '../veri/buyume';
import { gunlukUykuCizelgesiOlustur } from '../veri/uykuBeslenme';
import { GELISIM_DONEMLERI } from '../veri/donemler';
import { SUT_DISLERI } from '../veri/disSaglik';
import {
  ANNE_SUTU_SAKLAMA,
  ATES_REHBERI,
  BEZ_MERDIVENI,
  BUYUME_ATAK_TAKVIMI,
  GECE_SSS,
  GUVENLI_GIDA_SUNUM,
  KAKA_RENK_REHBERI,
  TOG_GIYDIRME_REHBERI,
  YENIDOGAN_MIDE_BOYUTU,
} from '../veri/ekBilgiler';
import {
  ACLIK_ISARETLERI,
  AGLAMA_EGRISI,
  BOGULMA_ILK_YARDIM,
  ELLYN_SATTER_BESLENME,
  HARVARD_SERVE_RETURN,
  SESLERE_GORE_AGLAMA,
  YAS_KRIZLERI,
} from '../veri/krizVeIlkYardim';

describe('Büyüme Rehberi veri ve hesaplama motoru', () => {
  it('doğum tarihinden tam ay sayısını doğru hesaplar', () => {
    const bugun = new Date(2026, 11, 26); // 26 Aralık 2026
    expect(dogumTarihindenAy('2026-09-26', bugun)).toBe(3);
    expect(dogumTarihindenAy('2026-02-26', bugun)).toBe(10);
    expect(dogumTarihindenAy('2016-12-26', bugun)).toBe(120);
    expect(dogumTarihindenAy('', bugun)).toBeNull();
  });

  it('ay sayısını Türkçe okunaklı metne çevirir', () => {
    expect(ayiMetneCevir(0)).toBe('Yenidoğan (0 aylık)');
    expect(ayiMetneCevir(3)).toBe('3 aylık');
    expect(ayiMetneCevir(10)).toBe('10 aylık');
    expect(ayiMetneCevir(24)).toBe('2 yaşında');
    expect(ayiMetneCevir(30)).toBe('2 yaş 6 aylık');
    expect(ayiMetneCevir(120)).toBe('10 yaşında');
  });

  it('0 ile 120 ay arasındaki her ay için dönem ve uyku evresi bulur', () => {
    for (let ay = 0; ay <= 120; ay++) {
      const donem = ayaGoreDonemBul(ay);
      expect(donem.minAy).toBeLessThanOrEqual(ay);
      expect(donem.maxAy).toBeGreaterThanOrEqual(ay);
      expect(ayaGoreUykuEvresiId(ay)).toBeTruthy();
    }
    expect(GELISIM_DONEMLERI.some((d) => d.id === '3-ay')).toBe(true);
    expect(GELISIM_DONEMLERI.some((d) => d.id === '10-ay')).toBe(true);
    expect(GELISIM_DONEMLERI.some((d) => d.id === '8-10-yas')).toBe(true);
  });

  it('WHO kız ve erkek referanslarını tam ve enterpole olarak döndürür', () => {
    const kiz3 = whoReferansGetir(3, 'kiz');
    const erkek3 = whoReferansGetir(3, 'erkek');
    expect(kiz3.kilo.p50).toBe(5.8);
    expect(erkek3.kilo.p50).toBe(6.4);
    expect(kiz3.boy.p50).toBe(59.8);
    expect(erkek3.boy.p50).toBe(61.4);

    // 10 yaş kontrolü
    const kiz10 = whoReferansGetir(120, 'kiz');
    const erkek10 = whoReferansGetir(120, 'erkek');
    expect(kiz10.boy.p50).toBe(138.6);
    expect(erkek10.boy.p50).toBe(137.8);

    // Ara ay enterpolasyonu (örn. 30 ay)
    const erkek30 = whoReferansGetir(30, 'erkek');
    expect(erkek30.kilo.p50).toBeGreaterThan(12.1);
    expect(erkek30.kilo.p50).toBeLessThan(14.3);
  });

  it('persentil değerlendirmesi tüm bantları doğru sınıflandırır', () => {
    const aralik = { p3: 5.0, p50: 7.0, p97: 9.0 };
    expect(persentilDegerlendir(4.5, aralik).bant).toBe('alt');
    expect(persentilDegerlendir(5.4, aralik).bant).toBe('dusuk-normal');
    expect(persentilDegerlendir(7.0, aralik).bant).toBe('orta');
    expect(persentilDegerlendir(8.6, aralik).bant).toBe('ust-normal');
    expect(persentilDegerlendir(9.5, aralik).bant).toBe('ust');
  });

  it('günlük uyku çizelgesini uyanış saatine göre üretir', () => {
    const cizelge10Ay = gunlukUykuCizelgesiOlustur('9-12-ay', '07:00');
    expect(cizelge10Ay[0]?.saat).toBe('07:00');
    expect(cizelge10Ay.filter((a) => a.tur === 'uyku').length).toBe(2);
    expect(cizelge10Ay[cizelge10Ay.length - 1]?.tur).toBe('gece');
  });

  it('20 adet süt dişini eksiksiz içerir ve ek klinik modüller doludur', () => {
    expect(SUT_DISLERI.length).toBe(20);
    expect(ANNE_SUTU_SAKLAMA.length).toBe(4);
    expect(GUVENLI_GIDA_SUNUM.length).toBeGreaterThanOrEqual(6);
    expect(KAKA_RENK_REHBERI.some((k) => k.durum === 'acil')).toBe(true);
    expect(BUYUME_ATAK_TAKVIMI.length).toBe(8);
    expect(GECE_SSS.length).toBeGreaterThanOrEqual(5);
    expect(TOG_GIYDIRME_REHBERI.length).toBe(4);
    expect(YENIDOGAN_MIDE_BOYUTU.length).toBe(4);
    expect(BEZ_MERDIVENI.length).toBe(4);
    expect(ATES_REHBERI.length).toBe(3);
    expect(AGLAMA_EGRISI.length).toBe(8);
    expect(ACLIK_ISARETLERI.length).toBe(3);
    expect(SESLERE_GORE_AGLAMA.length).toBe(5);
    expect(YAS_KRIZLERI.length).toBe(9);
    expect(BOGULMA_ILK_YARDIM.birYasAlti.length).toBe(4);
    expect(HARVARD_SERVE_RETURN.length).toBe(5);
    expect(ELLYN_SATTER_BESLENME.length).toBe(3);
    expect(rehberdeAra('gaz').length).toBeGreaterThan(0);
    expect(rehberdeAra('10. ay').length).toBeGreaterThan(0);
    expect(rehberdeAra('bal').length).toBeGreaterThan(0);
  });
});
