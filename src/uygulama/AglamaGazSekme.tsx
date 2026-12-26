import { useState } from 'preact/hooks';
import type { JSX } from 'preact';
import {
  AGLAMA_COZUCU,
  BES_S_YONTEMI,
  GAZ_NE_ANLAMA_GELIR,
  GAZ_POZISYONLARI,
  ILU_MASAJ_ADIMLARI,
} from '../veri/aglamaGaz';
import { MaddeListesi } from './MaddeListesi';
import { GazPozisyonCizim, KalpIkon, KontrolIkon, UyariKalkanIkon, YildizIkon } from './Simgeler';

const KISA_AGLAMA_AD: Record<string, string> = {
  aclik: 'Açlık',
  gaz: 'Gaz / Sancı',
  uyku: 'Uykusuzluk',
  rahatsizlik: 'Bez / Sıcaklık',
  kolik: 'Kolik',
  dis: 'Diş Çıkarma',
  temas: 'Kucak / Güven',
  hastalik: 'Hastalık / Acil',
};

export function AglamaGazSekme(): JSX.Element {
  const [altBolum, setAltBolum] = useState<'aglama' | 'gaz' | 'masaj' | 'kolik'>('aglama');
  const [seciliAglamaId, setSeciliAglamaId] = useState<string>('gaz');
  const secili = AGLAMA_COZUCU.find((a) => a.id === seciliAglamaId) ?? AGLAMA_COZUCU[0]!;

  return (
    <div class="bolum">
      {/* Editorial Alt Çizgili İç Sekmeler */}
      <div class="ic-sekmeler" role="tablist" aria-label="Ağlama ve gaz sekmeleri">
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'aglama'}
          class={altBolum === 'aglama' ? 'aktif' : ''}
          onClick={() => setAltBolum('aglama')}
        >
          Neden Ağlıyor?
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'gaz'}
          class={altBolum === 'gaz' ? 'aktif' : ''}
          onClick={() => setAltBolum('gaz')}
        >
          Gaz Pozisyonları
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'masaj'}
          class={altBolum === 'masaj' ? 'aktif' : ''}
          onClick={() => setAltBolum('masaj')}
        >
          ILU Masaj
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={altBolum === 'kolik'}
          class={altBolum === 'kolik' ? 'aktif' : ''}
          onClick={() => setAltBolum('kolik')}
        >
          Kolik &amp; 5S
        </button>
      </div>

      {/* 1. NEDEN AĞLIYOR? */}
      {altBolum === 'aglama' && (
        <>
          <div class="aglama-secenekler" role="listbox" aria-label="Ağlama türleri">
            {AGLAMA_COZUCU.map((tip) => {
              const aktif = tip.id === secili.id;
              const tehlike = tip.kategori === 'hastalik';
              return (
                <button
                  key={tip.id}
                  type="button"
                  role="option"
                  aria-selected={aktif}
                  class={`aglama-kart-btn ${aktif ? 'aktif' : ''} ${tehlike ? 'tehlike' : ''}`}
                  onClick={() => setSeciliAglamaId(tip.id)}
                >
                  {KISA_AGLAMA_AD[tip.id] ?? tip.baslik}
                </button>
              );
            })}
          </div>

          <article
            class={`kart ${secili.kategori === 'hastalik' ? 'kart-uyari' : 'kart-ozet'}`}
            aria-live="polite"
          >
            <div class="kart-ust">
              <div class="kart-baslik-ikonlu">
                <span class={`ikon-rozet ${secili.kategori === 'hastalik' ? 'uyari' : ''}`}>
                  {secili.kategori === 'hastalik' ? <UyariKalkanIkon /> : <KalpIkon />}
                </span>
                <h2>{secili.baslik}</h2>
              </div>
              <span class={`rozet ${secili.kategori === 'hastalik' ? 'uyari' : ''}`}>
                {secili.kisaIpucu}
              </span>
            </div>

            <div class="mini-kart">
              <p style={{ fontSize: '14.5px' }}>
                <strong>Ses: </strong>
                {secili.sesOzelligi}
              </p>
              <p class="soluk" style={{ fontSize: '14px' }}>
                {secili.neAnlamaGelir}
              </p>
            </div>

            <div class="iki-sutun">
              <div>
                <h3 style={{ marginBottom: '8px' }}>Belirtiler</h3>
                <MaddeListesi maddeler={secili.vucutDili} numarali={false} />
              </div>
              <div>
                <h3 style={{ marginBottom: '8px' }}>Şimdi Ne Yapmalı?</h3>
                <MaddeListesi
                  maddeler={secili.neYapmali}
                  ton={secili.kategori === 'hastalik' ? 'uyari' : 'ana'}
                />
              </div>
            </div>

            {secili.neZamanDoktor && (
              <p
                style={{
                  padding: '11px 13px',
                  borderRadius: '12px',
                  background: 'var(--uyari-acik)',
                  color: 'var(--uyari)',
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              >
                Doktor Uyarısı: {secili.neZamanDoktor}
              </p>
            )}
          </article>
        </>
      )}

      {/* 2. GAZ NE ANLAMA GELİR & 3 POZİSYON */}
      {altBolum === 'gaz' && (
        <>
          <section class="kart kart-ozet">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet">
                <KalpIkon />
              </span>
              <h2>Gaz Çıkarma Ne Anlama Gelir?</h2>
            </div>
            <div class="uc-sutun">
              {GAZ_NE_ANLAMA_GELIR.map((g) => (
                <div key={g.baslik} class="mini-kart">
                  <strong style={{ fontSize: '15px' }}>{g.baslik}</strong>
                  <p class="soluk" style={{ fontSize: '13.5px' }}>
                    {g.ozet}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section class="kart">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet sicak">
                <KontrolIkon />
              </span>
              <h3>3 Etkili Gaz Çıkarma Pozisyonu</h3>
            </div>
            <div class="uc-sutun">
              {GAZ_POZISYONLARI.map((poz) => (
                <article key={poz.id} class="mini-kart" style={{ gap: '10px', padding: '15px' }}>
                  <GazPozisyonCizim tip={poz.id} />
                  <div>
                    <strong style={{ fontSize: '15px', display: 'block' }}>{poz.ad}</strong>
                    <span class="soluk" style={{ fontSize: '12.5px' }}>
                      {poz.neZamanUygun}
                    </span>
                  </div>
                  <MaddeListesi maddeler={poz.adimlar} />
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      {/* 3. ILU MASAJ & BİSİKLET */}
      {altBolum === 'masaj' && (
        <section class="kart kart-ozet">
          <div class="kart-baslik-ikonlu">
            <span class="ikon-rozet">
              <YildizIkon />
            </span>
            <div>
              <h2>“I Love U” (ILU) Karın Masajı &amp; Bisiklet</h2>
              <p class="soluk" style={{ fontSize: '14px', marginTop: '2px' }}>
                Beslenmeden en az 30 dk sonra, ılık ellerle saat yönünde nazikçe uygulayın.
              </p>
            </div>
          </div>
          <div class="iki-sutun">
            {ILU_MASAJ_ADIMLARI.map((adim) => (
              <div key={adim.harf} class="mini-kart">
                <span class="ilu-harf">{adim.harf}</span>
                <strong>{adim.baslik}</strong>
                <p class="soluk" style={{ fontSize: '14px' }}>
                  {adim.aciklama}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. KOLİK & 5S */}
      {altBolum === 'kolik' && (
        <>
          <section class="kart kart-sicak">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet sicak">
                <KalpIkon />
              </span>
              <h2>Kolik Nedir? (3’ler Kuralı)</h2>
            </div>
            <p>
              Sağlıklı ve iyi kilo alan bir bebekte genellikle akşam 18:00–23:00 saatlerinde
              başlayan, günde 3 saatten fazla, haftada 3 günden fazla ve 3 haftadan uzun süren
              açıklanamayan ağlama dönemidir. 6. haftada zirve yapar, 3–4. ayda kendiliğinden geçer.
            </p>
          </section>

          <section class="kart">
            <div class="kart-baslik-ikonlu">
              <span class="ikon-rozet">
                <KontrolIkon />
              </span>
              <h3>Dr. Karp 5S Sakinleştirme Yöntemi</h3>
            </div>
            <MaddeListesi
              maddeler={BES_S_YONTEMI.map((item) => `${item.s}: ${item.detay}`)}
              ton="sicak"
            />
          </section>
        </>
      )}
    </div>
  );
}
