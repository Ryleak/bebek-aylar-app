import { useState } from 'preact/hooks';
import type { JSX } from 'preact';
import {
  KIZ_ERKEK_FARKLARI,
  WHO_BUYUME_TABLOSU,
  whoReferansGetir,
} from '../veri/buyume';
import { EK_REHBERLER } from '../veri/disSaglik';
import { BILIMSEL_KAYNAKLAR } from '../veri/ekBilgiler';
import type { Cinsiyet } from '../veri/tipler';

interface Props {
  cinsiyet: Cinsiyet;
  onCinsiyetDegistir: (c: Cinsiyet) => void;
}

const HIZLI_YAS_SECENEKLERI = [0, 3, 6, 10, 12, 18, 24, 36, 60, 84, 120] as const;

export function BuyumeAraclarSekme({ cinsiyet, onCinsiyetDegistir }: Props): JSX.Element {
  const [seciliAy, setSeciliAy] = useState<number>(10);
  const [grafikAralik, setGrafikAralik] = useState<'0-24' | '0-120'>('0-24');
  const [grafikMetrik, setGrafikMetrik] = useState<'kilo' | 'boy'>('kilo');

  const kizRef = whoReferansGetir(seciliAy, 'kiz');
  const erkekRef = whoReferansGetir(seciliAy, 'erkek');
  const seciliEtiket =
    WHO_BUYUME_TABLOSU.find((n) => n.ay === seciliAy)?.etiket ?? `${seciliAy}. Ay`;

  const yakinPlan = grafikAralik === '0-24';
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
  const seciliNoktaGoster = seciliAy <= maxAy;
  const seciliRef = cinsiyet === 'kiz' ? kizRef : erkekRef;

  return (
    <div class="bolum">
      {/* Kız & Erkek WHO Büyüme Karşılaştırma ve Eğri Kartı */}
      <section class="kart">
        <div class="kart-baslik">
          <div>
            <h2>Kız &amp; Erkek WHO Büyüme Referansları (0–10 Yaş)</h2>
            <p class="soluk" style={{ fontSize: '13.5px' }}>
              Yaş seçerek Dünya Sağlık Örgütü (WHO) kız ve erkek ortalama (P50) ile normal aralık
              (P3–P97) değerlerini anında karşılaştırın.
            </p>
          </div>
          <div class="ikili-secici" style={{ width: '170px' }}>
            <button
              type="button"
              class={cinsiyet === 'kiz' ? 'aktif kiz' : ''}
              onClick={() => onCinsiyetDegistir('kiz')}
            >
              Kız
            </button>
            <button
              type="button"
              class={cinsiyet === 'erkek' ? 'aktif erkek' : ''}
              onClick={() => onCinsiyetDegistir('erkek')}
            >
              Erkek
            </button>
          </div>
        </div>

        {/* Hızlı Yaş Hapları */}
        <div class="hap-serit" aria-label="Karşılaştırma yaşı seçimi">
          {HIZLI_YAS_SECENEKLERI.map((a) => {
            const etiket = WHO_BUYUME_TABLOSU.find((n) => n.ay === a)?.etiket ?? `${a}. Ay`;
            return (
              <button
                key={a}
                type="button"
                class={`hap ${seciliAy === a ? 'aktif' : ''}`}
                onClick={() => {
                  setSeciliAy(a);
                  setGrafikAralik(a <= 24 ? '0-24' : '0-120');
                }}
              >
                {etiket}
              </button>
            );
          })}
        </div>

        {/* Seçili Yaş İçin Kız & Erkek Yan Yana WHO Kartı */}
        <div class="iki-sutun">
          <div
            style={{
              background: 'var(--kiz-acik)',
              padding: '14px',
              borderRadius: '16px',
              display: 'grid',
              gap: '6px',
            }}
          >
            <div class="kart-baslik">
              <strong style={{ color: 'var(--kiz)' }}>Kız · {seciliEtiket}</strong>
              <span class="rozet" style={{ background: 'var(--yuz)', color: 'var(--kiz)' }}>
                WHO P50 (P3–P97)
              </span>
            </div>
            <p class="rakam" style={{ fontSize: '15px' }}>
              <strong>Kilo:</strong> {kizRef.kilo.p50} kg{' '}
              <span class="soluk">
                (Normal: {kizRef.kilo.p3}–{kizRef.kilo.p97} kg)
              </span>
            </p>
            <p class="rakam" style={{ fontSize: '15px' }}>
              <strong>Boy:</strong> {kizRef.boy.p50} cm{' '}
              <span class="soluk">
                (Normal: {kizRef.boy.p3}–{kizRef.boy.p97} cm)
              </span>
            </p>
            {kizRef.basCevresi && (
              <p class="rakam" style={{ fontSize: '14px' }}>
                <strong>Baş Çevresi:</strong> {kizRef.basCevresi.p50} cm{' '}
                <span class="soluk">
                  ({kizRef.basCevresi.p3}–{kizRef.basCevresi.p97} cm)
                </span>
              </p>
            )}
          </div>

          <div
            style={{
              background: 'var(--erkek-acik)',
              padding: '14px',
              borderRadius: '16px',
              display: 'grid',
              gap: '6px',
            }}
          >
            <div class="kart-baslik">
              <strong style={{ color: 'var(--erkek)' }}>Erkek · {seciliEtiket}</strong>
              <span class="rozet" style={{ background: 'var(--yuz)', color: 'var(--erkek)' }}>
                WHO P50 (P3–P97)
              </span>
            </div>
            <p class="rakam" style={{ fontSize: '15px' }}>
              <strong>Kilo:</strong> {erkekRef.kilo.p50} kg{' '}
              <span class="soluk">
                (Normal: {erkekRef.kilo.p3}–{erkekRef.kilo.p97} kg)
              </span>
            </p>
            <p class="rakam" style={{ fontSize: '15px' }}>
              <strong>Boy:</strong> {erkekRef.boy.p50} cm{' '}
              <span class="soluk">
                (Normal: {erkekRef.boy.p3}–{erkekRef.boy.p97} cm)
              </span>
            </p>
            {erkekRef.basCevresi && (
              <p class="rakam" style={{ fontSize: '14px' }}>
                <strong>Baş Çevresi:</strong> {erkekRef.basCevresi.p50} cm{' '}
                <span class="soluk">
                  ({erkekRef.basCevresi.p3}–{erkekRef.basCevresi.p97} cm)
                </span>
              </p>
            )}
          </div>
        </div>

        {/* Canlı SVG Büyüme Eğrisi */}
        <div style={{ display: 'grid', gap: '10px', marginTop: '4px' }}>
          <div class="kart-baslik">
            <h3>
              WHO Eğrisi ({cinsiyet === 'kiz' ? 'Kız' : 'Erkek'} ·{' '}
              {yakinPlan ? '0–24 Ay' : '0–10 Yaş'})
            </h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <div class="ikili-secici" style={{ width: '165px' }}>
                <button
                  type="button"
                  class={grafikAralik === '0-24' ? 'aktif' : ''}
                  onClick={() => setGrafikAralik('0-24')}
                >
                  0–24 Ay
                </button>
                <button
                  type="button"
                  class={grafikAralik === '0-120' ? 'aktif' : ''}
                  onClick={() => setGrafikAralik('0-120')}
                >
                  0–10 Yaş
                </button>
              </div>
              <div class="ikili-secici" style={{ width: '165px' }}>
                <button
                  type="button"
                  class={grafikMetrik === 'kilo' ? 'aktif' : ''}
                  onClick={() => setGrafikMetrik('kilo')}
                >
                  Kilo (kg)
                </button>
                <button
                  type="button"
                  class={grafikMetrik === 'boy' ? 'aktif' : ''}
                  onClick={() => setGrafikMetrik('boy')}
                >
                  Boy (cm)
                </button>
              </div>
            </div>
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            class="grafik-svg"
            role="img"
            aria-label="WHO persentil büyüme eğrisi"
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

            {(yakinPlan ? [0, 3, 6, 9, 12, 18, 24] : [0, 12, 24, 48, 72, 96, 120]).map((xAy) => (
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
            ))}

            {seciliNoktaGoster && (
              <circle
                cx={xKoord(seciliAy)}
                cy={yKoord(seciliRef[grafikMetrik].p50)}
                r="6"
                fill="var(--sicak)"
                stroke="var(--yuz)"
                stroke-width="2.5"
              />
            )}
          </svg>
          <p class="soluk" style={{ fontSize: '12px' }}>
            Kesikli çizgiler P3–P97 sağlıklı normal sınırı (%94’lük sağlıklı çocuk bandı), koyu
            çizgi P50 ortalamayı, turuncu nokta seçili yaşı ({seciliEtiket}) gösterir.
          </p>
        </div>
      </section>

      {/* Kız & Erkek Farkları */}
      <section class="kart">
        <div class="kart-baslik">
          <h2>Kız ve Erkek Çocuklarda Gelişim Farkları</h2>
          <span class="rozet">0–10 Yaş Özeti</span>
        </div>
        <div class="iki-sutun">
          {KIZ_ERKEK_FARKLARI.map((f) => (
            <div
              key={f.donem}
              style={{
                background: 'var(--yuz2)',
                padding: '13px',
                borderRadius: '14px',
                display: 'grid',
                gap: '4px',
              }}
            >
              <strong>{f.donem}</strong>
              <p class="soluk" style={{ fontSize: '13.5px' }}>
                {f.ozet}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Kız & Erkek WHO Referans Tablosu (0 Ay - 10 Yaş) */}
      <section class="kart">
        <div class="kart-baslik">
          <h2>WHO Boy &amp; Kilo Referans Tablosu (0 Ay – 10 Yaş)</h2>
          <span class="rozet">P50 (Normal P3–P97)</span>
        </div>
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

      {/* Ek Geçiş Rehberleri (Tuvalet, Ekran, Ateş) */}
      <div class="uc-sutun">
        {EK_REHBERLER.map((rehber) => (
          <article key={rehber.baslik} class="kart">
            <h3>{rehber.baslik}</h3>
            <ul class="liste">
              {rehber.maddeler.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Bilimsel Kaynaklar */}
      <section class="kart">
        <div class="kart-baslik">
          <h3>Bilimsel Kaynaklar &amp; Teyit Edilen Kılavuzlar</h3>
          <span class="rozet basari">Kanıta Dayalı</span>
        </div>
        <ul class="liste">
          {BILIMSEL_KAYNAKLAR.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
