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
  BEZ_MERDIVENI,
  GUVENLI_GIDA_SUNUM,
  TEMEL_ALERJENLER,
  TOG_GIYDIRME_REHBERI,
  YENIDOGAN_MIDE_BOYUTU,
} from '../veri/ekBilgiler';
import { ayaGoreUykuEvresiId } from '../lib/yardimcilar';
import { GunlukUykuSeridi } from './Cizimler';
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
  const [altBolum, setAltBolum] = useState<'uyku' | 'tog' | 'beslenme' | 'olcu' | 'kesim'>('uyku');
  const [seciliUykuId, setSeciliUykuId] = useState<string>(() => ayaGoreUykuEvresiId(seciliAy));
  const [uyanisSaati, setUyanisSaati] = useState<string>('07:00');
  const [seciliBeslenmeId, setSeciliBeslenmeId] = useState<string>('0-6-ay');

  const aktifUyku = UYKU_EVRELERI.find((u) => u.id === seciliUykuId) ?? UYKU_EVRELERI[1]!;
  const cizelge = gunlukUykuCizelgesiOlustur(aktifUyku.id, uyanisSaati);
  const aktifBeslenme =
    BESLENME_EVRELERI.find((b) => b.id === seciliBeslenmeId) ?? BESLENME_EVRELERI[0]!;

  return (
    <div class="bolum">
      {/* 5 Net Editoryal İç Sekme — Derin detay, sıfır uzun kaydırma */}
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
          aria-selected={altBolum === 'tog'}
          class={altBolum === 'tog' ? 'aktif' : ''}
          onClick={() => setAltBolum('tog')}
        >
          TOG &amp; Güvenli Uyku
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
          aria-selected={altBolum === 'olcu'}
          class={altBolum === 'olcu' ? 'aktif' : ''}
          onClick={() => setAltBolum('olcu')}
        >
          Mide, Bez &amp; Süt
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'kesim'}
          class={altBolum === 'kesim' ? 'aktif' : ''}
          onClick={() => setAltBolum('kesim')}
        >
          Güvenli Kesim
        </button>
      </div>

      {/* 1. UYKU SAATLERİ + 24 SAATLİK GÖRSEL ŞERİT */}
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

          <section class="kart">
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

            <GunlukUykuSeridi
              toplamMin={aktifUyku.toplamSaatMin}
              toplamMax={aktifUyku.toplamSaatMax}
              gunduzSayisi={aktifUyku.gunduzUykulariDakika.length}
            />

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

      {/* 2. ODA SICAKLIĞI, TOG GİYDİRME & GÜVENLİ UYKU */}
      {altBolum === 'tog' && (
        <>
          <section class="kart">
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet sicak">
                  <UykuIkon />
                </span>
                <div>
                  <h2>Oda Sıcaklığı &amp; TOG Uyku Tulumu Rehberi</h2>
                  <p class="soluk" style={{ fontSize: '13.5px', marginTop: '2px' }}>
                    AAP kuralı: Yetişkinden en fazla +1 kat; el-ayak değil ense/göğüs sıcaklığı
                    kontrol edilir.
                  </p>
                </div>
              </div>
              <span class="rozet basari">İdeal: 20–22°C</span>
            </div>

            <div class="metrik-izgara">
              {TOG_GIYDIRME_REHBERI.map((t) => (
                <div key={t.sicaklik} class="metrik-kutu" style={{ gap: '6px' }}>
                  <div class="kart-ust">
                    <span class="metrik-etiket">{t.durum}</span>
                    <span class="rozet rakam">{t.tog}</span>
                  </div>
                  <span class="metrik-deger rakam">{t.sicaklik}</span>
                  <span class="metrik-alt">{t.giyim}</span>
                </div>
              ))}
            </div>
          </section>

          <div class="iki-sutun">
            <article class="kart kart-kum">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet mor">
                  <UykuIkon />
                </span>
                <h3>0–10 Yaş Uyku Süreleri</h3>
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
                          {u.toplamSaatMin}–{u.toplamSaatMax} sa
                        </span>
                      </div>
                      <div class="uyku-bar-iz">
                        <div class="uyku-bar-dolgu" style={{ width: `${yuzde}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>

            <article class="kart kart-sicak">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet sicak">
                  <UyariKalkanIkon />
                </span>
                <h3>Güvenli Uyku Altın Kuralları (İlk 1 Yaş)</h3>
              </div>
              <MaddeListesi maddeler={GUVENLI_UYKU_KURALLARI} ton="sicak" />
            </article>
          </div>
        </>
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

          <section class="kart">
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

      {/* 4. YENİDOĞAN MİDE BOYUTU, BEZ MERDİVENİ & ANNE SÜTÜ 4-4-6 */}
      {altBolum === 'olcu' && (
        <>
          <section class="kart">
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet sicak">
                  <DamlaIkon />
                </span>
                <div>
                  <h2>Yenidoğan Mide Boyutu &amp; Öğün Miktarı</h2>
                  <p class="soluk" style={{ fontSize: '13.5px', marginTop: '2px' }}>
                    İlk günlerde bebeğin midesi bir kiraz kadardır — az miktar süt tamamen yeterlidir.
                  </p>
                </div>
              </div>
            </div>

            <div class="mide-izgara">
              {YENIDOGAN_MIDE_BOYUTU.map((m) => (
                <div key={m.donem} class="mide-kart">
                  <span class="metrik-etiket">{m.donem}</span>
                  <div class="mide-daire-alan">
                    <span
                      class="mide-daire"
                      aria-hidden="true"
                      style={{ width: `${m.capPx}px`, height: `${m.capPx}px` }}
                    />
                    <div>
                      <strong style={{ display: 'block', fontSize: '15px' }}>{m.benzetme}</strong>
                      <span class="rakam" style={{ fontSize: '13px', color: 'var(--ana-yazi)', fontWeight: 700 }}>
                        {m.miktar}
                      </span>
                    </div>
                  </div>
                  <p class="soluk" style={{ fontSize: '12.5px' }}>
                    {m.not}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div class="iki-sutun">
            <section class="kart kart-kum">
              <h3>İlk Hafta Islak &amp; Kirli Bez Merdiveni</h3>
              <div class="akis-liste">
                {BEZ_MERDIVENI.map((b) => (
                  <div key={b.gun} class="akis-satir" style={{ background: 'var(--yuz)' }}>
                    <span class="akis-nokta" aria-hidden="true" />
                    <span class="akis-saat">{b.gun}</span>
                    <div style={{ fontSize: '13.5px' }}>
                      <strong>{b.islak}</strong>
                      <p class="soluk" style={{ fontSize: '12.5px' }}>
                        {b.kaka}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section class="kart">
              <div class="kart-ust">
                <h3>Anne Sütü Saklama (4–4–6 Kuralı)</h3>
                <span class="rozet basari">AAP / CDC</span>
              </div>
              <div style={{ display: 'grid', gap: '9px' }}>
                {ANNE_SUTU_SAKLAMA.map((s) => (
                  <div key={s.ortam} class="mini-kart">
                    <div class="kart-ust">
                      <strong>{s.ortam}</strong>
                      <span class="rozet rakam">{s.tazeSut}</span>
                    </div>
                    <p class="soluk" style={{ fontSize: '12.5px' }}>
                      {s.sicaklik} · Çözülmüş: {s.cozulmusSut}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </>
      )}

      {/* 5. EK GIDA GÜVENLİ KESİM & 8 ALERJEN */}
      {altBolum === 'kesim' && (
        <>
          <section class="kart">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet sicak">
                <YildizIkon />
              </span>
              <div>
                <h2>Ek Gıdada Güvenli Kesim &amp; Sunum (6–12 Ay)</h2>
                <p class="soluk" style={{ fontSize: '13.5px', marginTop: '2px' }}>
                  Boğulma riskini önlemek için kritik besinlerin yaşa göre güvenli kesim şekilleri.
                </p>
              </div>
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

          <section class="kart kart-kum">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet basari">
                <KontrolIkon />
              </span>
              <h3>8 Temel Alerjen (6. Aydan İtibaren, Tek Tek &amp; Gündüz)</h3>
            </div>
            <div class="mini-izgara">
              {TEMEL_ALERJENLER.map((a) => (
                <div key={a.id} class="mini-kart" style={{ background: 'var(--yuz)' }}>
                  <strong>{a.ad}</strong>
                  <span class="soluk" style={{ fontSize: '12.5px' }}>
                    {a.ipucu}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
