import { useState } from 'preact/hooks';
import type { JSX } from 'preact';
import {
  AGLAMA_COZUCU,
  BES_S_YONTEMI,
  GAZ_NE_ANLAMA_GELIR,
  GAZ_POZISYONLARI,
  ILU_MASAJ_ADIMLARI,
} from '../veri/aglamaGaz';
import { GazPozisyonCizim } from './Simgeler';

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
      {/* 4 Kompakt Alt-Sekme — Her biri tek ekran */}
      <div class="alt-sekmeler" role="tablist" aria-label="Ağlama ve gaz sekmeleri">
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

      {/* 1. NEDEN AĞLIYOR? — Kompakt haplar + anında üstte görünen cevap */}
      {altBolum === 'aglama' && (
        <>
          <section class="filtre-panel">
            <p class="kucuk-etiket">Ağlama Türü Seçin</p>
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
          </section>

          <article
            class={`kart ${secili.kategori === 'hastalik' ? 'kart-uyari' : 'kart-ozet'}`}
            aria-live="polite"
          >
            <div class="kart-baslik">
              <h2>{secili.baslik}</h2>
              <span class={`rozet ${secili.kategori === 'hastalik' ? 'uyari' : ''}`}>
                {secili.kisaIpucu}
              </span>
            </div>

            <p>
              <strong>Ses:</strong> {secili.sesOzelligi}
            </p>
            <p class="soluk">{secili.neAnlamaGelir}</p>

            <div class="iki-sutun">
              <div>
                <h3 style={{ marginBottom: '8px' }}>Belirtiler</h3>
                <ul class="liste">
                  {secili.vucutDili.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 style={{ marginBottom: '8px' }}>Şimdi Ne Yapmalı?</h3>
                <ul class={`liste ${secili.kategori === 'hastalik' ? 'uyari' : ''}`}>
                  {secili.neYapmali.map((y) => (
                    <li key={y}>{y}</li>
                  ))}
                </ul>
              </div>
            </div>

            {secili.neZamanDoktor && (
              <p
                style={{
                  padding: '10px 12px',
                  borderRadius: '10px',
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
            <h2>Gaz Çıkarma Ne Anlama Gelir?</h2>
            <div class="uc-sutun">
              {GAZ_NE_ANLAMA_GELIR.map((g) => (
                <div key={g.baslik} class="atak-kart">
                  <strong style={{ fontSize: '15px' }}>{g.baslik}</strong>
                  <p class="soluk" style={{ fontSize: '13.5px' }}>
                    {g.ozet}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section class="kart">
            <h3>3 Etkili Gaz Çıkarma Pozisyonu</h3>
            <div class="uc-sutun">
              {GAZ_POZISYONLARI.map((poz) => (
                <article
                  key={poz.id}
                  style={{
                    border: '1px solid var(--cizgi)',
                    borderRadius: '14px',
                    padding: '14px',
                    display: 'grid',
                    gap: '10px',
                    alignContent: 'start',
                  }}
                >
                  <GazPozisyonCizim tip={poz.id} />
                  <div>
                    <strong style={{ fontSize: '15px', display: 'block' }}>{poz.ad}</strong>
                    <span class="soluk" style={{ fontSize: '12.5px' }}>
                      {poz.neZamanUygun}
                    </span>
                  </div>
                  <ul class="liste">
                    {poz.adimlar.map((adim) => (
                      <li key={adim}>{adim}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      {/* 3. ILU MASAJ & BİSİKLET */}
      {altBolum === 'masaj' && (
        <section class="kart kart-ozet">
          <div>
            <h2>“I Love U” (ILU) Karın Masajı &amp; Bisiklet Hareketi</h2>
            <p class="soluk" style={{ fontSize: '14px', marginTop: '3px' }}>
              Beslenmeden en az 30 dk sonra, ılık ellerle saat yönünde (bağırsak akış yönü!) nazikçe
              uygulayın.
            </p>
          </div>
          <div class="iki-sutun">
            {ILU_MASAJ_ADIMLARI.map((adim) => (
              <div key={adim.harf} class="atak-kart">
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
            <h2>Kolik Nedir? (3’ler Kuralı)</h2>
            <p>
              Sağlıklı ve iyi kilo alan bir bebekte genellikle akşam 18:00–23:00 saatlerinde
              başlayan, günde 3 saatten fazla, haftada 3 günden fazla ve 3 haftadan uzun süren
              açıklanamayan ağlama dönemidir. 6. haftada zirve yapar, 3–4. ayda kendiliğinden geçer.
            </p>
          </section>

          <section class="kart">
            <h3>Dr. Karp 5S Sakinleştirme Yöntemi</h3>
            <ul class="liste sicak">
              {BES_S_YONTEMI.map((item) => (
                <li key={item.s}>
                  <strong>{item.s}:</strong> {item.detay}
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
