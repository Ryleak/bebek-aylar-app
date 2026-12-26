import { useState } from 'preact/hooks';
import type { JSX } from 'preact';
import {
  ACIL_KIRMIZI_BAYRAKLAR,
  ASI_TAKVIMI,
  DIS_BELIRTILERI,
  KALICI_DIS_DONEMLERI,
  OZEL_ASILAR_NOTU,
  SUT_DISLERI,
} from '../veri/disSaglik';
import { GECE_SSS, KAKA_RENK_REHBERI } from '../veri/ekBilgiler';
import type { DisBilgisi } from '../veri/tipler';
import { MaddeListesi } from './MaddeListesi';
import { DisIkon, KontrolIkon, UyariKalkanIkon, YildizIkon } from './Simgeler';

function disKonumuHesapla(dis: DisBilgisi): {
  cx: number;
  cy: number;
  w: number;
  h: number;
  aci: number;
} {
  const aciDerece: Record<number, number> = { 1: 11, 2: 29, 3: 48, 4: 68, 5: 86 };
  const derece = aciDerece[dis.sira] ?? 45;
  const rad = (derece * Math.PI) / 180;
  const xYonu = dis.taraf === 'sol' ? -1 : 1;

  const cx = 180 + xYonu * Math.sin(rad) * 124;
  const cy = dis.cene === 'ust' ? 112 - Math.cos(rad) * 82 : 138 + Math.cos(rad) * 82;
  const w = dis.sira >= 4 ? 26 : dis.sira === 3 ? 21 : 22;
  const h = dis.sira >= 4 ? 22 : 24;
  const aci = dis.cene === 'ust' ? xYonu * (derece * 0.45) : -xYonu * (derece * 0.45);
  return { cx: Math.round(cx), cy: Math.round(cy), w, h, aci: Math.round(aci) };
}

