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

export function DonemlerSekme({ seciliDonemId, cinsiyet, onDonemSec }: Props): JSX.Element {
  const seciliDonem =
    GELISIM_DONEMLERI.find((d) => d.id === seciliDonemId) ?? GELISIM_DONEMLERI[3]!;
  const aktifGrup: EvreGrupId = seciliDonem.grup;
  const grupDonemleri = GELISIM_DONEMLERI.filter((d) => d.grup === aktifGrup);

  const who = whoReferansGetir(seciliDonem.ayOrta, cinsiyet);
  const digerCinsiyet: Cinsiyet = cinsiyet === 'kiz' ? 'erkek' : 'kiz';
  const digerWho = whoReferansGetir(seciliDonem.ayOrta, digerCinsiyet);
  const cinsiyetAd = cinsiyet === 'kiz' ? 'Kız' : 'Erkek';
  const digerAd = digerCinsiyet === 'kiz' ? 'Kız' : 'Erkek';

  const suAnIndeks = GELISIM_DONEMLERI.findIndex((d) => d.id === seciliDonem.id);
  const onceki = suAnIndeks > 0 ? GELISIM_DONEMLERI[suAnIndeks - 1] : null;
  const sonraki =
    suAnIndeks >= 0 && suAnIndeks < GELISIM_DONEMLERI.length - 1
      ? GELISIM_DONEMLERI[suAnIndeks + 1]
      : null;

  return (
    <div class="bolum">
      {/* Hızlı Dönem Grubu & Ay Seçici */}
      <div class="kart" style={{ gap: '10px' }}>
        <div class="kart-baslik">
          <h2>0 Aydan 10 Yaşa Gelişim Rehberi</h2>
          <span class="rozet">21 Ayrıntılı Dönem</span>
        </div>

        <div class="hap-serit" role="tablist" aria-label="Yaş grupları">
          {EVRE_GRUPLARI.map((grup) => (
            <button
              key={grup.id}
              type="button"
              role="tab"
              aria-selected={aktifGrup === grup.id}
              class={`hap ${aktifGrup === grup.id ? 'aktif' : ''}`}
              onClick={() => {
                const ilk = GELISIM_DONEMLERI.find((d) => d.grup === grup.id);
                if (ilk) onDonemSec(ilk.id);
              }}
            >
              {grup.etiket}
            </button>
          ))}
        </div>

        <div class="hap-serit" aria-label="Ay ve yaş seçimi">
          {grupDonemleri.map((donem) => (
            <button
              key={donem.id}
              type="button"
              class={`hap ikincil ${donem.id === seciliDonem.id ? 'aktif' : ''}`}
              onClick={() => onDonemSec(donem.id)}
            >
              {donem.kisaAd}
            </button>
          ))}
        </div>
      </div>

      {/* Seçili Dönem Hero Kartı */}
      <section class="kart kart-vurgu" aria-live="polite">
        <div class="kart-baslik">
          <div>
            <span class="rozet beyaz">{seciliDonem.yasAraligi}</span>
            <h2 style={{ marginTop: '6px', fontSize: '23px' }}>{seciliDonem.baslik}</h2>
          </div>
          <span class="rozet beyaz">{cinsiyetAd} WHO Referansı</span>
        </div>
        <p style={{ fontSize: '15px', opacity: 0.95 }}>{seciliDonem.ozet}</p>

        <div class="metrik-izgara">
          <div class="metrik-kutu">
            <span class="metrik-etiket">Günlük Uyku</span>
            <span class="metrik-deger rakam">{seciliDonem.uykuToplam}</span>
            <span class="metrik-alt">{seciliDonem.gunduzUyku}</span>
          </div>
          <div class="metrik-kutu">
            <span class="metrik-etiket">Uyanıklık Süresi</span>
            <span class="metrik-deger rakam">{seciliDonem.uyaniklikPenceresi}</span>
            <span class="metrik-alt">İki uyku arası ideal pencere</span>
          </div>
          <div class="metrik-kutu">
            <span class="metrik-etiket">WHO Kilo ({cinsiyetAd})</span>
            <span class="metrik-deger rakam">{who.kilo.p50} kg</span>
            <span class="metrik-alt rakam">
              Normal: {who.kilo.p3}–{who.kilo.p97} kg ({digerAd}: {digerWho.kilo.p50} kg)
            </span>
          </div>
          <div class="metrik-kutu">
            <span class="metrik-etiket">WHO Boy ({cinsiyetAd})</span>
            <span class="metrik-deger rakam">{who.boy.p50} cm</span>
            <span class="metrik-alt rakam">
              Normal: {who.boy.p3}–{who.boy.p97} cm ({digerAd}: {digerWho.boy.p50} cm)
            </span>
          </div>
        </div>
      </section>

      {/* Beslenme & Büyüme Atağı / Baş Çevresi Notu */}
      <div class="iki-sutun">
        <article class="kart">
          <div class="kart-baslik">
            <h3>Beslenme &amp; Emzirme Özeti</h3>
            <span class="rozet">Günlük Ritim</span>
          </div>
          <p>{seciliDonem.beslenmeOzet}</p>
        </article>

        {seciliDonem.buyumeAtakNotu ? (
          <article class="kart kart-sicak">
            <div class="kart-baslik">
              <h3>Büyüme Atağı &amp; Geçiş Notu</h3>
              <span class="rozet sicak">Geçici Dönem</span>
            </div>
            <p>{seciliDonem.buyumeAtakNotu}</p>
          </article>
        ) : (
          <article class="kart">
            <div class="kart-baslik">
              <h3>WHO Baş Çevresi &amp; Ölçüm Bilgisi</h3>
              <span class="rozet">{cinsiyetAd} Referans</span>
            </div>
            <p>
              {who.basCevresi
                ? `Bu dönemde ${cinsiyetAd.toLocaleLowerCase('tr-TR')} bebekler için WHO ortalama baş çevresi ${who.basCevresi.p50} cm (normal aralık: ${who.basCevresi.p3}–${who.basCevresi.p97} cm).`
                : '2 yaş sonrasında boy ayakta ölçülür. Tek bir rakamdan çok çocuğun kendi büyüme eğrisinde istikrarlı ilerlemesi esastır.'}
            </p>
          </article>
        )}
      </div>

      {/* Neler Oluyor? */}
      <div class="uc-sutun">
        <article class="kart">
          <h3>Fiziksel &amp; Motor Gelişim</h3>
          <ul class="liste">
            {seciliDonem.motorGelisim.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </article>

        <article class="kart">
          <h3>Dil &amp; Bilişsel Gelişim</h3>
          <ul class="liste">
            {seciliDonem.dilBilissel.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </article>

        <article class="kart">
          <h3>Sosyal &amp; Duygusal Dünya</h3>
          <ul class="liste">
            {seciliDonem.sosyalDuygusal.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </article>
      </div>

      {/* Ne Yapmalı & Oyunlar */}
      <div class="iki-sutun">
        <article class="kart">
          <div class="kart-baslik">
            <h3>Bu Dönemde Ne Yapmalı?</h3>
            <span class="rozet basari">Ebeveyn Rehberi</span>
          </div>
          <ul class="liste">
            {seciliDonem.neYapmali.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </article>

        <article class="kart">
          <div class="kart-baslik">
            <h3>Oyun &amp; Etkinlik Önerileri</h3>
            <span class="rozet sicak">Yaşa Uygun</span>
          </div>
          <ul class="liste sicak">
            {seciliDonem.oyunOnerileri.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </article>
      </div>

      {/* Dönemin Temel Gelişim İşaretleri (Salt Bilgi — CDC/AAP 75. Persentil) */}
      <article class="kart">
        <div class="kart-baslik">
          <div>
            <h3>Dönemin Öne Çıkan Gelişim Basamakları</h3>
            <p class="soluk" style={{ fontSize: '13px' }}>
              CDC &amp; AAP güncel 75. persentil rehberine göre bu dönemde sık gözlenen temel
              kazanımlar:
            </p>
          </div>
          <span class="rozet">CDC / AAP</span>
        </div>
        <ul class="liste">
          {seciliDonem.kontrolListesi.map((madde) => (
            <li key={madde.id}>{madde.metin}</li>
          ))}
        </ul>
      </article>

      {/* 0–14 Ay Zihinsel & Büyüme Atak Takvimi (Sadece bebeklik gruplarında göster) */}
      {seciliDonem.ayOrta <= 15 && (
        <section class="kart">
          <div class="kart-baslik">
            <div>
              <h3>İlk 1 Yılda Büyüme &amp; Zihinsel Atak Haftaları</h3>
              <p class="soluk" style={{ fontSize: '13px' }}>
                Bebekler yeni bir beceri kazanmadan hemen önce birkaç gün daha huysuz, yapışkan ve
                uykusuz olabilir — bu geçici bir gelişim sıçramasıdır.
              </p>
            </div>
            <span class="rozet sicak">8 Büyük Atak</span>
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
                <strong style={{ fontSize: '14px' }}>{a.baslik}</strong>
                <p class="soluk" style={{ fontSize: '12.5px' }}>
                  {a.ipucu}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Dikkat Edilecekler */}
      <article class="kart kart-uyari">
        <div class="kart-baslik">
          <h3>Ne Zaman Doktorla Paylaşmalı?</h3>
          <span class="rozet uyari">Erken Değerlendirme</span>
        </div>
        <ul class="liste uyari">
          {seciliDonem.dikkatEt.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </article>

      {/* Önceki / Sonraki Dönem Geçişi */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
        {onceki ? (
          <button type="button" class="dugme-ikincil" onClick={() => onDonemSec(onceki.id)}>
            ← {onceki.kisaAd}
          </button>
        ) : (
          <span />
        )}
        {sonraki && (
          <button type="button" class="dugme-ana" onClick={() => onDonemSec(sonraki.id)}>
            {sonraki.kisaAd} →
          </button>
        )}
      </div>
    </div>
  );
}
