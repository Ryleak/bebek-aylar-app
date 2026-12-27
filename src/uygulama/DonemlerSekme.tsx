import { useState } from 'preact/hooks';
import type { JSX } from 'preact';
import { EVRE_GRUPLARI, GELISIM_DONEMLERI } from '../veri/donemler';
import { BUYUME_ATAK_TAKVIMI } from '../veri/ekBilgiler';
import { whoReferansGetir } from '../veri/buyume';
import type { Cinsiyet, EvreGrupId } from '../veri/tipler';
import { EvreCizimi } from './Cizimler';
import { MaddeListesi } from './MaddeListesi';
import {
  CetvelIkon,
  KalpIkon,
  KaseIkon,
  KontrolIkon,
  SaatIkon,
  TartiIkon,
  UyariKalkanIkon,
  UykuIkon,
  YildizIkon,
} from './Simgeler';

interface Props {
  seciliDonemId: string;
  cinsiyet: Cinsiyet;
  onDonemSec: (donemId: string) => void;
}

type AltGorunum = 'ne-yapmali' | 'beslenme-dikkat' | 'neler-oluyor' | 'atak';

function kisaPencere(metin: string): string {
  return metin.split('(')[0]?.trim() ?? metin;
}

export function DonemlerSekme({ seciliDonemId, cinsiyet, onDonemSec }: Props): JSX.Element {
  const [altGorunum, setAltGorunum] = useState<AltGorunum>('ne-yapmali');

  const seciliDonem =
    GELISIM_DONEMLERI.find((d) => d.id === seciliDonemId) ?? GELISIM_DONEMLERI[3]!;
  const aktifGrup: EvreGrupId = seciliDonem.grup;
  const grupDonemleri = GELISIM_DONEMLERI.filter((d) => d.grup === aktifGrup);

  const who = whoReferansGetir(seciliDonem.ayOrta, cinsiyet);
  const cinsiyetAd = cinsiyet === 'kiz' ? 'Kız' : 'Erkek';
  const atakGoster = seciliDonem.ayOrta <= 15;
  const etkinGorunum: AltGorunum = !atakGoster && altGorunum === 'atak' ? 'ne-yapmali' : altGorunum;

  const suAnIndeks = GELISIM_DONEMLERI.findIndex((d) => d.id === seciliDonem.id);
  const onceki = suAnIndeks > 0 ? GELISIM_DONEMLERI[suAnIndeks - 1] : null;
  const sonraki =
    suAnIndeks >= 0 && suAnIndeks < GELISIM_DONEMLERI.length - 1
      ? GELISIM_DONEMLERI[suAnIndeks + 1]
      : null;

  return (
    <div class="bolum">
      {/* Kutusuz, Ferah Yaş Grubu & Ay Seçici */}
      <section class="filtre-blok" aria-label="Yaş ve ay seçimi">
        <div class="faz-bar" role="tablist" aria-label="Yaş grupları">
          {EVRE_GRUPLARI.map((grup) => (
            <button
              key={grup.id}
              type="button"
              role="tab"
              aria-selected={aktifGrup === grup.id}
              class={`faz-btn ${aktifGrup === grup.id ? 'aktif' : ''}`}
              onClick={() => {
                const ilk = GELISIM_DONEMLERI.find((d) => d.grup === grup.id);
                if (ilk) onDonemSec(ilk.id);
              }}
            >
              {grup.etiket}
            </button>
          ))}
        </div>

        <div class="filtre-satir" aria-label="Dönem seçimi">
          {grupDonemleri.map((donem) => (
            <button
              key={donem.id}
              type="button"
              class={`ay-btn ${donem.id === seciliDonem.id ? 'aktif' : ''}`}
              onClick={() => onDonemSec(donem.id)}
            >
              {donem.kisaAd}
            </button>
          ))}
        </div>
      </section>

      {/* Editoryal İllüstrasyonlu Hero Kartı + İnce Çizgili Metrik Şeridi */}
      <section class="hero-kart" aria-live="polite">
        <div class="hero-ust">
          <div class="hero-metin">
            <div class="hero-eyebrow">
              <span class="rozet">{seciliDonem.yasAraligi}</span>
              <div class="adim-oklar" aria-label="Önceki ve sonraki dönem">
                <button
                  type="button"
                  class="ok-btn"
                  disabled={!onceki}
                  aria-label={onceki ? `Önceki: ${onceki.kisaAd}` : 'Önceki dönem yok'}
                  onClick={() => onceki && onDonemSec(onceki.id)}
                >
                  ‹
                </button>
                <button
                  type="button"
                  class="ok-btn"
                  disabled={!sonraki}
                  aria-label={sonraki ? `Sonraki: ${sonraki.kisaAd}` : 'Sonraki dönem yok'}
                  onClick={() => sonraki && onDonemSec(sonraki.id)}
                >
                  ›
                </button>
              </div>
            </div>

            <h2 class="hero-baslik">{seciliDonem.baslik}</h2>
            <p class="soluk" style={{ fontSize: '15px' }}>
              {seciliDonem.ozet}
            </p>
          </div>

          <div class="hero-cizim-kutu">
            <EvreCizimi grup={aktifGrup} />
          </div>
        </div>

        {/* Kesintisiz 4'lü İnce Çizgili Özet Şeridi */}
        <div class="stat-serit">
          <div class="stat-hucre">
            <div class="stat-ust">
              <span class="metrik-ikon mor">
                <UykuIkon boyut={13} />
              </span>
              <span class="metrik-etiket">Günlük Uyku</span>
            </div>
            <span class="stat-deger rakam">{seciliDonem.uykuToplam}</span>
            <span class="stat-alt">{kisaPencere(seciliDonem.gunduzUyku)}</span>
          </div>

          <div class="stat-hucre">
            <div class="stat-ust">
              <span class="metrik-ikon sicak">
                <SaatIkon boyut={13} />
              </span>
              <span class="metrik-etiket">Uyanıklık</span>
            </div>
            <span class="stat-deger rakam">{kisaPencere(seciliDonem.uyaniklikPenceresi)}</span>
            <span class="stat-alt">İki uyku arası</span>
          </div>

          <div class="stat-hucre">
            <div class="stat-ust">
              <span class={`metrik-ikon ${cinsiyet}`}>
                <TartiIkon boyut={13} />
              </span>
              <span class="metrik-etiket">Kilo ({cinsiyetAd})</span>
            </div>
            <span class="stat-deger rakam">{who.kilo.p50} kg</span>
            <span class="stat-alt rakam">
              Normal: {who.kilo.p3}–{who.kilo.p97}
            </span>
          </div>

          <div class="stat-hucre">
            <div class="stat-ust">
              <span class="metrik-ikon ana">
                <CetvelIkon boyut={13} />
              </span>
              <span class="metrik-etiket">Boy ({cinsiyetAd})</span>
            </div>
            <span class="stat-deger rakam">{who.boy.p50} cm</span>
            <span class="stat-alt rakam">
              Normal: {who.boy.p3}–{who.boy.p97}
            </span>
          </div>
        </div>
      </section>

      {/* Editoryal Alt Çizgili İç Sekmeler */}
      <div class="ic-sekmeler" role="tablist" aria-label="Dönem detay sekmeleri">
        <button
          type="button"
          role="tab"
          aria-selected={etkinGorunum === 'ne-yapmali'}
          class={etkinGorunum === 'ne-yapmali' ? 'aktif' : ''}
          onClick={() => setAltGorunum('ne-yapmali')}
        >
          Ne Yapmalı &amp; Oyun
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={etkinGorunum === 'beslenme-dikkat'}
          class={etkinGorunum === 'beslenme-dikkat' ? 'aktif' : ''}
          onClick={() => setAltGorunum('beslenme-dikkat')}
        >
          Beslenme &amp; Dikkat
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={etkinGorunum === 'neler-oluyor'}
          class={etkinGorunum === 'neler-oluyor' ? 'aktif' : ''}
          onClick={() => setAltGorunum('neler-oluyor')}
        >
          Neler Oluyor?
        </button>
        {atakGoster && (
          <button
            type="button"
            role="tab"
            aria-selected={etkinGorunum === 'atak'}
            class={etkinGorunum === 'atak' ? 'aktif' : ''}
            onClick={() => setAltGorunum('atak')}
          >
            Atak Haftaları
          </button>
        )}
      </div>

      {/* Sekme 1: Beyaz Ana Kart + Sıcak Kum Eşlikçi Kart */}
      {etkinGorunum === 'ne-yapmali' && (
        <div class="iki-sutun">
          <article class="kart">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet">
                <KontrolIkon />
              </span>
              <h3>Bu Dönemde Ne Yapmalı?</h3>
            </div>
            <MaddeListesi maddeler={seciliDonem.neYapmali} ton="ana" />
          </article>

          <article class="kart kart-kum">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet sicak">
                <YildizIkon />
              </span>
              <h3>Oyun &amp; Etkinlik Fikirleri</h3>
            </div>
            <MaddeListesi maddeler={seciliDonem.oyunOnerileri} ton="sicak" />
          </article>
        </div>
      )}

      {/* Sekme 2: Beslenme & Doktor Uyarısı */}
      {etkinGorunum === 'beslenme-dikkat' && (
        <div class="iki-sutun">
          <article class="kart">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet">
                <KaseIkon />
              </span>
              <h3>Beslenme &amp; Emzirme</h3>
            </div>
            <p>{seciliDonem.beslenmeOzet}</p>
            {who.basCevresi && (
              <div class="mini-kart">
                <span class="metrik-etiket">WHO Baş Çevresi ({cinsiyetAd})</span>
                <strong class="rakam" style={{ fontSize: '16px' }}>
                  Ortalama {who.basCevresi.p50} cm{' '}
                  <span class="soluk" style={{ fontWeight: 500, fontSize: '13.5px' }}>
                    (Normal: {who.basCevresi.p3}–{who.basCevresi.p97} cm)
                  </span>
                </strong>
              </div>
            )}
            {seciliDonem.buyumeAtakNotu && (
              <div
                style={{
                  background: 'var(--sicak-acik)',
                  padding: '12px 14px',
                  borderRadius: '13px',
                  fontSize: '14px',
                }}
              >
                <strong style={{ color: 'var(--sicak)' }}>Geçiş Notu: </strong>
                <span>{seciliDonem.buyumeAtakNotu}</span>
              </div>
            )}
          </article>

          <article class="kart kart-uyari">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet uyari">
                <UyariKalkanIkon />
              </span>
              <h3>Ne Zaman Doktora Danışmalı?</h3>
            </div>
            <MaddeListesi maddeler={seciliDonem.dikkatEt} ton="uyari" numarali={false} />
          </article>
        </div>
      )}

      {/* Sekme 3: Neler Oluyor? */}
      {etkinGorunum === 'neler-oluyor' && (
        <div class="iki-sutun">
          <article class="kart">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet">
                <YildizIkon />
              </span>
              <h3>Fiziksel &amp; Motor</h3>
            </div>
            <MaddeListesi maddeler={seciliDonem.motorGelisim} numarali={false} />
          </article>

          <article class="kart kart-kum">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet mor">
                <SaatIkon />
              </span>
              <h3>Dil &amp; Bilişsel</h3>
            </div>
            <MaddeListesi maddeler={seciliDonem.dilBilissel} numarali={false} />
          </article>

          <article class="kart kart-kum">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet sicak">
                <KalpIkon />
              </span>
              <h3>Sosyal &amp; Duygusal</h3>
            </div>
            <MaddeListesi maddeler={seciliDonem.sosyalDuygusal} ton="sicak" numarali={false} />
          </article>

          <article class="kart">
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class="ikon-rozet basari">
                  <KontrolIkon />
                </span>
                <h3>Temel Basamaklar</h3>
              </div>
              <span class="rozet basari">CDC / AAP</span>
            </div>
            <MaddeListesi
              maddeler={seciliDonem.kontrolListesi.map((m) => m.metin)}
              numarali={true}
            />
          </article>
        </div>
      )}

      {/* Sekme 4: Atak Haftaları */}
      {etkinGorunum === 'atak' && atakGoster && (
        <section class="kart">
          <div>
            <h3>İlk 1 Yılda Büyüme &amp; Zihinsel Atak Haftaları</h3>
            <p class="soluk" style={{ fontSize: '14px', marginTop: '3px' }}>
              Yeni bir beceri öncesi birkaç gün süren huysuzluk ve sık emme geçici bir gelişim
              sıçramasıdır.
            </p>
          </div>
          <div class="mini-izgara">
            {BUYUME_ATAK_TAKVIMI.map((a) => (
              <div key={a.hafta} class="mini-kart">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px' }}>
                  <strong class="rakam" style={{ color: 'var(--ana-yazi)' }}>
                    {a.hafta}
                  </strong>
                  <span class="soluk" style={{ fontSize: '12px' }}>
                    {a.ay}
                  </span>
                </div>
                <strong style={{ fontSize: '14.5px' }}>{a.baslik}</strong>
                <p class="soluk" style={{ fontSize: '13px' }}>
                  {a.ipucu}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
