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
import { ATES_REHBERI, GECE_SSS, KAKA_RENK_REHBERI } from '../veri/ekBilgiler';
import { BOGULMA_ILK_YARDIM } from '../veri/krizVeIlkYardim';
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
  const w = dis.sira >= 4 ? 27 : dis.sira === 3 ? 21 : 23;
  const h = dis.sira >= 4 ? 23 : 25;
  const aci = dis.cene === 'ust' ? xYonu * (derece * 0.45) : -xYonu * (derece * 0.45);
  return { cx: Math.round(cx), cy: Math.round(cy), w, h, aci: Math.round(aci) };
}

export function DisSaglikSekme(): JSX.Element {
  const [altBolum, setAltBolum] = useState<'harita' | 'bakim' | 'kaka' | 'asi' | 'acil'>('harita');
  const [acilAlt, setAcilAlt] = useState<'bogulma' | 'ates' | 'sss'>('bogulma');
  const [seciliDisId, setSeciliDisId] = useState<string>('alt-sol-1');
  const seciliDis = SUT_DISLERI.find((d) => d.id === seciliDisId) ?? SUT_DISLERI[14]!;

  return (
    <div class="bolum">
      {/* Editoryal Alt Çizgili İç Sekmeler */}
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
          İlk Yardım &amp; Acil
        </button>
      </div>

      {/* 1. DİŞ HARİTASI & 6-10 YAŞ KALICI DİŞLER */}
      {altBolum === 'harita' && (
        <>
          <section class="kart">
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
                  <defs>
                    <linearGradient id="disEti" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#f7d4de" />
                      <stop offset="100%" stop-color="#f1c0ce" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M46 114 C50 20, 310 20, 314 114"
                    fill="none"
                    stroke="url(#disEti)"
                    stroke-width="34"
                    stroke-linecap="round"
                  />
                  <path
                    d="M46 136 C50 230, 310 230, 314 136"
                    fill="none"
                    stroke="url(#disEti)"
                    stroke-width="34"
                    stroke-linecap="round"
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
                          rx={dis.sira >= 4 ? 8 : 10}
                          fill={secili ? 'var(--ana)' : '#ffffff'}
                          stroke={secili ? 'var(--sicak)' : ilkDalga ? 'var(--ana)' : '#d6cdc0'}
                          stroke-width={secili ? 2.8 : 1.7}
                        />
                        {!secili && (
                          <rect
                            x={-w / 2 + 4}
                            y={-h / 2 + 3}
                            width={w - 8}
                            height="4"
                            rx="2"
                            fill="#f4efe6"
                          />
                        )}
                        <text
                          x="0"
                          y="4"
                          text-anchor="middle"
                          font-size="10.5"
                          font-weight="800"
                          fill={secili ? '#ffffff' : '#1f1c18'}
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
                <p
                  class="soluk"
                  style={{ fontSize: '12.5px', paddingTop: '8px', borderTop: '1px solid var(--cizgi)' }}
                >
                  <strong>7–4 Kuralı:</strong> Ortalama 7. ayda ilk 4 diş çıkar, ardından her 4 ayda
                  yaklaşık 4 yeni diş gelir.
                </p>
              </div>
            </div>
          </section>

          <section class="kart kart-kum">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet sicak">
                <YildizIkon />
              </span>
              <h3>6–10 Yaş Kalıcı Dişler &amp; 6 Yaş Azısı</h3>
            </div>
            <div class="uc-sutun">
              {KALICI_DIS_DONEMLERI.map((k) => (
                <div key={k.yas} class="mini-kart" style={{ background: 'var(--yuz)' }}>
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
            <article class="kart">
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

          <article class="kart kart-kum">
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
        <section class="kart">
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
        <section class="kart">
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

      {/* 5. İLK YARDIM, ATEŞ & ACİL (Tek Ekran 3'lü Filtre!) */}
      {altBolum === 'acil' && (
        <>
          <div class="filtre-satir" aria-label="İlk yardım ve acil alt seçimi">
            <button
              type="button"
              class={`ay-btn ${acilAlt === 'bogulma' ? 'aktif' : ''}`}
              onClick={() => setAcilAlt('bogulma')}
            >
              Boğulma İlk Yardımı
            </button>
            <button
              type="button"
              class={`ay-btn ${acilAlt === 'ates' ? 'aktif' : ''}`}
              onClick={() => setAcilAlt('ates')}
            >
              Ateş &amp; Acil Bayraklar
            </button>
            <button
              type="button"
              class={`ay-btn ${acilAlt === 'sss' ? 'aktif' : ''}`}
              onClick={() => setAcilAlt('sss')}
            >
              Kritik Sorular (SSS)
            </button>
          </div>

          {acilAlt === 'bogulma' && (
            <>
              <section class="kart kart-sicak">
                <div class="kart-ust">
                  <div class="kart-baslik-ikonlu">
                    <span class="ikon-rozet uyari">
                      <UyariKalkanIkon />
                    </span>
                    <h2>Öğürme (Gagging) vs Boğulma (Choking) Farkı</h2>
                  </div>
                  <span class="rozet uyari">ERC / Kızılhaç</span>
                </div>
                <MaddeListesi
                  maddeler={BOGULMA_ILK_YARDIM.ogurmeVsBogulma}
                  ton="uyari"
                  numarali={false}
                />
              </section>

              <div class="iki-sutun">
                <article class="kart kart-uyari">
                  <div class="kart-ust">
                    <h3>1 Yaş Altı Bebek (0–12 Ay)</h3>
                    <span class="rozet uyari">5 Sırt + 5 Göğüs</span>
                  </div>
                  <MaddeListesi maddeler={BOGULMA_ILK_YARDIM.birYasAlti} ton="uyari" />
                </article>

                <article class="kart">
                  <div class="kart-ust">
                    <h3>1 Yaş Üstü Çocuk (1–10 Yaş)</h3>
                    <span class="rozet sicak">5 Sırt + 5 Heimlich</span>
                  </div>
                  <MaddeListesi maddeler={BOGULMA_ILK_YARDIM.birYasUstu} ton="sicak" />
                </article>
              </div>
            </>
          )}

          {acilAlt === 'ates' && (
            <>
              <section class="kart">
                <div class="kart-ust">
                  <div class="kart-baslik-ikonlu">
                    <span class="ikon-rozet sicak">
                      <UyariKalkanIkon />
                    </span>
                    <h2>Yaşa Göre Ateş Eşikleri &amp; Güvenli Yaklaşım</h2>
                  </div>
                  <span class="rozet sicak">AAP Kılavuzu</span>
                </div>
                <div class="uc-sutun">
                  {ATES_REHBERI.map((a) => (
                    <div
                      key={a.yas}
                      class={a.seviye === 'acil' ? 'kart kart-uyari' : 'mini-kart'}
                      style={{ padding: '15px', gap: '7px' }}
                    >
                      <div class="kart-ust">
                        <strong>{a.yas}</strong>
                        <span
                          class={`rozet ${a.seviye === 'acil' ? 'uyari' : a.seviye === 'uyari' ? 'sicak' : ''}`}
                        >
                          {a.esik}
                        </span>
                      </div>
                      <p class="soluk" style={{ fontSize: '13.5px' }}>
                        {a.neYapmali}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section class="kart kart-uyari">
                <div class="kart-ust">
                  <h3>Acil Kırmızı Bayraklar (Hemen Doktora / 112)</h3>
                  <span class="rozet uyari">Beklemeyin</span>
                </div>
                <MaddeListesi maddeler={ACIL_KIRMIZI_BAYRAKLAR} ton="uyari" numarali={false} />
              </section>
            </>
          )}

          {acilAlt === 'sss' && (
            <section class="kart kart-kum">
              <h2>Ebeveynlerin En Çok Sorduğu Kritik Sorular</h2>
              <div style={{ display: 'grid', gap: '8px' }}>
                {GECE_SSS.map((item) => (
                  <details key={item.soru} class="sss-kutu" style={{ background: 'var(--yuz)' }}>
                    <summary>{item.soru}</summary>
                    <p class="soluk" style={{ fontSize: '14.5px', marginTop: '10px' }}>
                      {item.cevap}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
