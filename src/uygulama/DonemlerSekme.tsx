import { useState } from 'preact/hooks';
import type { JSX } from 'preact';
import { EVRE_GRUPLARI, GELISIM_DONEMLERI } from '../veri/donemler';
import { BUYUME_ATAK_TAKVIMI } from '../veri/ekBilgiler';
import { whoReferansGetir } from '../veri/buyume';
import type { Cinsiyet, EvreGrupId } from '../veri/tipler';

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
      {/* Tek, Net, Kesilmeyen Yaş Filtresi */}
      <section class="filtre-panel" aria-label="Yaş ve ay seçimi">
        <div>
          <p class="kucuk-etiket">1. Yaş Grubu</p>
          <div class="filtre-izgara" role="tablist" aria-label="Yaş grupları">
            {EVRE_GRUPLARI.map((grup) => (
              <button
                key={grup.id}
                type="button"
                role="tab"
                aria-selected={aktifGrup === grup.id}
                class={`filtre-btn ${aktifGrup === grup.id ? 'aktif' : ''}`}
                onClick={() => {
                  const ilk = GELISIM_DONEMLERI.find((d) => d.grup === grup.id);
                  if (ilk) onDonemSec(ilk.id);
                }}
              >
                {grup.etiket}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p class="kucuk-etiket">2. Dönem Seçimi</p>
          <div class="filtre-izgara" aria-label="Ay ve yaş seçimi">
            {grupDonemleri.map((donem) => (
              <button
                key={donem.id}
                type="button"
                class={`filtre-btn alt ${donem.id === seciliDonem.id ? 'aktif' : ''}`}
                onClick={() => onDonemSec(donem.id)}
              >
                {donem.kisaAd}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Kompakt Dönem Özet Kartı */}
      <section class="kart kart-ozet" aria-live="polite">
        <div class="kart-baslik">
          <h2>{seciliDonem.baslik}</h2>
          <span class="rozet">{seciliDonem.yasAraligi}</span>
        </div>

        <p class="soluk" style={{ fontSize: '14.5px' }}>
          {seciliDonem.ozet}
        </p>

        <div class="metrik-izgara">
          <div class="metrik-kutu">
            <span class="metrik-etiket">Günlük Uyku</span>
            <span class="metrik-deger rakam">{seciliDonem.uykuToplam}</span>
            <span class="metrik-alt">{kisaPencere(seciliDonem.gunduzUyku)}</span>
          </div>
          <div class="metrik-kutu">
            <span class="metrik-etiket">Uyanıklık</span>
            <span class="metrik-deger rakam">{kisaPencere(seciliDonem.uyaniklikPenceresi)}</span>
            <span class="metrik-alt">İki uyku arası</span>
          </div>
          <div class="metrik-kutu">
            <span class="metrik-etiket">Kilo ({cinsiyetAd})</span>
            <span class="metrik-deger rakam">{who.kilo.p50} kg</span>
            <span class="metrik-alt rakam">
              Normal: {who.kilo.p3}–{who.kilo.p97}
            </span>
          </div>
          <div class="metrik-kutu">
            <span class="metrik-etiket">Boy ({cinsiyetAd})</span>
            <span class="metrik-deger rakam">{who.boy.p50} cm</span>
            <span class="metrik-alt rakam">
              Normal: {who.boy.p3}–{who.boy.p97}
            </span>
          </div>
        </div>
      </section>

      {/* Kısa ve Net İç Sekmeler — Aşağı Uzamayan Tek Ekran Okuma */}
      <div class="alt-sekmeler" role="tablist" aria-label="Dönem detay sekmeleri">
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
            Ataklar
          </button>
        )}
      </div>

      {/* Sekme 1: Ne Yapmalı & Oyunlar (Tek ekran!) */}
      {etkinGorunum === 'ne-yapmali' && (
        <div class="iki-sutun">
          <article class="kart">
            <h3>Bu Dönemde Ne Yapmalı?</h3>
            <ul class="liste">
              {seciliDonem.neYapmali.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </article>

          <article class="kart">
            <h3>Oyun &amp; Etkinlik Fikirleri</h3>
            <ul class="liste sicak">
              {seciliDonem.oyunOnerileri.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </article>
        </div>
      )}

      {/* Sekme 2: Beslenme, Büyüme Atağı & Doktor Uyarısı (Tek ekran!) */}
      {etkinGorunum === 'beslenme-dikkat' && (
        <div class="iki-sutun">
          <article class="kart">
            <h3>Beslenme &amp; Emzirme</h3>
            <p>{seciliDonem.beslenmeOzet}</p>
            {who.basCevresi && (
              <p class="soluk" style={{ fontSize: '13.5px' }}>
                <strong>WHO Baş Çevresi ({cinsiyetAd}):</strong> Ortalama {who.basCevresi.p50} cm (
                {who.basCevresi.p3}–{who.basCevresi.p97} cm)
              </p>
            )}
            {seciliDonem.buyumeAtakNotu && (
              <p
                style={{
                  background: 'var(--sicak-acik)',
                  color: 'var(--yazi)',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  fontSize: '13.5px',
                }}
              >
                <strong>Geçiş Notu:</strong> {seciliDonem.buyumeAtakNotu}
              </p>
            )}
          </article>

          <article class="kart kart-uyari">
            <h3>Ne Zaman Doktora Danışmalı?</h3>
            <ul class="liste uyari">
              {seciliDonem.dikkatEt.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </article>
        </div>
      )}

      {/* Sekme 3: Neler Oluyor? (Motor, Dil, Sosyal + CDC) */}
      {etkinGorunum === 'neler-oluyor' && (
        <div class="iki-sutun">
          <article class="kart">
            <h3>Fiziksel &amp; Motor</h3>
            <ul class="liste">
              {seciliDonem.motorGelisim.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </article>

          <article class="kart">
            <h3>Dil &amp; Bilişsel</h3>
            <ul class="liste">
              {seciliDonem.dilBilissel.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </article>

          <article class="kart">
            <h3>Sosyal &amp; Duygusal</h3>
            <ul class="liste">
              {seciliDonem.sosyalDuygusal.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </article>

          <article class="kart">
            <div class="kart-baslik">
              <h3>Temel Basamaklar</h3>
              <span class="rozet">CDC / AAP</span>
            </div>
            <ul class="liste">
              {seciliDonem.kontrolListesi.map((madde) => (
                <li key={madde.id}>{madde.metin}</li>
              ))}
            </ul>
          </article>
        </div>
      )}

      {/* Sekme 4: İlk 1 Yıl Atak Haftaları */}
      {etkinGorunum === 'atak' && atakGoster && (
        <section class="kart">
          <div>
            <h3>İlk 1 Yılda Büyüme &amp; Zihinsel Atak Haftaları</h3>
            <p class="soluk" style={{ fontSize: '14px', marginTop: '3px' }}>
              Yeni bir beceri öncesi birkaç gün süren huysuzluk ve sık emme geçici bir gelişim
              sıçramasıdır.
            </p>
          </div>
          <div class="atak-izgara">
            {BUYUME_ATAK_TAKVIMI.map((a) => (
              <div key={a.hafta} class="atak-kart">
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

      {/* Önceki / Sonraki Dönem Geçişi */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
        {onceki ? (
          <button
            type="button"
            class="dugme-ikincil"
            onClick={() => {
              onDonemSec(onceki.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            ← {onceki.kisaAd}
          </button>
        ) : (
          <span />
        )}
        {sonraki && (
          <button
            type="button"
            class="dugme-ana"
            onClick={() => {
              onDonemSec(sonraki.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {sonraki.kisaAd} →
          </button>
        )}
      </div>
    </div>
  );
}
