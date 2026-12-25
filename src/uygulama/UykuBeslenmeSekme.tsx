import { useState } from 'preact/hooks';
import type { JSX } from 'preact';
import {
  BESLENME_EVRELERI,
  GUVENLI_UYKU_KURALLARI,
  UYKU_EVRELERI,
  gunlukUykuCizelgesiOlustur,
} from '../veri/uykuBeslenme';
import {
  ANNE_SUTU_SAKLAMA,
  GUVENLI_GIDA_SUNUM,
  TEMEL_ALERJENLER,
} from '../veri/ekBilgiler';
import { ayaGoreUykuEvresiId } from '../lib/yardimcilar';

interface Props {
  seciliAy: number;
  baslangicAltBolum?: 'uyku' | 'beslenme';
}

const UYANIS_SECENEKLERI = ['06:30', '07:00', '07:30', '08:00', '08:30'] as const;

export function UykuBeslenmeSekme({
  seciliAy,
  baslangicAltBolum = 'uyku',
}: Props): JSX.Element {
  const [altBolum, setAltBolum] = useState<'uyku' | 'beslenme'>(baslangicAltBolum);
  const [seciliUykuId, setSeciliUykuId] = useState<string>(() => ayaGoreUykuEvresiId(seciliAy));
  const [uyanisSaati, setUyanisSaati] = useState<string>('07:00');
  const [seciliBeslenmeId, setSeciliBeslenmeId] = useState<string>('0-6-ay');

  const aktifUyku = UYKU_EVRELERI.find((u) => u.id === seciliUykuId) ?? UYKU_EVRELERI[1]!;
  const cizelge = gunlukUykuCizelgesiOlustur(aktifUyku.id, uyanisSaati);
  const aktifBeslenme =
    BESLENME_EVRELERI.find((b) => b.id === seciliBeslenmeId) ?? BESLENME_EVRELERI[0]!;

  return (
    <div class="bolum">
      {/* Üst Alt-Sekme Seçici */}
      <div class="ikili-secici" role="tablist" aria-label="Uyku ve beslenme seçimi">
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'uyku'}
          class={altBolum === 'uyku' ? 'aktif' : ''}
          onClick={() => setAltBolum('uyku')}
        >
          Uyku &amp; Günlük Saatler
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'beslenme'}
          class={altBolum === 'beslenme' ? 'aktif' : ''}
          onClick={() => setAltBolum('beslenme')}
        >
          Emzirme &amp; Yemek Evreleri
        </button>
      </div>

      {altBolum === 'uyku' ? (
        <>
          {/* Günlük Uyku Zamanları Rehberi (Tamamen Tıklamalı — Input Yok) */}
          <section class="kart">
            <div class="kart-baslik">
              <div>
                <h2>Yaşa Göre Günlük Uyku Saatleri (0–10 Yaş)</h2>
                <p class="soluk" style={{ fontSize: '13.5px' }}>
                  Yaş grubunu ve örnek sabah uyanış saatini seçerek ideal gündüz uykusu ve gece
                  yatış ritmini inceleyin.
                </p>
              </div>
              <span class="rozet">AAP / NSF Rehberi</span>
            </div>

            <div>
              <p class="kucuk-etiket">Yaş Dönemi</p>
              <div class="hap-serit" aria-label="Uyku yaş dönemi seçimi">
                {UYKU_EVRELERI.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    class={`hap ${u.id === aktifUyku.id ? 'aktif' : ''}`}
                    onClick={() => setSeciliUykuId(u.id)}
                  >
                    {u.yasEtiket}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p class="kucuk-etiket">Örnek Sabah Uyanış Saati</p>
              <div class="hap-serit" aria-label="Örnek sabah uyanış saati">
                {UYANIS_SECENEKLERI.map((saat) => (
                  <button
                    key={saat}
                    type="button"
                    class={`hap ikincil rakam ${uyanisSaati === saat ? 'aktif' : ''}`}
                    onClick={() => setUyanisSaati(saat)}
                  >
                    {saat}
                  </button>
                ))}
              </div>
            </div>

            <div class="metrik-izgara">
              <div class="metrik-kutu">
                <span class="metrik-etiket">24 Saat Toplam</span>
                <span class="metrik-deger rakam">
                  {aktifUyku.toplamSaatMin}–{aktifUyku.toplamSaatMax} saat
                </span>
              </div>
              <div class="metrik-kutu">
                <span class="metrik-etiket">Gece Uykusu</span>
                <span class="metrik-deger rakam" style={{ fontSize: '15px' }}>
                  {aktifUyku.geceSaat}
                </span>
              </div>
              <div class="metrik-kutu">
                <span class="metrik-etiket">Gündüz Uykusu</span>
                <span class="metrik-deger rakam" style={{ fontSize: '15px' }}>
                  {aktifUyku.gunduzSaat}
                </span>
              </div>
              <div class="metrik-kutu">
                <span class="metrik-etiket">Uyku Sayısı</span>
                <span class="metrik-deger" style={{ fontSize: '14.5px' }}>
                  {aktifUyku.gunduzUykuSayisi}
                </span>
              </div>
            </div>

            <div>
              <h3 style={{ marginBottom: '10px' }}>Örnek Günlük Akış ({uyanisSaati} Uyanışlı)</h3>
              <div class="zaman-cizelge">
                {cizelge.map((adim, idx) => (
                  <div key={`${adim.saat}-${idx}`} class={`zaman-satir ${adim.tur}`}>
                    <span class="zaman-saat rakam">{adim.saat}</span>
                    <div>
                      <strong>{adim.baslik}</strong>
                      <p class="soluk" style={{ fontSize: '13px', marginTop: '2px' }}>
                        {adim.detay}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 style={{ marginBottom: '8px' }}>Bu Dönem İçin Uyku İpuçları</h3>
              <ul class="liste">
                {aktifUyku.ipuclari.map((ipucu) => (
                  <li key={ipucu}>{ipucu}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* 0–10 Yaş Uyku Süreleri Görsel Karşılaştırma */}
          <section class="kart">
            <div class="kart-baslik">
              <h3>Yaşa Göre 24 Saatlik Uyku İhtiyacı</h3>
              <span class="rozet">0 Ay → 10 Yaş</span>
            </div>
            <div class="uyku-bar-liste">
              {UYKU_EVRELERI.map((u) => {
                const ort = (u.toplamSaatMin + u.toplamSaatMax) / 2;
                const yuzde = Math.round((ort / 17) * 100);
                return (
                  <div key={u.id} class="uyku-bar-satir">
                    <div class="uyku-bar-ust">
                      <span>{u.yasEtiket}</span>
                      <span class="rakam" style={{ color: 'var(--ana-yazi)' }}>
                        {u.toplamSaatMin}–{u.toplamSaatMax} saat · {u.gunduzUykuSayisi.split('(')[0]}
                      </span>
                    </div>
                    <div class="uyku-bar-iz">
                      <div class="uyku-bar-dolgu" style={{ width: `${yuzde}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Güvenli Uyku Kuralları */}
          <section class="kart kart-sicak">
            <div class="kart-baslik">
              <h3>Güvenli Uyku Altın Kuralları (İlk 1 Yaş)</h3>
              <span class="rozet sicak">Hayati Güvenlik</span>
            </div>
            <ul class="liste sicak">
              {GUVENLI_UYKU_KURALLARI.map((kural) => (
                <li key={kural}>{kural}</li>
              ))}
            </ul>
          </section>
        </>
      ) : (
        <>
          {/* Emzirme & Beslenme Evreleri */}
          <section class="kart">
            <div class="kart-baslik">
              <div>
                <h2>Emzirme, Ek Gıda &amp; Beslenme Evreleri</h2>
                <p class="soluk" style={{ fontSize: '13.5px' }}>
                  Doğumdan 10 yaşına kadar öğün sıklığı, kıvam geçişleri, su miktarı ve yasak
                  besinler.
                </p>
              </div>
              <span class="rozet">WHO &amp; AAP</span>
            </div>

            <div class="hap-serit" role="tablist" aria-label="Beslenme dönemleri">
              {BESLENME_EVRELERI.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  role="tab"
                  aria-selected={b.id === aktifBeslenme.id}
                  class={`hap ${b.id === aktifBeslenme.id ? 'aktif' : ''}`}
                  onClick={() => setSeciliBeslenmeId(b.id)}
                >
                  {b.yasEtiket}
                </button>
              ))}
            </div>

            <div
              class="kart-vurgu"
              style={{ borderRadius: '16px', padding: '16px', display: 'grid', gap: '10px' }}
            >
              <div>
                <span class="rozet beyaz">{aktifBeslenme.yasEtiket}</span>
                <h3 style={{ marginTop: '6px', fontSize: '20px' }}>{aktifBeslenme.baslik}</h3>
              </div>
              <div class="metrik-izgara">
                <div class="metrik-kutu">
                  <span class="metrik-etiket">Öğün Sıklığı</span>
                  <span class="metrik-alt" style={{ opacity: 1, fontWeight: 600 }}>
                    {aktifBeslenme.ogunSikligi}
                  </span>
                </div>
                <div class="metrik-kutu">
                  <span class="metrik-etiket">Süt / Mama</span>
                  <span class="metrik-alt" style={{ opacity: 1, fontWeight: 600 }}>
                    {aktifBeslenme.sutMiktari}
                  </span>
                </div>
                <div class="metrik-kutu">
                  <span class="metrik-etiket">Kıvam</span>
                  <span class="metrik-alt" style={{ opacity: 1, fontWeight: 600 }}>
                    {aktifBeslenme.kivam}
                  </span>
                </div>
                <div class="metrik-kutu">
                  <span class="metrik-etiket">Su Tüketimi</span>
                  <span class="metrik-alt" style={{ opacity: 1, fontWeight: 600 }}>
                    {aktifBeslenme.suOnerisi}
                  </span>
                </div>
              </div>
            </div>

            <div class="iki-sutun">
              <div class="kart" style={{ boxShadow: 'none' }}>
                <h3>Örnek Besinler &amp; Menü Fikirleri</h3>
                <ul class="liste">
                  {aktifBeslenme.ornekBesinler.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>

              <div class="kart" style={{ boxShadow: 'none' }}>
                <h3>Ebeveyn İpuçları (Püre &amp; BLW)</h3>
                <ul class="liste">
                  {aktifBeslenme.ipuclari.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div class="kart kart-uyari" style={{ boxShadow: 'none' }}>
              <div class="kart-baslik">
                <h3>Yasak &amp; Boğulma Riskli Besinler</h3>
                <span class="rozet uyari">Önemli Uyarı</span>
              </div>
              <ul class="liste uyari">
                {aktifBeslenme.yasakVeDikkat.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Anne Sütü Saklama Kuralları (AAP / CDC 4-4-6 Kuralı) */}
          <section class="kart">
            <div class="kart-baslik">
              <div>
                <h3>Anne Sütü Saklama Süreleri (4–4–6 Kuralı)</h3>
                <p class="soluk" style={{ fontSize: '13px' }}>
                  AAP ve CDC kılavuzlarına göre sağılmış ve çözülmüş anne sütü için en güvenli
                  süreler.
                </p>
              </div>
              <span class="rozet basari">AAP / CDC</span>
            </div>
            <div class="metrik-izgara">
              {ANNE_SUTU_SAKLAMA.map((s) => (
                <div key={s.ortam} class="metrik-kutu" style={{ gap: '6px' }}>
                  <span class="metrik-etiket">{s.ortam}</span>
                  <span class="metrik-deger rakam" style={{ fontSize: '15.5px', color: 'var(--ana-yazi)' }}>
                    {s.tazeSut}
                  </span>
                  <span class="metrik-alt">
                    <strong>Sıcaklık:</strong> {s.sicaklik}
                  </span>
                  <span class="metrik-alt">
                    <strong>Çözülmüş:</strong> {s.cozulmusSut}
                  </span>
                  <span class="soluk" style={{ fontSize: '12px' }}>
                    {s.not}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Güvenli Kesim & Sunum Rehberi (Solid Starts Yaklaşımı) */}
          <section class="kart">
            <div class="kart-baslik">
              <div>
                <h3>Ek Gıdada Güvenli Kesim &amp; Sunum Rehberi</h3>
                <p class="soluk" style={{ fontSize: '13px' }}>
                  Boğulma riskini önlemek için kritik besinlerin 6–8 ay ve 9–12 ay sunum şekilleri.
                </p>
              </div>
              <span class="rozet sicak">BLW &amp; Püre</span>
            </div>
            <div class="iki-sutun">
              {GUVENLI_GIDA_SUNUM.map((g) => (
                <div
                  key={g.id}
                  style={{
                    background: 'var(--yuz2)',
                    padding: '13px',
                    borderRadius: '14px',
                    display: 'grid',
                    gap: '6px',
                  }}
                >
                  <div class="kart-baslik">
                    <strong>{g.ad}</strong>
                    <span class={`rozet ${g.alerjenMi ? 'sicak' : ''}`}>
                      {g.alerjenMi ? `${g.baslangic} · Alerjen` : g.baslangic}
                    </span>
                  </div>
                  <p style={{ fontSize: '13px' }}>
                    <strong>6–8 Ay:</strong> <span class="soluk">{g.altiSekizAy}</span>
                  </p>
                  <p style={{ fontSize: '13px' }}>
                    <strong>9–12 Ay:</strong> <span class="soluk">{g.dokuzOnikiAy}</span>
                  </p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '4px' }}>
              <h4 style={{ fontSize: '14.5px', marginBottom: '8px' }}>
                Erken Tanıştırılması Önerilen 8 Temel Alerjen (6. Aydan İtibaren, Tek Tek &amp;
                Gündüz)
              </h4>
              <div class="atak-izgara">
                {TEMEL_ALERJENLER.map((a) => (
                  <div key={a.id} class="atak-kart">
                    <strong style={{ fontSize: '13.5px' }}>{a.ad}</strong>
                    <span class="soluk" style={{ fontSize: '12px' }}>
                      {a.ipucu}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
