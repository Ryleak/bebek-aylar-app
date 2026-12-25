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

/** Üst ve alt 10'ar süt dişi için ark koordinatları (viewBox 0 0 360 250) */
function disKonumuHesapla(dis: DisBilgisi): { cx: number; cy: number; rx: number; ry: number } {
  const aciDerece: Record<number, number> = {
    1: 11,
    2: 29,
    3: 48,
    4: 68,
    5: 86,
  };
  const derece = aciDerece[dis.sira] ?? 45;
  const rad = (derece * Math.PI) / 180;
  const xYonu = dis.taraf === 'sol' ? -1 : 1;

  const merkezX = 180;
  const rX = 122;
  const rY = 82;

  const cx = merkezX + xYonu * Math.sin(rad) * rX;
  const cy = dis.cene === 'ust' ? 112 - Math.cos(rad) * rY : 138 + Math.cos(rad) * rY;

  const rx = dis.sira >= 4 ? 14 : 11.5;
  const ry = dis.sira >= 4 ? 12.5 : 13;
  return { cx: Math.round(cx), cy: Math.round(cy), rx, ry };
}

export function DisSaglikSekme(): JSX.Element {
  const [seciliDisId, setSeciliDisId] = useState<string>('alt-sol-1');
  const seciliDis = SUT_DISLERI.find((d) => d.id === seciliDisId) ?? SUT_DISLERI[14]!;

  return (
    <div class="bolum">
      {/* İnteraktif Diş Haritası (Salt Bilgi — Herhangi Bir Dişe Dokunup İncele) */}
      <section class="kart">
        <div class="kart-baslik">
          <div>
            <h2>Diş Çıkarma Haritası (0–3 Yaş · 20 Süt Dişi)</h2>
            <p class="soluk" style={{ fontSize: '13.5px' }}>
              Herhangi bir dişe dokunun; ortalama çıkış ayını, düşme yaşını ve bakım bilgisini anında
              görün.
            </p>
          </div>
          <span class="rozet">AAPD Rehberi</span>
        </div>

        <div class="dis-harita-kapsayici">
          <div>
            <svg
              viewBox="0 0 360 250"
              class="dis-svg"
              role="img"
              aria-label="20 süt dişi interaktif çene haritası"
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
                ÜST ÇENE (10 Süt Dişi)
              </text>
              <text
                x="180"
                y="162"
                text-anchor="middle"
                font-size="11.5"
                font-weight="700"
                fill="var(--soluk)"
              >
                ALT ÇENE (10 Süt Dişi)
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
            <p class="soluk" style={{ textAlign: 'center', fontSize: '12px', marginTop: '4px' }}>
              1: Orta Kesici · 2: Yan Kesici · 3: Köpek Dişi · 4: 1. Azı · 5: 2. Azı
            </p>
          </div>

          <div class="dis-aciklama-kutu" aria-live="polite">
            <div class="kart-baslik">
              <h3>{seciliDis.ad}</h3>
              <span class="rozet rakam">{seciliDis.cikisAyi}</span>
            </div>
            <p class="soluk" style={{ fontSize: '13.5px' }}>
              <strong>Düşme / Değişim Yaşı:</strong> {seciliDis.dusmeYasi}
            </p>
            <p style={{ fontSize: '14px' }}>{seciliDis.aciklama}</p>
            <p class="soluk" style={{ fontSize: '12.5px' }}>
              <strong>7–4 Kuralı:</strong> Ortalama 7. ayda ilk 4 diş çıkar ve ardından yaklaşık her
              4 ayda 4 yeni süt dişi gelir.
            </p>
          </div>
        </div>
      </section>

      {/* Diş Belirtileri, Doğru & Yanlış Rahatlatma */}
      <div class="iki-sutun">
        <article class="kart">
          <div class="kart-baslik">
            <h3>Gerçek Diş Belirtileri &amp; Güvenli Rahatlatma</h3>
            <span class="rozet basari">Güvenli</span>
          </div>
          <ul class="liste">
            {DIS_BELIRTILERI.gercek.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <h4 style={{ fontSize: '14.5px', marginTop: '4px' }}>Ne Rahatlatır?</h4>
          <ul class="liste">
            {DIS_BELIRTILERI.guvenliRahatlatma.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </article>

        <article class="kart kart-uyari">
          <div class="kart-baslik">
            <h3>Yanlış Bilinenler &amp; Kaçınılması Gerekenler</h3>
            <span class="rozet uyari">Dikkat</span>
          </div>
          <ul class="liste uyari">
            {DIS_BELIRTILERI.yanlisBilinen.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <h4 style={{ fontSize: '14.5px', marginTop: '4px' }}>Kullanmayın!</h4>
          <ul class="liste uyari">
            {DIS_BELIRTILERI.kacinilmasiGereken.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </article>
      </div>

      {/* 6–10 Yaş Kalıcı Dişler & Fırçalama */}
      <div class="iki-sutun">
        <article class="kart">
          <div class="kart-baslik">
            <h3>6–10 Yaş Kalıcı Dişler &amp; 6 Yaş Azısı</h3>
            <span class="rozet">Okul Çağı</span>
          </div>
          <div style={{ display: 'grid', gap: '10px' }}>
            {KALICI_DIS_DONEMLERI.map((k) => (
              <div
                key={k.yas}
                style={{
                  background: 'var(--yuz2)',
                  padding: '12px',
                  borderRadius: '13px',
                  display: 'grid',
                  gap: '4px',
                }}
              >
                <strong>
                  {k.yas} · {k.disler}
                </strong>
                <p class="soluk" style={{ fontSize: '13.5px' }}>
                  {k.not}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article class="kart">
          <div class="kart-baslik">
            <h3>Yaşa Göre Diş Fırçalama Rehberi</h3>
            <span class="rozet basari">İlk Dişten İtibaren</span>
          </div>
          <ul class="liste">
            {DIS_BELIRTILERI.fircalama.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </article>
      </div>

      {/* Bebek Kaka Renk Rehberi (Normal vs Acil) */}
      <section class="kart">
        <div class="kart-baslik">
          <div>
            <h2>Bebek Kaka Renk Rehberi (Normal mi, Doktora mı?)</h2>
            <p class="soluk" style={{ fontSize: '13.5px' }}>
              Özellikle ilk yılda ebeveynlerin en çok merak ettiği dışkı renkleri ve klinik anlamları.
            </p>
          </div>
          <span class="rozet">Pediatri Rehberi</span>
        </div>

        <div class="uc-sutun">
          {KAKA_RENK_REHBERI.map((k) => (
            <div
              key={k.id}
              class={k.durum === 'acil' ? 'kart-uyari' : ''}
              style={{
                background: k.durum === 'acil' ? undefined : 'var(--yuz2)',
                border: k.durum === 'acil' ? '1px solid rgba(185,28,28,0.3)' : '1px solid transparent',
                padding: '13px',
                borderRadius: '14px',
                display: 'grid',
                gap: '8px',
                alignContent: 'start',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: '999px',
                    background: k.renkKodu,
                    border: '2px solid var(--cizgi)',
                    flexShrink: 0,
                  }}
                />
                <div>
                  <strong style={{ fontSize: '14px', display: 'block', lineHeight: 1.2 }}>
                    {k.renkAdi}
                  </strong>
                  <span
                    class={`rozet ${k.durum === 'acil' ? 'uyari' : k.durum === 'izle' ? 'sicak' : 'basari'}`}
                    style={{ marginTop: '4px' }}
                  >
                    {k.durumEtiket}
                  </span>
                </div>
              </div>
              <p class="soluk" style={{ fontSize: '13px' }}>
                {k.aciklama}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* T.C. Sağlık Bakanlığı Aşı Takvimi (Salt Bilgi) */}
      <section class="kart">
        <div class="kart-baslik">
          <div>
            <h2>T.C. Sağlık Bakanlığı Güncel Aşı Takvimi</h2>
            <p class="soluk" style={{ fontSize: '13.5px' }}>
              Altılı Karma Aşı (DaBT-İPA-Hib-HepB) güncellemesi dahil ASM’lerde ücretsiz uygulanan
              ulusal takvim.
            </p>
          </div>
          <span class="rozet basari">Güncel Takvim</span>
        </div>

        <div class="zaman-cizelge">
          {ASI_TAKVIMI.map((kayit) => (
            <div key={kayit.id} class="zaman-satir">
              <span class="zaman-saat" style={{ minWidth: '124px' }}>
                {kayit.donem}
              </span>
              <div style={{ display: 'grid', gap: '3px' }}>
                <strong>{kayit.asilar.join(' · ')}</strong>
                <p class="soluk" style={{ fontSize: '12.5px' }}>
                  {kayit.not}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p class="soluk" style={{ fontSize: '13px' }}>
          <strong>Not:</strong> {OZEL_ASILAR_NOTU}
        </p>
      </section>

      {/* Gece 03:00 En Çok Sorulan Ebeveyn Soruları */}
      <section class="kart">
        <div class="kart-baslik">
          <h2>Ebeveynlerin En Çok Sorduğu Kritik Sorular (0–10 Yaş)</h2>
          <span class="rozet sicak">Klinik Teyitli</span>
        </div>
        <div style={{ display: 'grid', gap: '10px' }}>
          {GECE_SSS.map((item) => (
            <details key={item.soru} class="sss-kutu">
              <summary>{item.soru}</summary>
              <p class="soluk" style={{ fontSize: '14px', marginTop: '8px' }}>
                {item.cevap}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Acil Kırmızı Bayraklar */}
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
    </div>
  );
}