export function DisSaglikSekme(): JSX.Element {
  const [altBolum, setAltBolum] = useState<'harita' | 'bakim' | 'kaka' | 'asi' | 'acil'>('harita');
  const [seciliDisId, setSeciliDisId] = useState<string>('alt-sol-1');
  const seciliDis = SUT_DISLERI.find((d) => d.id === seciliDisId) ?? SUT_DISLERI[14]!;

  return (
    <div class="bolum">
      {/* Editorial Alt Çizgili İç Sekmeler */}
      <div class="ic-sekmeler" role="tablist" aria-label="Diş ve sağlık sekmeleri">
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'harita'}
          class={altBolum === 'harita' ? 'aktif' : ''}
          onClick={() => setAltBolum('harita')}
        >
          Diş Haritası
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'bakim'}
          class={altBolum === 'bakim' ? 'aktif' : ''}
          onClick={() => setAltBolum('bakim')}
        >
          Diş Bakımı
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'kaka'}
          class={altBolum === 'kaka' ? 'aktif' : ''}
          onClick={() => setAltBolum('kaka')}
        >
          Kaka Renkleri
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'asi'}
          class={altBolum === 'asi' ? 'aktif' : ''}
          onClick={() => setAltBolum('asi')}
        >
          Aşı Takvimi
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'acil'}
          class={altBolum === 'acil' ? 'aktif' : ''}
          onClick={() => setAltBolum('acil')}
        >
          Acil &amp; SSS
        </button>
      </div>

      {/* 1. DİŞ HARİTASI & 6-10 YAŞ KALICI DİŞLER */}
      {altBolum === 'harita' && (
        <>
          <section class="kart kart-ozet">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet">
                <DisIkon />
              </span>
              <div>
                <h2>Süt Dişi Haritası (0–3 Yaş · 20 Diş)</h2>
                <p class="soluk" style={{ fontSize: '14px', marginTop: '2px' }}>
                  Herhangi bir dişe dokunarak ortalama çıkış ayını ve düşme yaşını inceleyin.
                </p>
              </div>
            </div>

            <div class="dis-harita-kapsayici">
              <div>
                <svg
                  viewBox="0 0 360 250"
                  class="dis-svg"
                  role="img"
                  aria-label="20 süt dişi çene haritası"
                >
                  {/* Yumuşak anatomik diş eti yayları */}
                  <path
                    d="M48 114 C52 22, 308 22, 312 114"
                    fill="none"
                    stroke="var(--kiz-acik)"
                    stroke-width="32"
                    stroke-linecap="round"
                  />
                  <path
                    d="M48 136 C52 228, 308 228, 312 136"
                    fill="none"
                    stroke="var(--kiz-acik)"
                    stroke-width="32"
                    stroke-linecap="round"
                  />
                  <path
                    d="M54 114 C58 30, 302 30, 306 114"
                    fill="none"
                    stroke="var(--kiz)"
                    stroke-opacity="0.16"
                    stroke-width="2"
                    stroke-dasharray="4 4"
                  />
                  <path
                    d="M54 136 C58 220, 302 220, 306 136"
                    fill="none"
                    stroke="var(--kiz)"
                    stroke-opacity="0.16"
                    stroke-width="2"
                    stroke-dasharray="4 4"
                  />

                  <text
                    x="180"
                    y="98"
                    text-anchor="middle"
                    font-size="11.5"
                    font-weight="700"
                    fill="var(--soluk)"
                  >
                    ÜST ÇENE
                  </text>
                  <text
                    x="180"
                    y="160"
                    text-anchor="middle"
                    font-size="11.5"
                    font-weight="700"
                    fill="var(--soluk)"
                  >
                    ALT ÇENE
                  </text>

                  {SUT_DISLERI.map((dis) => {
                    const { cx, cy, w, h, aci } = disKonumuHesapla(dis);
                    const secili = dis.id === seciliDis.id;
                    const ilkDalga = dis.sira <= 2;
                    return (
                      <g
                        key={dis.id}
                        class="dis-dugme"
                        role="button"
                        tabIndex={0}
                        aria-label={`${dis.ad} (${dis.cikisAyi})`}
                        transform={`translate(${cx} ${cy}) rotate(${aci})`}
                        onClick={() => setSeciliDisId(dis.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSeciliDisId(dis.id);
                          }
                        }}
                      >
                        <rect
                          x={-w / 2}
                          y={-h / 2}
                          width={w}
                          height={h}
                          rx={dis.sira >= 4 ? 7 : 9}
                          fill={
                            secili
                              ? 'var(--ana)'
                              : ilkDalga
                                ? 'var(--yuz)'
                                : 'var(--yuz2)'
                          }
                          stroke={secili ? 'var(--sicak)' : ilkDalga ? 'var(--ana)' : 'var(--cizgi)'}
                          stroke-width={secili ? 2.8 : 1.6}
                        />
                        {dis.sira >= 4 && !secili && (
                          <path
                            d="M-5 0h10M0 -4v8"
                            stroke="var(--cizgi)"
                            stroke-width="1.2"
                            stroke-linecap="round"
                          />
                        )}
                        <text
                          x="0"
                          y="4"
                          text-anchor="middle"
                          font-size="10.5"
                          font-weight="800"
                          fill={secili ? '#ffffff' : 'var(--yazi)'}
                          transform={`rotate(${-aci})`}
                        >
                          {dis.sira}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <p class="soluk" style={{ textAlign: 'center', fontSize: '12px' }}>
                  1–2: Kesiciler (6–16 ay) · 3: Köpek (16–23 ay) · 4–5: Azılar (13–33 ay)
                </p>
              </div>

              <div class="dis-aciklama-kutu" aria-live="polite">
                <div class="kart-ust">
                  <h3>{seciliDis.ad}</h3>
                  <span class="rozet rakam">{seciliDis.cikisAyi}</span>
                </div>
                <p class="soluk" style={{ fontSize: '14px' }}>
                  <strong>Düşme / Değişim Yaşı:</strong> {seciliDis.dusmeYasi}
                </p>
                <p style={{ fontSize: '14.5px' }}>{seciliDis.aciklama}</p>
                <p class="soluk" style={{ fontSize: '12.5px', paddingTop: '4px', borderTop: '1px solid var(--cizgi)' }}>
                  <strong>7–4 Kuralı:</strong> Ortalama 7. ayda ilk 4 diş çıkar, ardından her 4 ayda
                  yaklaşık 4 yeni diş gelir.
                </p>
              </div>
            </div>
          </section>

          <section class="kart">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet sicak">
                <YildizIkon />
              </span>
              <h3>6–10 Yaş Kalıcı Dişler &amp; 6 Yaş Azısı</h3>
            </div>
            <div class="uc-sutun">
              {KALICI_DIS_DONEMLERI.map((k) => (
                <div key={k.yas} class="mini-kart">
                  <strong>
                    {k.yas} · {k.disler}
                  </strong>
                  <p class="soluk" style={{ fontSize: '13.5px' }}>
                    {k.not}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* 2. DİŞ BAKIMI */}
      {altBolum === 'bakim' && (
        <>
          <div class="iki-sutun">
            <article class="kart kart-ozet">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet basari">
                  <KontrolIkon />
                </span>
                <h3>Gerçek Belirtiler &amp; Güvenli Rahatlatma</h3>
              </div>
              <MaddeListesi
                maddeler={[...DIS_BELIRTILERI.gercek, ...DIS_BELIRTILERI.guvenliRahatlatma]}
                numarali={false}
              />
            </article>

            <article class="kart kart-uyari">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet uyari">
                  <UyariKalkanIkon />
                </span>
                <h3>Yanlış Bilinenler &amp; Kaçınılacaklar</h3>
              </div>
              <MaddeListesi
                maddeler={[...DIS_BELIRTILERI.yanlisBilinen, ...DIS_BELIRTILERI.kacinilmasiGereken]}
                ton="uyari"
                numarali={false}
              />
            </article>
          </div>

          <article class="kart">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet">
                <DisIkon />
              </span>
              <h3>Yaşa Göre Diş Fırçalama Rehberi</h3>
            </div>
            <MaddeListesi maddeler={DIS_BELIRTILERI.fircalama} />
          </article>
        </>
      )}

      {/* 3. KAKA RENK REHBERİ */}
      {altBolum === 'kaka' && (
        <section class="kart kart-ozet">
          <div>
            <h2>Bebek Kaka Renk Rehberi</h2>
            <p class="soluk" style={{ fontSize: '14px', marginTop: '3px' }}>
              İlk 1 yılda dışkı renklerinin normal mi yoksa doktor kontrolü gerektiren bir işaret mi
              olduğunu hızlıca görün.
            </p>
          </div>

          <div class="iki-sutun">
            {KAKA_RENK_REHBERI.map((k) => (
              <div
                key={k.id}
                class={k.durum === 'acil' ? 'kart kart-uyari' : 'mini-kart'}
                style={{ padding: '15px', gap: '8px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '999px',
                      background: k.renkKodu,
                      border: '2px solid var(--cizgi)',
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ display: 'grid', gap: '3px' }}>
                    <strong style={{ fontSize: '15px' }}>{k.renkAdi}</strong>
                    <span
                      class={`rozet ${k.durum === 'acil' ? 'uyari' : k.durum === 'izle' ? 'sicak' : 'basari'}`}
                      style={{ width: 'fit-content' }}
                    >
                      {k.durumEtiket}
                    </span>
                  </div>
                </div>
                <p class="soluk" style={{ fontSize: '13.5px' }}>
                  {k.aciklama}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. AŞI TAKVİMİ */}
      {altBolum === 'asi' && (
        <section class="kart kart-ozet">
          <div class="kart-baslik-ikonlu">
            <span class="ikon-rozet basari">
              <KontrolIkon />
            </span>
            <div>
              <h2>T.C. Sağlık Bakanlığı Güncel Aşı Takvimi</h2>
              <p class="soluk" style={{ fontSize: '14px', marginTop: '2px' }}>
                Altılı Karma Aşı (DaBT-İPA-Hib-HepB) güncellemesi dahil ASM’lerde ücretsiz uygulanan
                takvim.
              </p>
            </div>
          </div>

          <div class="akis-liste">
            {ASI_TAKVIMI.map((kayit) => (
              <div key={kayit.id} class="akis-satir">
                <span class="akis-nokta" aria-hidden="true" />
                <span class="akis-saat" style={{ minWidth: '116px' }}>
                  {kayit.donem}
                </span>
                <div style={{ display: 'grid', gap: '3px' }}>
                  <strong>{kayit.asilar.join(' · ')}</strong>
                  <p class="soluk" style={{ fontSize: '13px' }}>
                    {kayit.not}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p class="soluk" style={{ fontSize: '13.5px' }}>
            <strong>Özel Aşılar Notu:</strong> {OZEL_ASILAR_NOTU}
          </p>
        </section>
      )}

      {/* 5. ACİL & SSS */}
      {altBolum === 'acil' && (
        <>
          <section class="kart kart-uyari">
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet uyari">
                  <UyariKalkanIkon />
                </span>
                <h2>Acil Kırmızı Bayraklar (Hemen Doktora / 112)</h2>
              </div>
              <span class="rozet uyari">Beklemeyin</span>
            </div>
            <MaddeListesi maddeler={ACIL_KIRMIZI_BAYRAKLAR} ton="uyari" numarali={false} />
          </section>

          <section class="kart">
            <h3>Ebeveynlerin En Çok Sorduğu Kritik Sorular</h3>
            <div style={{ display: 'grid', gap: '8px' }}>
              {GECE_SSS.map((item) => (
                <details key={item.soru} class="sss-kutu">
                  <summary>{item.soru}</summary>
                  <p class="soluk" style={{ fontSize: '14.5px', marginTop: '10px' }}>
                    {item.cevap}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
