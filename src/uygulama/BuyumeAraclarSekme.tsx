import { useState } from 'preact/hooks';
import type { JSX } from 'preact';
import { KIZ_ERKEK_FARKLARI, WHO_BUYUME_TABLOSU, whoReferansGetir } from '../veri/buyume';
import { EK_REHBERLER } from '../veri/disSaglik';
import { BILIMSEL_KAYNAKLAR } from '../veri/ekBilgiler';
import { ELLYN_SATTER_BESLENME, HARVARD_SERVE_RETURN } from '../veri/krizVeIlkYardim';
import type { Cinsiyet } from '../veri/tipler';
import { MaddeListesi } from './MaddeListesi';
import { GrafikIkon, KontrolIkon, YildizIkon } from './Simgeler';

interface Props {
  cinsiyet: Cinsiyet;
}

const HIZLI_YAS_SECENEKLERI = [0, 3, 6, 10, 12, 18, 24, 36, 60, 84, 120] as const;

export function BuyumeAraclarSekme({ cinsiyet }: Props): JSX.Element {
  const [altBolum, setAltBolum] = useState<'egri' | 'tablo' | 'rehber'>('egri');
  const [seciliAy, setSeciliAy] = useState<number>(10);
  const [grafikMetrik, setGrafikMetrik] = useState<'kilo' | 'boy'>('kilo');

  const kizRef = whoReferansGetir(seciliAy, 'kiz');
  const erkekRef = whoReferansGetir(seciliAy, 'erkek');
  const seciliEtiket =
    WHO_BUYUME_TABLOSU.find((n) => n.ay === seciliAy)?.etiket ?? `${seciliAy}. Ay`;

  const yakinPlan = seciliAy <= 24;
  const grafikVerisi = yakinPlan
    ? WHO_BUYUME_TABLOSU.filter((n) => n.ay <= 24)
    : WHO_BUYUME_TABLOSU.filter((n) => n.ay === 0 || n.ay >= 12);

  const maxAy = yakinPlan ? 24 : 120;
  const minVal = grafikMetrik === 'kilo' ? 0 : yakinPlan ? 40 : 45;
  const maxVal = grafikMetrik === 'kilo' ? (yakinPlan ? 16 : 46) : yakinPlan ? 96 : 152;

  const W = 540;
  const H = 220;
  const padL = 42;
  const padR = 18;
  const padT = 16;
  const padB = 30;
  const icW = W - padL - padR;
  const icH = H - padT - padB;

  const xKoord = (a: number) => padL + (a / maxAy) * icW;
  const yKoord = (v: number) => {
    const oran = (v - minVal) / (maxVal - minVal);
    return padT + icH - Math.max(0, Math.min(1, oran)) * icH;
  };

  const cizgiYolu = (anahtar: 'p3' | 'p50' | 'p97') =>
    grafikVerisi
      .map((n, i) => {
        const val = n[cinsiyet][grafikMetrik][anahtar];
        return `${i === 0 ? 'M' : 'L'} ${xKoord(n.ay).toFixed(1)} ${yKoord(val).toFixed(1)}`;
      })
      .join(' ');

  const alanYolu = () => {
    const ust = grafikVerisi
      .map(
        (n, i) =>
          `${i === 0 ? 'M' : 'L'} ${xKoord(n.ay).toFixed(1)} ${yKoord(n[cinsiyet][grafikMetrik].p97).toFixed(1)}`,
      )
      .join(' ');
    const alt = [...grafikVerisi]
      .reverse()
      .map(
        (n) => `L ${xKoord(n.ay).toFixed(1)} ${yKoord(n[cinsiyet][grafikMetrik].p3).toFixed(1)}`,
      )
      .join(' ');
    return `${ust} ${alt} Z`;
  };

  const cinsiyetRenk = cinsiyet === 'kiz' ? 'var(--kiz)' : 'var(--erkek)';
  const seciliRef = cinsiyet === 'kiz' ? kizRef : erkekRef;

  return (
    <div class="bolum">
      {/* Editorial Alt Çizgili İç Sekmeler */}
      <div class="ic-sekmeler" role="tablist" aria-label="Büyüme bölümleri">
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'egri'}
          class={altBolum === 'egri' ? 'aktif' : ''}
          onClick={() => setAltBolum('egri')}
        >
          Boy &amp; Kilo Eğrisi
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'tablo'}
          class={altBolum === 'tablo' ? 'aktif' : ''}
          onClick={() => setAltBolum('tablo')}
        >
          0–10 Yaş Tablo
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'rehber'}
          class={altBolum === 'rehber' ? 'aktif' : ''}
          onClick={() => setAltBolum('rehber')}
        >
          Ek Rehberler
        </button>
      </div>

      {/* 1. BOY & KİLO EĞRİSİ */}
      {altBolum === 'egri' && (
        <>
          <div class="filtre-satir" aria-label="Karşılaştırma yaşı">
            <span class="filtre-etiket">Yaş:</span>
            {HIZLI_YAS_SECENEKLERI.map((a) => {
              const etiket = WHO_BUYUME_TABLOSU.find((n) => n.ay === a)?.etiket ?? `${a}. Ay`;
              return (
                <button
                  key={a}
                  type="button"
                  class={`ay-btn ${seciliAy === a ? 'aktif' : ''}`}
                  onClick={() => setSeciliAy(a)}
                >
                  {etiket}
                </button>
              );
            })}
          </div>

          <section class="kart kart-ozet">
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class={`ikon-rozet ${cinsiyet}`}>
                  <GrafikIkon />
                </span>
                <h2>{seciliEtiket} · Kız ve Erkek WHO Değerleri</h2>
              </div>
              <span class="rozet">P50 (Normal P3–P97)</span>
            </div>

            <div class="iki-sutun">
              <div class="mini-kart" style={{ borderLeft: '4px solid var(--kiz)', gap: '6px' }}>
                <strong style={{ color: 'var(--kiz)', fontSize: '15px' }}>
                  Kız · {seciliEtiket}
                </strong>
                <p class="rakam" style={{ fontSize: '15px' }}>
                  <strong>Kilo:</strong> {kizRef.kilo.p50} kg{' '}
                  <span class="soluk">
                    ({kizRef.kilo.p3}–{kizRef.kilo.p97})
                  </span>
                </p>
                <p class="rakam" style={{ fontSize: '15px' }}>
                  <strong>Boy:</strong> {kizRef.boy.p50} cm{' '}
                  <span class="soluk">
                    ({kizRef.boy.p3}–{kizRef.boy.p97})
                  </span>
                </p>
                {kizRef.basCevresi && (
                  <p class="rakam" style={{ fontSize: '14px' }}>
                    <strong>Baş Çevresi:</strong> {kizRef.basCevresi.p50} cm
                  </p>
                )}
              </div>

              <div class="mini-kart" style={{ borderLeft: '4px solid var(--erkek)', gap: '6px' }}>
                <strong style={{ color: 'var(--erkek)', fontSize: '15px' }}>
                  Erkek · {seciliEtiket}
                </strong>
                <p class="rakam" style={{ fontSize: '15px' }}>
                  <strong>Kilo:</strong> {erkekRef.kilo.p50} kg{' '}
                  <span class="soluk">
                    ({erkekRef.kilo.p3}–{erkekRef.kilo.p97})
                  </span>
                </p>
                <p class="rakam" style={{ fontSize: '15px' }}>
                  <strong>Boy:</strong> {erkekRef.boy.p50} cm{' '}
                  <span class="soluk">
                    ({erkekRef.boy.p3}–{erkekRef.boy.p97})
                  </span>
                </p>
                {erkekRef.basCevresi && (
                  <p class="rakam" style={{ fontSize: '14px' }}>
                    <strong>Baş Çevresi:</strong> {erkekRef.basCevresi.p50} cm
                  </p>
                )}
              </div>
            </div>

            <div style={{ display: 'grid', gap: '10px', marginTop: '4px' }}>
              <div class="kart-ust">
                <h3>
                  WHO Eğrisi ({cinsiyet === 'kiz' ? 'Kız' : 'Erkek'} ·{' '}
                  {yakinPlan ? '0–24 Ay' : '0–10 Yaş'})
                </h3>
                <div class="cinsiyet-mini">
                  <button
                    type="button"
                    class={grafikMetrik === 'kilo' ? 'aktif' : ''}
                    onClick={() => setGrafikMetrik('kilo')}
                  >
                    Kilo
                  </button>
                  <button
                    type="button"
                    class={grafikMetrik === 'boy' ? 'aktif' : ''}
                    onClick={() => setGrafikMetrik('boy')}
                  >
                    Boy
                  </button>
                </div>
              </div>

              <svg
                viewBox={`0 0 ${W} ${H}`}
                class="grafik-svg"
                role="img"
                aria-label="WHO büyüme eğrisi"
              >
                {[0, 0.25, 0.5, 0.75, 1].map((oran) => {
                  const deger = Math.round(minVal + oran * (maxVal - minVal));
                  const y = yKoord(deger);
                  return (
                    <g key={oran}>
                      <line
                        x1={padL}
                        y1={y}
                        x2={W - padR}
                        y2={y}
                        stroke="var(--cizgi)"
                        stroke-dasharray="3 4"
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        text-anchor="end"
                        font-size="10.5"
                        fill="var(--soluk)"
                      >
                        {deger}
                      </text>
                    </g>
                  );
                })}

                <path d={alanYolu()} fill={cinsiyetRenk} fill-opacity="0.14" />
                <path
                  d={cizgiYolu('p97')}
                  fill="none"
                  stroke={cinsiyetRenk}
                  stroke-width="1.5"
                  stroke-dasharray="4 4"
                />
                <path d={cizgiYolu('p50')} fill="none" stroke={cinsiyetRenk} stroke-width="2.6" />
                <path
                  d={cizgiYolu('p3')}
                  fill="none"
                  stroke={cinsiyetRenk}
                  stroke-width="1.5"
                  stroke-dasharray="4 4"
                />

                {(yakinPlan ? [0, 3, 6, 9, 12, 18, 24] : [0, 12, 24, 48, 72, 96, 120]).map(
                  (xAy) => (
                    <text
                      key={xAy}
                      x={xKoord(xAy)}
                      y={H - 8}
                      text-anchor="middle"
                      font-size="10.5"
                      fill="var(--soluk)"
                    >
                      {xAy === 0 ? '0' : xAy < 24 ? `${xAy}a` : `${xAy / 12}y`}
                    </text>
                  ),
                )}

                <circle
                  cx={xKoord(seciliAy)}
                  cy={yKoord(seciliRef[grafikMetrik].p50)}
                  r="6"
                  fill="var(--sicak)"
                  stroke="var(--yuz)"
                  stroke-width="2.5"
                />
              </svg>
              <p class="soluk" style={{ fontSize: '12.5px' }}>
                Kesikli çizgiler P3–P97 normal sınırı, koyu çizgi P50 ortalamayı gösterir. Cinsiyeti
                üst çubuktan değiştirebilirsiniz.
              </p>
            </div>
          </section>
        </>
      )}

      {/* 2. TAM TABLO & FARKLAR */}
      {altBolum === 'tablo' && (
        <>
          <section class="kart kart-ozet">
            <h2>WHO Boy &amp; Kilo Tablosu (Doğum – 10 Yaş)</h2>
            <div class="tablo-kaydir">
              <table class="veri-tablo rakam">
                <thead>
                  <tr>
                    <th>Yaş</th>
                    <th>Kız Kilo (kg)</th>
                    <th>Erkek Kilo (kg)</th>
                    <th>Kız Boy (cm)</th>
                    <th>Erkek Boy (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {WHO_BUYUME_TABLOSU.map((satir) => (
                    <tr key={satir.ay} class={satir.ay === seciliAy ? 'secili-satir' : ''}>
                      <td>{satir.etiket}</td>
                      <td>
                        <strong>{satir.kiz.kilo.p50}</strong>{' '}
                        <span class="soluk">
                          ({satir.kiz.kilo.p3}–{satir.kiz.kilo.p97})
                        </span>
                      </td>
                      <td>
                        <strong>{satir.erkek.kilo.p50}</strong>{' '}
                        <span class="soluk">
                          ({satir.erkek.kilo.p3}–{satir.erkek.kilo.p97})
                        </span>
                      </td>
                      <td>
                        <strong>{satir.kiz.boy.p50}</strong>{' '}
                        <span class="soluk">
                          ({satir.kiz.boy.p3}–{satir.kiz.boy.p97})
                        </span>
                      </td>
                      <td>
                        <strong>{satir.erkek.boy.p50}</strong>{' '}
                        <span class="soluk">
                          ({satir.erkek.boy.p3}–{satir.erkek.boy.p97})
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section class="kart">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet sicak">
                <YildizIkon />
              </span>
              <h3>Kız ve Erkek Çocuklarda Gelişim Farkları</h3>
            </div>
            <div class="iki-sutun">
              {KIZ_ERKEK_FARKLARI.map((f) => (
                <div key={f.donem} class="mini-kart">
                  <strong>{f.donem}</strong>
                  <p class="soluk" style={{ fontSize: '13.5px' }}>
                    {f.ozet}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* 3. EK REHBERLER & BİLİMSEL YAKLAŞIMLAR */}
      {altBolum === 'rehber' && (
        <>
          <div class="iki-sutun">
            <article class="kart">
              <div class="kart-ust">
                <div class="kart-baslik-ikonlu">
                  <span class="ikon-rozet">
                    <YildizIkon />
                  </span>
                  <h3>Servis ve Karşılık (Beyin Gelişimi)</h3>
                </div>
                <span class="rozet">Harvard · 5 Adım</span>
              </div>
              <MaddeListesi maddeler={HARVARD_SERVE_RETURN} />
            </article>

            <article class="kart kart-kum">
              <div class="kart-ust">
                <div class="kart-baslik-ikonlu">
                  <span class="ikon-rozet sicak">
                    <KontrolIkon />
                  </span>
                  <h3>Beslenmede İş Bölümü (İştahsızlığa Son)</h3>
                </div>
                <span class="rozet sicak">Ellyn Satter</span>
              </div>
              <MaddeListesi maddeler={ELLYN_SATTER_BESLENME} ton="sicak" numarali={false} />
            </article>
          </div>

          <div class="uc-sutun">
            {EK_REHBERLER.map((rehber) => (
              <article key={rehber.baslik} class="kart">
                <h3>{rehber.baslik}</h3>
                <MaddeListesi maddeler={rehber.maddeler} numarali={false} />
              </article>
            ))}
          </div>

          <section class="kart kart-kum">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet basari">
                <KontrolIkon />
              </span>
              <h3>Bilimsel Kaynaklar &amp; Kılavuzlar</h3>
            </div>
            <MaddeListesi maddeler={BILIMSEL_KAYNAKLAR} />
          </section>
        </>
      )}
    </div>
  );
}
