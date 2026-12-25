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
}

const UYANIS_SECENEKLERI = ['06:30', '07:00', '07:30', '08:00', '08:30'] as const;

export function UykuBeslenmeSekme({ seciliAy }: Props): JSX.Element {
  const [altBolum, setAltBolum] = useState<'uyku' | 'guvenli' | 'beslenme' | 'saklama'>('uyku');
  const [seciliUykuId, setSeciliUykuId] = useState<string>(() => ayaGoreUykuEvresiId(seciliAy));
  const [uyanisSaati, setUyanisSaati] = useState<string>('07:00');
  const [seciliBeslenmeId, setSeciliBeslenmeId] = useState<string>('0-6-ay');

  const aktifUyku = UYKU_EVRELERI.find((u) => u.id === seciliUykuId) ?? UYKU_EVRELERI[1]!;
  const cizelge = gunlukUykuCizelgesiOlustur(aktifUyku.id, uyanisSaati);
  const aktifBeslenme =
    BESLENME_EVRELERI.find((b) => b.id === seciliBeslenmeId) ?? BESLENME_EVRELERI[0]!;

  return (
    <div class="bolum">
      {/* 4 Net Alt-Sekme — Her biri tek ekran */}
      <div class="alt-sekmeler" role="tablist" aria-label="Uyku ve beslenme sekmeleri">
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'uyku'}
          class={altBolum === 'uyku' ? 'aktif' : ''}
          onClick={() => setAltBolum('uyku')}
        >
          Uyku Saatleri
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'guvenli'}
          class={altBolum === 'guvenli' ? 'aktif' : ''}
          onClick={() => setAltBolum('guvenli')}
        >
          Süreler &amp; Güvenlik
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'beslenme'}
          class={altBolum === 'beslenme' ? 'aktif' : ''}
          onClick={() => setAltBolum('beslenme')}
        >
          Emzirme &amp; Yemek
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'saklama'}
          class={altBolum === 'saklama' ? 'aktif' : ''}
          onClick={() => setAltBolum('saklama')}
        >
          Süt &amp; Kesim
        </button>
      </div>

      {/* 1. UYKU SAATLERİ */}
      {altBolum === 'uyku' && (
        <>
          <section class="filtre-panel">
            <div>
              <p class="kucuk-etiket">Yaş Dönemi</p>
              <div class="filtre-izgara">
                {UYKU_EVRELERI.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    class={`filtre-btn ${u.id === aktifUyku.id ? 'aktif' : ''}`}
                    onClick={() => setSeciliUykuId(u.id)}
                  >
                    {u.yasEtiket.split('(')[0]?.trim()}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p class="kucuk-etiket">Sabah Uyanış Saati</p>
              <div class="filtre-izgara">
                {UYANIS_SECENEKLERI.map((saat) => (
                  <button
                    key={saat}
                    type="button"
                    class={`filtre-btn alt rakam ${uyanisSaati === saat ? 'aktif' : ''}`}
                    onClick={() => setUyanisSaati(saat)}
                  >
                    {saat}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section class="kart kart-ozet">
            <div class="kart-baslik">
              <h2>{aktifUyku.yasEtiket} · Örnek Günlük Uyku Akışı</h2>
              <span class="rozet rakam">
                {aktifUyku.toplamSaatMin}–{aktifUyku.toplamSaatMax} saat / gün
              </span>
            </div>

            <div class="zaman-cizelge">
              {cizelge.map((adim, idx) => (
                <div key={`${adim.saat}-${idx}`} class={`zaman-satir ${adim.tur}`}>
                  <span class="zaman-saat rakam">{adim.saat}</span>
                  <div>
                    <strong>{adim.baslik}</strong>
                    <p class="soluk" style={{ fontSize: '13.5px' }}>
                      {adim.detay}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <ul class="liste">
              {aktifUyku.ipuclari.map((ipucu) => (
                <li key={ipucu}>{ipucu}</li>
              ))}
            </ul>
          </section>
        </>
      )}

      {/* 2. 0–10 YAŞ UYKU SÜRELERİ & GÜVENLİ UYKU */}
      {altBolum === 'guvenli' && (
        <div class="iki-sutun">
          <section class="kart kart-ozet">
            <h2>0–10 Yaş Toplam Uyku İhtiyacı</h2>
            <div class="uyku-bar-liste">
              {UYKU_EVRELERI.map((u) => {
                const ort = (u.toplamSaatMin + u.toplamSaatMax) / 2;
                const yuzde = Math.round((ort / 17) * 100);
                return (
                  <div key={u.id} class="uyku-bar-satir">
                    <div class="uyku-bar-ust">
                      <span>{u.yasEtiket.split('(')[0]?.trim()}</span>
                      <span class="rakam" style={{ color: 'var(--ana-yazi)' }}>
                        {u.toplamSaatMin}–{u.toplamSaatMax} saat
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

          <article class="kart kart-sicak">
            <h2>Güvenli Uyku Altın Kuralları (İlk 1 Yaş)</h2>
            <ul class="liste sicak">
              {GUVENLI_UYKU_KURALLARI.map((kural) => (
                <li key={kural}>{kural}</li>
              ))}
            </ul>
          </article>
        </div>
      )}

      {/* 3. EMZİRME & YEMEK EVRELERİ */}
      {altBolum === 'beslenme' && (
        <>
          <section class="filtre-panel">
            <p class="kucuk-etiket">Beslenme Dönemi</p>
            <div class="filtre-izgara">
              {BESLENME_EVRELERI.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  class={`filtre-btn ${b.id === aktifBeslenme.id ? 'aktif' : ''}`}
                  onClick={() => setSeciliBeslenmeId(b.id)}
                >
                  {b.yasEtiket.split('(')[0]?.trim()}
                </button>
              ))}
            </div>
          </section>

          <section class="kart kart-ozet">
            <div class="kart-baslik">
              <h2>{aktifBeslenme.baslik}</h2>
              <span class="rozet">{aktifBeslenme.yasEtiket}</span>
            </div>

            <div class="iki-sutun">
              <div class="metrik-kutu">
                <span class="metrik-etiket">Öğün &amp; Süt</span>
                <p style={{ fontSize: '14px' }}>{aktifBeslenme.ogunSikligi}</p>
                <p class="soluk" style={{ fontSize: '13.5px' }}>
                  {aktifBeslenme.sutMiktari}
                </p>
              </div>
              <div class="metrik-kutu">
                <span class="metrik-etiket">Kıvam &amp; Su</span>
                <p style={{ fontSize: '14px' }}>{aktifBeslenme.kivam}</p>
                <p class="soluk" style={{ fontSize: '13.5px' }}>
                  {aktifBeslenme.suOnerisi}
                </p>
              </div>
            </div>

            <div class="iki-sutun">
              <div>
                <h3 style={{ marginBottom: '8px' }}>Örnek Besinler</h3>
                <ul class="liste">
                  {aktifBeslenme.ornekBesinler.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 style={{ marginBottom: '8px' }}>Pratik İpuçları</h3>
                <ul class="liste">
                  {aktifBeslenme.ipuclari.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <article class="kart kart-uyari">
            <h3>Yasak &amp; Boğulma Riskli Besinler</h3>
            <ul class="liste uyari">
              {aktifBeslenme.yasakVeDikkat.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </article>
        </>
      )}

      {/* 4. ANNE SÜTÜ SAKLAMA & GÜVENLİ KESİM */}
      {altBolum === 'saklama' && (
        <>
          <section class="kart kart-ozet">
            <div class="kart-baslik">
              <h2>Anne Sütü Saklama Süreleri (4–4–6 Kuralı)</h2>
              <span class="rozet basari">AAP / CDC</span>
            </div>
            <div class="metrik-izgara">
              {ANNE_SUTU_SAKLAMA.map((s) => (
                <div key={s.ortam} class="metrik-kutu" style={{ gap: '4px' }}>
                  <span class="metrik-etiket">{s.ortam}</span>
                  <span class="metrik-deger rakam" style={{ fontSize: '15.5px', color: 'var(--ana-yazi)' }}>
                    {s.tazeSut}
                  </span>
                  <span class="metrik-alt">{s.sicaklik}</span>
                  <span class="metrik-alt">Çözülmüş: {s.cozulmusSut}</span>
                </div>
              ))}
            </div>
          </section>

          <section class="kart">
            <h3>Güvenli Kesim &amp; Sunum (6–12 Ay)</h3>
            <div class="iki-sutun">
              {GUVENLI_GIDA_SUNUM.map((g) => (
                <div key={g.id} class="atak-kart" style={{ gap: '5px' }}>
                  <div class="kart-baslik">
                    <strong>{g.ad}</strong>
                    {g.alerjenMi && <span class="rozet sicak">Alerjen</span>}
                  </div>
                  <p style={{ fontSize: '13.5px' }}>
                    <strong>6–8 Ay:</strong> <span class="soluk">{g.altiSekizAy}</span>
                  </p>
                  <p style={{ fontSize: '13.5px' }}>
                    <strong>9–12 Ay:</strong> <span class="soluk">{g.dokuzOnikiAy}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          <details class="sss-kutu">
            <summary>8 Temel Alerjen Listesi (6. Aydan İtibaren, Tek Tek &amp; Gündüz)</summary>
            <div class="atak-izgara" style={{ marginTop: '12px' }}>
              {TEMEL_ALERJENLER.map((a) => (
                <div key={a.id} class="atak-kart" style={{ background: 'var(--yuz)' }}>
                  <strong>{a.ad}</strong>
                  <span class="soluk" style={{ fontSize: '12.5px' }}>
                    {a.ipucu}
                  </span>
                </div>
              ))}
            </div>
          </details>
        </>
      )}
    </div>
  );
}
