import { useState } from 'preact/hooks';
import type { JSX } from 'preact';
import {
  BESLENME_EVRELERI,
  GUVENLI_UYKU_KURALLARI,
  UYKU_EVRELERI,
  gunlukUykuCizelgesiOlustur,
} from '../veri/uykuBeslenme';
import { ANNE_SUTU_SAKLAMA, GUVENLI_GIDA_SUNUM, TEMEL_ALERJENLER } from '../veri/ekBilgiler';
import { ayaGoreUykuEvresiId } from '../lib/yardimcilar';
import { MaddeListesi } from './MaddeListesi';
import {
  DamlaIkon,
  KaseIkon,
  KontrolIkon,
  UyariKalkanIkon,
  UykuIkon,
  YildizIkon,
} from './Simgeler';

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
      {/* Editorial Alt Çizgili İç Sekmeler */}
      <div class="ic-sekmeler" role="tablist" aria-label="Uyku ve beslenme sekmeleri">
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
          Anne Sütü &amp; Kesim
        </button>
      </div>

      {/* 1. UYKU SAATLERİ */}
      {altBolum === 'uyku' && (
        <>
          <section class="filtre-blok">
            <div class="filtre-satir">
              <span class="filtre-etiket">Yaş:</span>
              {UYKU_EVRELERI.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  class={`ay-btn ${u.id === aktifUyku.id ? 'aktif' : ''}`}
                  onClick={() => setSeciliUykuId(u.id)}
                >
                  {u.yasEtiket.split('(')[0]?.trim()}
                </button>
              ))}
            </div>

            <div class="filtre-satir">
              <span class="filtre-etiket">Uyanış:</span>
              {UYANIS_SECENEKLERI.map((saat) => (
                <button
                  key={saat}
                  type="button"
                  class={`ay-btn rakam ${uyanisSaati === saat ? 'aktif' : ''}`}
                  onClick={() => setUyanisSaati(saat)}
                >
                  {saat}
                </button>
              ))}
            </div>
          </section>

          <section class="kart kart-ozet">
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet mor">
                  <UykuIkon />
                </span>
                <h2>{aktifUyku.yasEtiket} · Günlük Uyku Akışı</h2>
              </div>
              <span class="rozet rakam">
                {aktifUyku.toplamSaatMin}–{aktifUyku.toplamSaatMax} saat / gün
              </span>
            </div>

            <div class="akis-liste">
              {cizelge.map((adim, idx) => (
                <div key={`${adim.saat}-${idx}`} class={`akis-satir ${adim.tur}`}>
                  <span class="akis-nokta" aria-hidden="true" />
                  <span class="akis-saat rakam">{adim.saat}</span>
                  <div>
                    <strong>{adim.baslik}</strong>
                    <p class="soluk" style={{ fontSize: '13.5px' }}>
                      {adim.detay}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <MaddeListesi maddeler={aktifUyku.ipuclari} numarali={false} />
          </section>
        </>
      )}

      {/* 2. 0–10 YAŞ UYKU SÜRELERİ & GÜVENLİ UYKU */}
      {altBolum === 'guvenli' && (
        <div class="iki-sutun">
          <section class="kart kart-ozet">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet mor">
                <UykuIkon />
              </span>
              <h2>0–10 Yaş Uyku İhtiyacı</h2>
            </div>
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
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet sicak">
                <UyariKalkanIkon />
              </span>
              <h2>Güvenli Uyku Kuralları (İlk 1 Yaş)</h2>
            </div>
            <MaddeListesi maddeler={GUVENLI_UYKU_KURALLARI} ton="sicak" />
          </article>
        </div>
      )}

      {/* 3. EMZİRME & YEMEK EVRELERİ */}
      {altBolum === 'beslenme' && (
        <>
          <div class="filtre-satir">
            <span class="filtre-etiket">Dönem:</span>
            {BESLENME_EVRELERI.map((b) => (
              <button
                key={b.id}
                type="button"
                class={`ay-btn ${b.id === aktifBeslenme.id ? 'aktif' : ''}`}
                onClick={() => setSeciliBeslenmeId(b.id)}
              >
                {b.yasEtiket.split('(')[0]?.trim()}
              </button>
            ))}
          </div>

          <section class="kart kart-ozet">
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet">
                  <KaseIkon />
                </span>
                <h2>{aktifBeslenme.baslik}</h2>
              </div>
              <span class="rozet">{aktifBeslenme.yasEtiket}</span>
            </div>

            <div class="iki-sutun">
              <div class="mini-kart">
                <span class="metrik-etiket">Öğün &amp; Süt</span>
                <p style={{ fontSize: '14px' }}>{aktifBeslenme.ogunSikligi}</p>
                <p class="soluk" style={{ fontSize: '13.5px' }}>
                  {aktifBeslenme.sutMiktari}
                </p>
              </div>
              <div class="mini-kart">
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
                <MaddeListesi maddeler={aktifBeslenme.ornekBesinler} numarali={false} />
              </div>
              <div>
                <h3 style={{ marginBottom: '8px' }}>Pratik İpuçları</h3>
                <MaddeListesi maddeler={aktifBeslenme.ipuclari} numarali={false} />
              </div>
            </div>
          </section>

          <article class="kart kart-uyari">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet uyari">
                <UyariKalkanIkon />
              </span>
              <h3>Yasak &amp; Boğulma Riskli Besinler</h3>
            </div>
            <MaddeListesi maddeler={aktifBeslenme.yasakVeDikkat} ton="uyari" numarali={false} />
          </article>
        </>
      )}

      {/* 4. ANNE SÜTÜ SAKLAMA & GÜVENLİ KESİM */}
      {altBolum === 'saklama' && (
        <>
          <section class="kart kart-ozet">
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet basari">
                  <DamlaIkon />
                </span>
                <h2>Anne Sütü Saklama Süreleri (4–4–6 Kuralı)</h2>
              </div>
              <span class="rozet basari">AAP / CDC</span>
            </div>
            <div class="metrik-izgara">
              {ANNE_SUTU_SAKLAMA.map((s) => (
                <div key={s.ortam} class="metrik-kutu" style={{ gap: '4px' }}>
                  <span class="metrik-etiket">{s.ortam}</span>
                  <span class="metrik-deger rakam" style={{ fontSize: '16px', color: 'var(--ana-yazi)' }}>
                    {s.tazeSut}
                  </span>
                  <span class="metrik-alt">{s.sicaklik}</span>
                  <span class="metrik-alt">Çözülmüş: {s.cozulmusSut}</span>
                </div>
              ))}
            </div>
          </section>

          <section class="kart">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet sicak">
                <YildizIkon />
              </span>
              <h3>Güvenli Kesim &amp; Sunum (6–12 Ay)</h3>
            </div>
            <div class="iki-sutun">
              {GUVENLI_GIDA_SUNUM.map((g) => (
                <div key={g.id} class="mini-kart" style={{ gap: '6px' }}>
                  <div class="kart-ust">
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
            <div class="mini-izgara" style={{ marginTop: '12px' }}>
              {TEMEL_ALERJENLER.map((a) => (
                <div key={a.id} class="mini-kart" style={{ background: 'var(--yuz)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <KontrolIkon boyut={15} />
                    <strong>{a.ad}</strong>
                  </div>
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
