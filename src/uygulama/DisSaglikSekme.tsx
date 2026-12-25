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

function disKonumuHesapla(dis: DisBilgisi): { cx: number; cy: number; rx: number; ry: number } {
  const aciDerece: Record<number, number> = { 1: 11, 2: 29, 3: 48, 4: 68, 5: 86 };
  const derece = aciDerece[dis.sira] ?? 45;
  const rad = (derece * Math.PI) / 180;
  const xYonu = dis.taraf === 'sol' ? -1 : 1;

  const cx = 180 + xYonu * Math.sin(rad) * 122;
  const cy = dis.cene === 'ust' ? 112 - Math.cos(rad) * 82 : 138 + Math.cos(rad) * 82;
  return {
    cx: Math.round(cx),
    cy: Math.round(cy),
    rx: dis.sira >= 4 ? 14 : 11.5,
    ry: dis.sira >= 4 ? 12.5 : 13,
  };
}

export function DisSaglikSekme(): JSX.Element {
  const [altBolum, setAltBolum] = useState<'harita' | 'bakim' | 'kaka' | 'asi' | 'acil'>('harita');
  const [seciliDisId, setSeciliDisId] = useState<string>('alt-sol-1');
  const seciliDis = SUT_DISLERI.find((d) => d.id === seciliDisId) ?? SUT_DISLERI[14]!;

  return (
    <div class="bolum">
      {/* 5 Kompakt Alt-Sekme — Her biri tek ekran */}
      <div class="alt-sekmeler" role="tablist" aria-label="Diş ve sağlık sekmeleri">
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
            <div>
              <h2>Süt Dişi Haritası (0–3 Yaş · 20 Diş)</h2>
              <p class="soluk" style={{ fontSize: '14px', marginTop: '3px' }}>
                Herhangi bir dişe dokunarak ortalama çıkış ayını ve düşme yaşını inceleyin.
              </p>
            </div>

            <div class="dis-harita-kapsayici">
              <div>
                <svg
                  viewBox="0 0 360 250"
                  class="dis-svg"
                  role="img"
                  aria-label="20 süt dişi çene haritası"
                >
                  <path
                    d="M52 114 C56 26, 304 26, 308 114"
                    fill="none"
                    stroke="var(--kiz-acik)"
                    stroke-width="26"
                    stroke-linecap="round"
                  />
                  <path
                    d="M52 136 C56 224, 304 224, 308 136"
                    fill="none"
                    stroke="var(--kiz-acik)"
                    stroke-width="26"
                    stroke-linecap="round"
                  />

                  <text
                    x="180"
                    y="96"
                    text-anchor="middle"
                    font-size="11.5"
                    font-weight="700"
                    fill="var(--soluk)"
                  >
                    ÜST ÇENE
                  </text>
                  <text
                    x="180"
                    y="162"
                    text-anchor="middle"
                    font-size="11.5"
                    font-weight="700"
                    fill="var(--soluk)"
                  >
                    ALT ÇENE
                  </text>

                  {SUT_DISLERI.map((dis) => {
                    const { cx, cy, rx, ry } = disKonumuHesapla(dis);
                    const secili = dis.id === seciliDis.id;
                    return (
                      <g
                        key={dis.id}
                        class="dis-dugme"
                        role="button"
                        tabIndex={0}
                        aria-label={`${dis.ad} (${dis.cikisAyi})`}
                        onClick={() => setSeciliDisId(dis.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSeciliDisId(dis.id);
                          }
                        }}
                      >
                        <ellipse
                          cx={cx}
                          cy={cy}
                          rx={rx}
                          ry={ry}
                          fill={secili ? 'var(--ana)' : 'var(--yuz)'}
                          stroke={secili ? 'var(--sicak)' : 'var(--cizgi)'}
                          stroke-width={secili ? 3 : 1.8}
                        />
                        <text
                          x={cx}
                          y={cy + 4}
                          text-anchor="middle"
                          font-size="10"
                          font-weight="700"
                          fill={secili ? '#ffffff' : 'var(--yazi)'}
                        >
                          {dis.sira}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <p class="soluk" style={{ textAlign: 'center', fontSize: '12px' }}>
                  1: Orta Kesici · 2: Yan Kesici · 3: Köpek · 4: 1. Azı · 5: 2. Azı
                </p>
              </div>

              <div class="dis-aciklama-kutu" aria-live="polite">
                <div class="kart-baslik">
                  <h3>{seciliDis.ad}</h3>
                  <span class="rozet rakam">{seciliDis.cikisAyi}</span>
                </div>
                <p class="soluk" style={{ fontSize: '14px' }}>
                  <strong>Düşme Yaşı:</strong> {seciliDis.dusmeYasi}
                </p>
                <p style={{ fontSize: '14.5px' }}>{seciliDis.aciklama}</p>
              </div>
            </div>
          </section>

          <section class="kart">
            <h3>6–10 Yaş Kalıcı Dişler &amp; 6 Yaş Azısı</h3>
            <div class="uc-sutun">
              {KALICI_DIS_DONEMLERI.map((k) => (
                <div key={k.yas} class="atak-kart">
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

      {/* 2. DİŞ BELİRTİLERİ, RAHATLATMA & FIRÇALAMA */}
      {altBolum === 'bakim' && (
        <>
          <div class="iki-sutun">
            <article class="kart kart-ozet">
              <h3>Gerçek Belirtiler &amp; Güvenli Rahatlatma</h3>
              <ul class="liste">
                {DIS_BELIRTILERI.gercek.map((m) => (
                  <li key={m}>{m}</li>
                ))}
                {DIS_BELIRTILERI.guvenliRahatlatma.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </article>

            <article class="kart kart-uyari">
              <h3>Yanlış Bilinenler &amp; Kaçınılacaklar</h3>
              <ul class="liste uyari">
                {DIS_BELIRTILERI.yanlisBilinen.map((m) => (
                  <li key={m}>{m}</li>
                ))}
                {DIS_BELIRTILERI.kacinilmasiGereken.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </article>
          </div>

          <article class="kart">
            <h3>Yaşa Göre Diş Fırçalama Rehberi</h3>
            <ul class="liste">
              {DIS_BELIRTILERI.fircalama.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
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
                class={k.durum === 'acil' ? 'kart kart-uyari' : 'atak-kart'}
                style={{ padding: '14px', gap: '8px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: '24px',
                      height: '24px',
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
          <div>
            <h2>T.C. Sağlık Bakanlığı Güncel Aşı Takvimi</h2>
            <p class="soluk" style={{ fontSize: '14px', marginTop: '3px' }}>
              Altılı Karma Aşı (DaBT-İPA-Hib-HepB) güncellemesi dahil ASM’lerde ücretsiz uygulanan
              takvim.
            </p>
          </div>

          <div class="zaman-cizelge">
            {ASI_TAKVIMI.map((kayit) => (
              <div key={kayit.id} class="zaman-satir">
                <span class="zaman-saat" style={{ minWidth: '124px' }}>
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

      {/* 5. ACİL & EN ÇOK SORULANLAR */}
      {altBolum === 'acil' && (
        <>
          <section class="kart kart-uyari">
            <div class="kart-baslik">
              <h2>Acil Kırmızı Bayraklar (Hemen Doktora / 112)</h2>
              <span class="rozet uyari">Beklemeyin</span>
            </div>
            <ul class="liste uyari">
              {ACIL_KIRMIZI_BAYRAKLAR.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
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
